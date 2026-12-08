#!/bin/sh
# Copies ONLY the files visitors need into dist/, which is what Netlify publishes.
# Everything else (src/, tools/, netlify/functions/, README, .github, .env.example)
# stays private: it is never served from the website.
# The host (Cloudflare Pages; Netlify before) runs this automatically on every deploy.
set -e
cd "$(dirname "$0")/.."
rm -rf dist
mkdir -p dist
cp index.html _headers sw.js manifest.webmanifest icon.svg icon-192.png icon-512.png icon-maskable-512.png apple-touch-icon.png dist/
mkdir -p dist/screenshots && cp screenshots/*.png dist/screenshots/
cp -R data dist/data
# PDF.js for Help Me Understand (reads PDFs inside the visitor's browser; loaded only when a PDF is chosen).
mkdir -p dist/vendor && cp -R vendor/pdfjs dist/vendor/pdfjs
# Firebase for the optional "Save across devices" sign-in (loaded only when someone uses it).
cp -R vendor/firebase dist/vendor/firebase
# The Atkinson Hyperlegible Next typeface (and its licence), served by Between itself.
cp -R vendor/fonts dist/vendor/fonts
echo "Built dist/ with $(find dist -type f | wc -l | tr -d ' ') public files."
