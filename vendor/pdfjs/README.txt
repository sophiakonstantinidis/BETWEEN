PDF.js 6.2.108 (legacy build), Apache License 2.0, by Mozilla. https://mozilla.github.io/pdf.js/
Used only by Help Me Understand to read the text of a PDF the person chooses, inside their browser.
Files are served from Between's own website: nothing is loaded from other websites and no PDF is uploaded.
The .mjs files were renamed to .js so every host serves them as JavaScript. The WebAssembly decoders
are not included (Between's security settings don't allow WebAssembly); PDF.js uses its JavaScript
fallbacks in wasm/ instead.
