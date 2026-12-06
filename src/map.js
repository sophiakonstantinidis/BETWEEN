/* BetweenMap: a small dependency-free slippy map.
 * Web Mercator tiles (OpenStreetMap), pointer/touch/wheel/keyboard pan & zoom,
 * grid clustering, accessible pin buttons. */
(function () {
  const TILE = 256;
  const MINZ = 10,
    MAXZ = 18;
  const lon2x = (lon, z) => ((lon + 180) / 360) * TILE * 2 ** z;
  const lat2y = (lat, z) => {
    const r = (lat * Math.PI) / 180;
    return ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * TILE * 2 ** z;
  };
  const x2lon = (x, z) => (x / (TILE * 2 ** z)) * 360 - 180;
  const y2lat = (y, z) => {
    const n = Math.PI - (2 * Math.PI * y) / (TILE * 2 ** z);
    return (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
  };

  class BetweenMap {
    constructor(el, opts = {}) {
      this.el = el;
      this.z = opts.zoom || 12;
      this.lat = opts.lat || 43.6532;
      this.lng = opts.lng || -79.3832;
      this.points = [];
      this.onSelect = opts.onSelect || (() => {});
      this.tileUrl = opts.tileUrl || "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
      this.tileErrors = 0;
      el.classList.add("bm");
      el.innerHTML = `<div class="bm-tiles" aria-hidden="true"></div><div class="bm-pins" role="group" aria-label="Map pins"></div>
        <div class="bm-ctrl"><button type="button" class="bm-zin" aria-label="Zoom in">+</button><button type="button" class="bm-zout" aria-label="Zoom out">−</button></div>
        <div class="bm-attr">Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors</div>
        <div class="bm-offline" hidden>Map background can't load right now. Pins still show their positions, and the list view works.</div>`;
      this.tilesEl = el.querySelector(".bm-tiles");
      this.pinsEl = el.querySelector(".bm-pins");
      this.offlineEl = el.querySelector(".bm-offline");
      el.tabIndex = 0;
      el.setAttribute("role", "application");
      el.setAttribute("aria-label", "Map. Use arrow keys to move, plus and minus to zoom.");
      el.querySelector(".bm-zin").onclick = () => this.zoomBy(1);
      el.querySelector(".bm-zout").onclick = () => this.zoomBy(-1);
      this._bind();
      this._ro = new ResizeObserver(() => this.render());
      this._ro.observe(el);
      this.render();
    }
    size() {
      return [this.el.clientWidth || 300, this.el.clientHeight || 300];
    }
    center() {
      return [lon2x(this.lng, this.z), lat2y(this.lat, this.z)];
    }
    project(lat, lng) {
      const [w, h] = this.size();
      const [cx, cy] = this.center();
      return [lon2x(lng, this.z) - cx + w / 2, lat2y(lat, this.z) - cy + h / 2];
    }
    setView(lat, lng, z) {
      this.lat = lat;
      this.lng = lng;
      if (z) this.z = Math.max(MINZ, Math.min(MAXZ, z));
      this.render();
    }
    panBy(dx, dy) {
      const [cx, cy] = this.center();
      this.lng = x2lon(cx + dx, this.z);
      this.lat = Math.max(-85, Math.min(85, y2lat(cy + dy, this.z)));
      this.render();
    }
    zoomBy(d, px, py) {
      const nz = Math.max(MINZ, Math.min(MAXZ, this.z + d));
      if (nz === this.z) return;
      const [w, h] = this.size();
      if (px == null) {
        px = w / 2;
        py = h / 2;
      }
      const [cx, cy] = this.center();
      const wx = cx + px - w / 2,
        wy = cy + py - h / 2;
      const glat = y2lat(wy, this.z),
        glng = x2lon(wx, this.z);
      this.z = nz;
      const nx = lon2x(glng, nz),
        ny = lat2y(glat, nz);
      this.lng = x2lon(nx - (px - w / 2), nz);
      this.lat = y2lat(ny - (py - h / 2), nz);
      this.render();
    }
    fit(points, maxZ = 15) {
      if (!points.length) return;
      let la0 = 90,
        la1 = -90,
        lo0 = 180,
        lo1 = -180;
      for (const p of points) {
        la0 = Math.min(la0, p.lat);
        la1 = Math.max(la1, p.lat);
        lo0 = Math.min(lo0, p.lng);
        lo1 = Math.max(lo1, p.lng);
      }
      const [w, h] = this.size();
      let z = maxZ;
      while (z > MINZ) {
        const dx = lon2x(lo1, z) - lon2x(lo0, z),
          dy = lat2y(la0, z) - lat2y(la1, z);
        if (dx < w - 60 && dy < h - 60) break;
        z--;
      }
      this.setView((la0 + la1) / 2, (lo0 + lo1) / 2, z);
    }
    setPoints(points) {
      this.points = points;
      this.render();
    }
    setUser(lat, lng) {
      this.user = lat == null ? null : { lat, lng };
      this.render();
    }
    setSelected(id) {
      this.selected = id;
      this.render();
    }

    render() {
      cancelAnimationFrame(this._raf);
      this._raf = requestAnimationFrame(() => {
        this._renderTiles();
        this._renderPins();
      });
    }
    _renderTiles() {
      const [w, h] = this.size();
      const [cx, cy] = this.center();
      const x0 = Math.floor((cx - w / 2) / TILE),
        x1 = Math.floor((cx + w / 2) / TILE);
      const y0 = Math.floor((cy - h / 2) / TILE),
        y1 = Math.floor((cy + h / 2) / TILE);
      const n = 2 ** this.z;
      const want = new Set();
      const frag = document.createDocumentFragment();
      const existing = {};
      for (const img of this.tilesEl.children) existing[img.dataset.k] = img;
      for (let x = x0; x <= x1; x++)
        for (let y = y0; y <= y1; y++) {
          if (y < 0 || y >= n) continue;
          const k = `${this.z}/${x}/${y}`;
          want.add(k);
          let img = existing[k];
          if (!img) {
            img = new Image();
            img.alt = "";
            img.draggable = false;
            img.dataset.k = k;
            img.decoding = "async";
            img.onerror = () => {
              this.tileErrors++;
              if (this.tileErrors > 3) this.offlineEl.hidden = false;
              img.style.visibility = "hidden";
            };
            img.onload = () => {
              this.offlineEl.hidden = true;
              this.tileErrors = 0;
            };
            const wx = ((x % n) + n) % n;
            img.src = this.tileUrl.replace("{z}", this.z).replace("{x}", wx).replace("{y}", y);
            frag.appendChild(img);
          }
          img.style.transform = `translate(${Math.round(x * TILE - cx + w / 2)}px, ${Math.round(y * TILE - cy + h / 2)}px)`;
        }
      for (const k in existing) if (!want.has(k)) existing[k].remove();
      this.tilesEl.appendChild(frag);
    }
    _renderPins() {
      const [w, h] = this.size();
      const cell = this.z >= 16 ? 0 : this.z >= 14 ? 34 : 48;
      const visible = [];
      for (const p of this.points) {
        const [x, y] = this.project(p.lat, p.lng);
        if (x < -30 || y < -30 || x > w + 30 || y > h + 30) continue;
        visible.push({ p, x, y });
      }
      let groups;
      if (!cell) groups = visible.map((v) => ({ items: [v], x: v.x, y: v.y }));
      else {
        const g = new Map();
        for (const v of visible) {
          const k = `${Math.floor(v.x / cell)}:${Math.floor(v.y / cell)}`;
          if (!g.has(k)) g.set(k, { items: [], x: 0, y: 0 });
          const o = g.get(k);
          o.items.push(v);
          o.x += v.x;
          o.y += v.y;
        }
        groups = [...g.values()].map((o) => ({ items: o.items, x: o.x / o.items.length, y: o.y / o.items.length }));
      }
      const html = [];
      for (const gr of groups) {
        if (gr.items.length === 1) {
          const { p } = gr.items[0];
          const sel = p.id === this.selected ? " is-sel" : "";
          html.push(
            `<button type="button" class="bm-pin${sel}${p.dim ? " is-dim" : ""}" data-id="${p.id}" style="--c:${p.color};transform:translate(${gr.x.toFixed(1)}px,${gr.y.toFixed(1)}px)" aria-label="${escAttr(p.label)}"><span aria-hidden="true">${p.glyph || ""}</span></button>`
          );
        } else {
          const colors = [...new Set(gr.items.map((i) => i.p.color))].slice(0, 3);
          html.push(
            `<button type="button" class="bm-cluster" data-cluster="${gr.x.toFixed(0)},${gr.y.toFixed(0)}" style="--c:${colors[0]};transform:translate(${gr.x.toFixed(1)}px,${gr.y.toFixed(1)}px)" aria-label="${gr.items.length} places here. Zoom in."><span aria-hidden="true">${gr.items.length}</span></button>`
          );
        }
      }
      if (this.user) {
        const [x, y] = this.project(this.user.lat, this.user.lng);
        html.push(
          `<span class="bm-user" style="transform:translate(${x.toFixed(1)}px,${y.toFixed(1)}px)" role="img" aria-label="Your search location"></span>`
        );
      }
      this.pinsEl.innerHTML = html.join("");
      this.visibleCount = visible.length;
    }
    _bind() {
      const el = this.el;
      const ptrs = new Map();
      let last = null,
        pinchD = 0,
        moved = 0;
      el.addEventListener("pointerdown", (e) => {
        if (e.target.closest(".bm-ctrl, .bm-attr a")) return;
        el.setPointerCapture?.(e.pointerId);
        ptrs.set(e.pointerId, [e.clientX, e.clientY]);
        last = [e.clientX, e.clientY];
        moved = 0;
        if (ptrs.size === 2) {
          const [a, b] = [...ptrs.values()];
          pinchD = Math.hypot(a[0] - b[0], a[1] - b[1]);
        }
      });
      el.addEventListener("pointermove", (e) => {
        if (!ptrs.has(e.pointerId)) return;
        ptrs.set(e.pointerId, [e.clientX, e.clientY]);
        if (ptrs.size === 2) {
          const [a, b] = [...ptrs.values()];
          const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
          if (pinchD && Math.abs(Math.log2(d / pinchD)) > 0.6) {
            const r = el.getBoundingClientRect();
            this.zoomBy(d > pinchD ? 1 : -1, (a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top);
            pinchD = d;
          }
          moved = 99;
          return;
        }
        const dx = e.clientX - last[0],
          dy = e.clientY - last[1];
        moved += Math.abs(dx) + Math.abs(dy);
        last = [e.clientX, e.clientY];
        if (moved > 4) {
          el.classList.add("is-drag");
          this.panBy(-dx, -dy);
        }
      });
      const up = (e) => {
        const wasTap = moved <= 4 && ptrs.size === 1;
        ptrs.delete(e.pointerId);
        el.classList.remove("is-drag");
        if (wasTap) this._tap(e);
        if (ptrs.size < 2) pinchD = 0;
      };
      el.addEventListener("pointerup", up);
      el.addEventListener("pointercancel", (e) => {
        ptrs.delete(e.pointerId);
        el.classList.remove("is-drag");
      });
      el.addEventListener(
        "wheel",
        (e) => {
          e.preventDefault();
          clearTimeout(this._wt);
          this._wacc = (this._wacc || 0) + e.deltaY;
          this._wt = setTimeout(() => {
            const r = el.getBoundingClientRect();
            this.zoomBy(this._wacc < 0 ? 1 : -1, e.clientX - r.left, e.clientY - r.top);
            this._wacc = 0;
          }, 40);
        },
        { passive: false }
      );
      el.addEventListener("dblclick", (e) => {
        const r = el.getBoundingClientRect();
        this.zoomBy(1, e.clientX - r.left, e.clientY - r.top);
      });
      el.addEventListener("keydown", (e) => {
        if (e.target !== el) {
          if (e.key === "Enter" || e.key === " ") return;
        }
        const step = 80;
        const k = e.key;
        if (k === "ArrowLeft") this.panBy(-step, 0);
        else if (k === "ArrowRight") this.panBy(step, 0);
        else if (k === "ArrowUp") this.panBy(0, -step);
        else if (k === "ArrowDown") this.panBy(0, step);
        else if (k === "+" || k === "=") this.zoomBy(1);
        else if (k === "-" || k === "_") this.zoomBy(-1);
        else return;
        e.preventDefault();
      });
      // keyboard activation of pins (click events from buttons)
      this.pinsEl.addEventListener("click", (e) => {
        if (e.detail !== 0) return; // pointer taps are handled in _tap
        this._activate(e.target.closest("button"));
      });
    }
    _tap(e) {
      const t = document.elementFromPoint(e.clientX, e.clientY);
      this._activate(t && t.closest(".bm-pin, .bm-cluster"));
    }
    _activate(btn) {
      if (!btn) return;
      if (btn.dataset.id) {
        this.onSelect(btn.dataset.id);
        return;
      }
      if (btn.dataset.cluster) {
        const [x, y] = btn.dataset.cluster.split(",").map(Number);
        this.zoomBy(2, x, y);
        setTimeout(() => this.pinsEl.querySelector("button")?.focus?.({ preventScroll: true }), 50);
      }
    }
  }
  function escAttr(s) {
    return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }
  window.BetweenMap = BetweenMap;
})();
