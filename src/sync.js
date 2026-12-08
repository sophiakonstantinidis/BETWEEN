/* ================================================================ Save across devices (optional)
 * Optional sign-in (Google or an email link, which works with any address) that keeps saved items, tasks, notes and
 * settings in step across devices. Off unless SYNC.enabled: everything works without an account.
 * Privacy: the data is encrypted on this device with the person's sync passphrase (encryptText:
 * PBKDF2-SHA256 + AES-GCM, the same as locked Progress Codes) before it is saved online, so the
 * sign-in service only ever stores unreadable data. The resume, documents, chat, name and location
 * are never synced. Not available in Shared Computer Mode.
 * Backends: "firebase" (Firebase Auth + Firestore, self-hosted in vendor/firebase/ and loaded only
 * for people who use sign-in) and "fake" (stored in this browser, for the tests).
 * window.BETWEEN_SYNC overrides SYNC_DEFAULT (used by the tests). Inserted into app.js at build time. */
// The Firebase web settings are public by design (they name the project; they are not a password).
// Who can read or write what is decided by tools/firebase/firestore.rules.
// Until sign-in is switched on for everyone, it can be tried by adding ?synctest to the address
// (for example https://betweenapp.pages.dev/?synctest or http://localhost:8080/?synctest).
// Firebase only accepts sign-ins from its authorized domains (localhost and betweenapp.pages.dev).
const SYNC_DEFAULT = {
  enabled: new URLSearchParams(location.search).has("synctest"),
  backend: "firebase",
  firebase: {
    apiKey: "AIzaSyBb3kZLp7GKwdN8EPb3u1-MWgnxwjxMJqc",
    authDomain: "between-app-51779.firebaseapp.com",
    projectId: "between-app-51779",
    storageBucket: "between-app-51779.firebasestorage.app",
    messagingSenderId: "1056421877999",
    appId: "1:1056421877999:web:f8acd5d556fb13ea5d631a"
  }
};
const SYNC = { ...SYNC_DEFAULT, ...(window.BETWEEN_SYNC || {}) };
// Keeps the local test switch in the address after an email sign-in link.
const SYNC_Q = new URLSearchParams(location.search).has("synctest") ? "?synctest" : "";
const SYNC_KEYS = {
  on: "between.sync.on", // "1" after signing in on this device (so the service loads on the next visit)
  pass: "between.sync.pass", // the passphrase, only if the person chose "Remember on this device"
  base: "between.sync.base", // the last version both sides agreed on (used to merge changes)
  email: "between.sync.email" // the address waiting for its sign-in link
};
const sync = { be: null, user: null, pass: "", hasCloud: null, busy: false, msg: "", last: "", timer: 0, link: "" };
const lsGet = (k) => {
  try {
    return localStorage.getItem(k) || "";
  } catch {
    return "";
  }
};
const lsSet = (k, v) => {
  try {
    v ? localStorage.setItem(k, v) : localStorage.removeItem(k);
  } catch {}
};

/* ---- Merging: a three-way merge against the last synced version, so additions, edits and
 * deletions made on either device are all kept (a plain merge would bring deleted items back). */
function merge3(base, local, remote, key = (x) => x) {
  const B = new Map((base || []).map((x) => [key(x), JSON.stringify(x)]));
  const L = new Map(local.map((x) => [key(x), x]));
  const R = new Map((remote || []).map((x) => [key(x), x]));
  const out = [];
  for (const id of new Set([...L.keys(), ...R.keys()])) {
    const l = L.get(id),
      r = R.get(id),
      b = B.get(id);
    if (l && r)
      out.push(b !== undefined && JSON.stringify(l) === b ? r : l); // a local edit wins
    else if (l && b === undefined)
      out.push(l); // new on this device
    else if (r && b === undefined) out.push(r); // new on the other device
    // otherwise it was deleted on one side: leave it out
  }
  return out;
}
const syncPayload = () => ({
  v: 2,
  created: todayISO(),
  saved: S.saved,
  tasks: S.tasks,
  notes: S.notes,
  settings: S.settings
});
function readBase() {
  try {
    return JSON.parse(lsGet(SYNC_KEYS.base) || "null");
  } catch {
    return null;
  }
}
function writeLocal() {
  try {
    backend().setItem(KEY, JSON.stringify(S));
  } catch {}
}

/* ---- Backends ---- */
function fakeBackend() {
  const K = "between.fakecloud";
  const all = () => {
    try {
      return JSON.parse(localStorage.getItem(K) || "{}");
    } catch {
      return {};
    }
  };
  let user = null;
  try {
    user = JSON.parse(sessionStorage.getItem(K + ".user") || "null");
  } catch {}
  return {
    async init() {
      return user;
    },
    async signIn(method, email) {
      const e = method === "email" ? email : method + "-user@example.com";
      user = { uid: "u-" + e.replace(/\W/g, ""), email: e };
      sessionStorage.setItem(K + ".user", JSON.stringify(user));
      return { user };
    },
    async signOut() {
      user = null;
      sessionStorage.removeItem(K + ".user");
    },
    async get() {
      return all()[user.uid] || null;
    },
    async put(blob) {
      const d = all();
      d[user.uid] = { blob, updated: new Date().toISOString() };
      localStorage.setItem(K, JSON.stringify(d));
    },
    async remove() {
      const d = all();
      delete d[user.uid];
      localStorage.setItem(K, JSON.stringify(d));
      await this.signOut();
    }
  };
}
const loadScript = (src) =>
  new Promise((res, rej) => {
    const s = document.createElement("script");
    s.src = src;
    s.onload = res;
    s.onerror = () => rej(new Error("load_failed"));
    document.head.appendChild(s);
  });
function firebaseBackend() {
  let auth, db, fb;
  const ready = (async () => {
    if (!SYNC.firebase) throw new Error("not_configured");
    for (const f of ["firebase-app-compat.js", "firebase-auth-compat.js", "firebase-firestore-compat.js"])
      await loadScript("vendor/firebase/" + f);
    fb = window.firebase;
    fb.initializeApp(SYNC.firebase);
    auth = fb.auth();
    db = fb.firestore();
  })();
  const me = () => auth.currentUser && { uid: auth.currentUser.uid, email: auth.currentUser.email || "" };
  const doc = () => db.collection("users").doc(auth.currentUser.uid);
  return {
    async init() {
      await ready;
      if (auth.isSignInWithEmailLink(location.href)) {
        const email = lsGet(SYNC_KEYS.email) || sync.link;
        if (email) {
          await auth.signInWithEmailLink(email, location.href);
          lsSet(SYNC_KEYS.email, "");
        } else sync.msg = "Open the sign-in link on the same device and browser where you asked for it.";
        history.replaceState(null, "", location.pathname + SYNC_Q + "#/profile");
      }
      await new Promise((r) => {
        const off = auth.onAuthStateChanged(() => {
          off();
          r();
        });
      });
      return me();
    },
    async signIn(method, email) {
      await ready;
      if (method === "email") {
        await auth.sendSignInLinkToEmail(email, {
          url: location.origin + location.pathname + SYNC_Q,
          handleCodeInApp: true
        });
        lsSet(SYNC_KEYS.email, email);
        return { linkSent: true };
      }
      const p = method === "google" ? new fb.auth.GoogleAuthProvider() : new fb.auth.OAuthProvider("microsoft.com");
      p.setCustomParameters({ prompt: "select_account" });
      await auth.signInWithPopup(p);
      return { user: me() };
    },
    async signOut() {
      await ready;
      await auth.signOut();
    },
    async get() {
      const s = await doc().get();
      return s.exists ? s.data() : null;
    },
    async put(blob) {
      await doc().set({ v: 1, blob, updated: fb.firestore.FieldValue.serverTimestamp() });
    },
    async remove() {
      await doc().delete();
      await auth.currentUser.delete();
    }
  };
}
const syncBackend = () => (sync.be ||= SYNC.backend === "fake" ? fakeBackend() : firebaseBackend());

/* ---- Syncing ---- */
async function syncNow() {
  if (!sync.user || !sync.pass || sync.busy || isShared()) return;
  sync.busy = true;
  paintSync();
  try {
    const got = await syncBackend().get();
    if (got && got.blob) {
      const remote = validateCode(JSON.parse(await decryptText(got.blob, sync.pass)));
      const base = readBase();
      S.saved = merge3(base && base.saved, S.saved, remote.saved);
      S.tasks = merge3(base && base.tasks, S.tasks, remote.tasks, (x) => x.id);
      S.notes = merge3(base && base.notes, S.notes, remote.notes, (x) => x.id);
      // Settings: keep a change made on this device; otherwise take the other device's.
      if (remote.settings && (!base || JSON.stringify(S.settings) === JSON.stringify(base.settings)))
        S.settings = { ...S.settings, ...remote.settings };
      writeLocal();
      applySettings();
    }
    const p = syncPayload();
    await syncBackend().put(await encryptText(JSON.stringify(p), sync.pass));
    lsSet(SYNC_KEYS.base, JSON.stringify(p));
    sync.hasCloud = true;
    sync.last = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    sync.msg = "";
  } catch (e) {
    sync.msg =
      e && e.name === "OperationError"
        ? "That passphrase doesn't open your synced data. Check it and try again."
        : navigator.onLine === false
          ? "You're offline. Your changes are saved on this device and will sync when you're back online."
          : "Syncing didn't work this time. Your information is still saved on this device.";
    if (e && e.name === "OperationError") {
      sync.pass = "";
      lsSet(SYNC_KEYS.pass, "");
    }
  }
  sync.busy = false;
  paintSync();
}
// Called by save(): sync a few seconds after the last change.
function syncSoon() {
  if (!SYNC.enabled || !sync.user || !sync.pass) return;
  clearTimeout(sync.timer);
  sync.timer = setTimeout(syncNow, 3000);
}
// Called by "Delete everything": forget sync on this device (the synced copy itself stays online).
function syncForget() {
  Object.values(SYNC_KEYS).forEach((k) => lsSet(k, ""));
  if (sync.user && sync.be) sync.be.signOut().catch(() => {});
  Object.assign(sync, { user: null, pass: "", hasCloud: null, msg: "", last: "" });
}
async function syncBoot() {
  await Promise.resolve(); // let the rest of the app finish starting first
  if (isShared()) return;
  const link = /[?&]oobCode=/.test(location.search);
  if (!lsGet(SYNC_KEYS.on) && !link && SYNC.backend !== "fake") return; // load nothing for people who don't sign in
  try {
    sync.user = await syncBackend().init();
  } catch {
    return;
  }
  if (!sync.user) return lsSet(SYNC_KEYS.on, "");
  lsSet(SYNC_KEYS.on, "1");
  sync.pass = lsGet(SYNC_KEYS.pass);
  if (sync.pass) return syncNow();
  try {
    const got = await syncBackend().get();
    sync.hasCloud = !!(got && got.blob);
  } catch {}
  paintSync();
}
window.addEventListener("online", () => syncSoon());

/* ---- Slim bar at the top of Profile (quick sign-in; the full card below has the details) ---- */
function syncBar() {
  if (!SYNC.enabled || isShared()) return "";
  return `<div class="card sync-bar" id="syncBar" style="padding:10px 14px">${syncBarInner()}</div>`;
}
function syncBarInner() {
  if (!sync.user)
    return `<div class="row" style="flex-wrap:wrap;gap:8px;align-items:center">
        <span class="small"><strong>Save across devices</strong> <span class="muted">(optional)</span></span>
        <button type="button" class="btn quiet sm" data-sync-in="google">Sign in with Google</button>
        ${sync.barEmail ? "" : `<button type="button" class="btn quiet sm" data-sync-bar-email aria-expanded="false">Sign in with email (Outlook, Hotmail, any address)</button>`}
        <a class="small" href="#syncCard" data-sync-more>Privacy details</a>
      </div>
      ${
        sync.barEmail
          ? `<div class="field" style="margin-top:8px"><label for="syncBarEmail">Your email address. We'll send you a sign-in link (no password).</label>
        <input id="syncBarEmail" type="email" autocomplete="email" inputmode="email"></div>
      <div class="row" style="margin-top:8px;gap:8px;flex-wrap:wrap"><button type="button" class="btn sm" data-sync-in="email">Email me a sign-in link</button><button type="button" class="btn quiet sm" data-sync-bar-email-close>Cancel</button></div>`
          : ""
      }
      ${sync.msg && sync.msgAt === "bar" ? `<div class="notice" role="status" style="margin-top:8px"><p>${esc(sync.msg)}</p></div>` : ""}`;
  if (!sync.pass)
    return `<div class="row" style="flex-wrap:wrap;gap:8px;align-items:center">
        <span class="small">Signed in as <strong>${esc(sync.user.email || "your account")}</strong>. One more step: your sync passphrase.</span>
        <a class="small" href="#syncCard" data-sync-more>Finish setting up</a>
      </div>`;
  return `<p class="small" style="margin:0">Saving across devices as <strong>${esc(sync.user.email || "your account")}</strong>${sync.last ? ` · synced at ${esc(sync.last)}` : ""}.</p>`;
}

/* ---- Profile card ---- */
function syncCard() {
  if (!SYNC.enabled) return "";
  return `<div class="card" id="syncCard" aria-labelledby="sync-h">${syncInner()}</div>`;
}
function syncInner() {
  const h = `<h3 id="sync-h">Save across devices <span class="small muted">(optional)</span></h3>`;
  // A sign-in message started from the bar is shown in the bar instead (until signed in).
  const msg =
    sync.msg && !(sync.msgAt === "bar" && !sync.user)
      ? `<div class="notice" role="status"><p>${esc(sync.msg)}</p></div>`
      : "";
  if (isShared())
    return `${h}<p class="small">Not available in Shared Computer Mode. Turn it off on your own device to save your information across devices.</p>`;
  if (!sync.user)
    return `${h}<p class="small">You don't need an account to use Between. If you'd like your saved items, tasks, notes and settings on your other devices too, sign in. Your information is locked on this device with a passphrase only you know, so even the sign-in service can't read it.</p>
        ${msg}
        <div class="row" style="flex-wrap:wrap;gap:8px;margin-top:8px">
          <button type="button" class="btn quiet sm" data-sync-in="google">Continue with Google</button>
        </div>
        <div class="field" style="margin-top:10px"><label for="syncEmail">Or get a sign-in link by email: Outlook, Hotmail or any address (no password)</label>
          <input id="syncEmail" type="email" autocomplete="email" inputmode="email"></div>
        <div class="row" style="margin-top:8px"><button type="button" class="btn quiet sm" data-sync-in="email">Email me a sign-in link</button></div>
        <ul class="plain small" style="margin-top:10px">
          <li><strong>Never synced:</strong> your resume, documents in Help Me Understand, Ask Between conversations, your name and your location.</li>
          <li><strong>Stored online:</strong> your email address (to sign you in) and your locked information, which can't be read without your passphrase. Sign-in is provided by Google Firebase.</li>
          <li><strong>You're in control:</strong> download or delete your synced information at any time.</li>
        </ul>`;
  const who = `<p class="small">Signed in as <strong>${esc(sync.user.email || "your account")}</strong>.</p>`;
  if (!sync.pass) {
    const first = sync.hasCloud === false;
    return `${h}${who}${msg}
        <p class="small">${first ? "Create a sync passphrase. It locks your information before it leaves this device. Use at least 8 characters; a few unrelated words work well. If you forget it, your synced copy can't be opened, but the information on this device is never affected." : "Enter your sync passphrase to unlock your synced information on this device."}</p>
        <div class="field"><label for="syncPass">${first ? "New sync passphrase" : "Sync passphrase"}</label><input id="syncPass" type="password" autocomplete="${first ? "new-password" : "current-password"}" minlength="8"></div>
        ${first ? `<div class="field" style="margin-top:8px"><label for="syncPass2">Type it again</label><input id="syncPass2" type="password" autocomplete="new-password"></div>` : ""}
        <label class="row small" style="margin-top:8px"><input type="checkbox" id="syncRemember" checked> Remember the passphrase on this device</label>
        <div class="row" style="margin-top:8px;gap:8px;flex-wrap:wrap"><button type="button" class="btn sm" id="syncUnlock">${first ? "Start syncing" : "Unlock"}</button><button type="button" class="btn quiet sm" id="syncOut">Sign out</button></div>`;
  }
  return `${h}${who}${msg}
      <p class="small" aria-live="polite">${sync.busy ? "Syncing…" : sync.last ? `Synced at ${esc(sync.last)}. Changes sync automatically.` : "Changes sync automatically."}</p>
      <div class="row" style="margin-top:8px;gap:8px;flex-wrap:wrap">
        <button type="button" class="btn quiet sm" id="syncGo" ${sync.busy ? "disabled" : ""}>Sync now</button>
        <button type="button" class="btn quiet sm" id="syncDl">Download my synced information</button>
        <button type="button" class="btn quiet sm" id="syncOut">Sign out</button>
        <button type="button" class="btn danger sm" id="syncDel">Delete my account and synced information</button>
      </div>`;
}
function paintSync() {
  const bar = document.getElementById("syncBar");
  if (bar) {
    // Keep what was typed in the bar's email box and where the focus was.
    const typed = $("#syncBarEmail")?.value || "",
      barFocus = bar.contains(document.activeElement) ? document.activeElement.id : "";
    bar.innerHTML = syncBarInner();
    const box = $("#syncBarEmail");
    if (box) box.value = typed;
    if (barFocus) document.getElementById(barFocus)?.focus();
  }
  const c = document.getElementById("syncCard");
  if (!c) return;
  const focusId = document.activeElement && c.contains(document.activeElement) ? document.activeElement.id : "";
  c.innerHTML = syncInner();
  bindSync();
  if (focusId) document.getElementById(focusId)?.focus();
}
function bindSync() {
  const c = document.getElementById("syncCard");
  if (!c) return;
  // Shows the card's next step (email box or passphrase) without the browser changing the route.
  const toCard = () => {
    c.scrollIntoView({
      block: "start",
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
    });
    ($("#syncPass") || $("#syncEmail") || c).focus?.({ preventScroll: true });
  };
  document.querySelectorAll("[data-sync-more]").forEach(
    (a) =>
      (a.onclick = (e) => {
        e.preventDefault();
        toCard();
      })
  );
  document.querySelectorAll("[data-sync-bar-email], [data-sync-bar-email-close]").forEach(
    (b) =>
      (b.onclick = () => {
        sync.barEmail = b.hasAttribute("data-sync-bar-email");
        if (sync.msgAt === "bar") sync.msg = "";
        paintSync();
        (sync.barEmail ? $("#syncBarEmail") : $("#syncBar [data-sync-bar-email]"))?.focus();
      })
  );
  document.querySelectorAll("#syncCard [data-sync-in], #syncBar [data-sync-in]").forEach(
    (b) =>
      (b.onclick = async () => {
        const fromBar = !!b.closest("#syncBar");
        sync.msgAt = fromBar ? "bar" : "card";
        const method = b.dataset.syncIn,
          email = ($(fromBar ? "#syncBarEmail" : "#syncEmail") || {}).value?.trim() || "";
        if (method === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          sync.msg = "Enter your email address first.";
          return paintSync();
        }
        try {
          sync.link = email;
          const r = await syncBackend().signIn(method, email);
          if (r.linkSent) {
            sync.barEmail = false;
            sync.msg = `We sent a sign-in link to ${email}. Open it on this device to finish signing in. Check your junk folder if it doesn't arrive.`;
            return paintSync();
          }
          sync.user = r.user;
          lsSet(SYNC_KEYS.on, "1");
          const got = await syncBackend().get();
          sync.hasCloud = !!(got && got.blob);
          sync.msg = "";
        } catch (e) {
          sync.msg =
            e && e.message === "not_configured"
              ? "Sign-in isn't set up yet."
              : "Signing in didn't work. Check your connection and try again.";
        }
        paintSync();
        if (fromBar && sync.user) toCard();
      })
  );
  const unlock = $("#syncUnlock");
  if (unlock)
    unlock.onclick = async () => {
      const pw = $("#syncPass").value,
        pw2 = $("#syncPass2");
      if (pw.length < 8) {
        sync.msg = "Use at least 8 characters.";
        return paintSync();
      }
      if (pw2 && pw2.value !== pw) {
        sync.msg = "The two passphrases don't match.";
        return paintSync();
      }
      sync.pass = pw;
      if ($("#syncRemember").checked) lsSet(SYNC_KEYS.pass, pw);
      await syncNow();
    };
  const go = $("#syncGo");
  if (go) go.onclick = () => syncNow();
  const out = $("#syncOut");
  if (out)
    out.onclick = async () => {
      try {
        await syncBackend().signOut();
      } catch {}
      Object.values(SYNC_KEYS).forEach((k) => lsSet(k, ""));
      Object.assign(sync, { user: null, pass: "", hasCloud: null, last: "" });
      sync.msg = "Signed out. Your information is still saved on this device.";
      paintSync();
    };
  const dl = $("#syncDl");
  if (dl)
    dl.onclick = async () => {
      try {
        const got = await syncBackend().get();
        const data = got && got.blob ? JSON.parse(await decryptText(got.blob, sync.pass)) : syncPayload();
        const a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
        a.download = "between-synced-information.json";
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      } catch {
        sync.msg = "Downloading didn't work this time. Try again.";
        paintSync();
      }
    };
  const del = $("#syncDel");
  if (del)
    del.onclick = async () => {
      const ok = await confirmIt(
        "Delete your account and synced information?",
        `<p class="small">This deletes your sign-in account and the locked copy stored online. The information on this device stays here. This can't be undone.</p>`,
        t("delete")
      );
      if (!ok) return;
      try {
        await syncBackend().remove();
        Object.values(SYNC_KEYS).forEach((k) => lsSet(k, ""));
        Object.assign(sync, { user: null, pass: "", hasCloud: null, last: "" });
        sync.msg = "Your account and synced information were deleted. Your information is still on this device.";
      } catch (e) {
        sync.msg =
          e && e.code === "auth/requires-recent-login"
            ? "For your security, sign out, sign in again, then delete your account."
            : "Deleting didn't work this time. Try again.";
      }
      paintSync();
    };
}
if (SYNC.enabled) syncBoot();
