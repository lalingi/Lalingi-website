# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Marketing site for **Lalingi**, an Iraqi restaurant in Riyadh. Plain static HTML/CSS/JS — no build step, no package manager, no tests. Deployed to Firebase Hosting (project `lalingiwebsite`).

## Commands

There is no build, lint, or test pipeline. Edit files and reload the browser.

- **Local preview:** open `index.html` directly, or `npx serve .` / `python -m http.server` from the repo root.
- **Live preview on Firebase:** `firebase hosting:channel:deploy <name>`
- **Deploy to production:** `firebase deploy --only hosting`

`firebase.json` serves the repo root as the hosting public directory and ignores dotfiles and `node_modules`.

## Architecture

Three top-level files drive the entire site:

- [index.html](index.html) — the whole page lives here as one document. Sections are anchor-linked from the nav (`#home`, `#story`, `#dishes`, `#atmosphere`, `#visit`). Document is `lang="ar" dir="rtl"` by default; the lang toggle in [script.js](script.js) flips `dir`/`lang` on `<html>` but does not swap text content (Arabic and English copy are both rendered side-by-side in the markup, typically as an `h*.arabic-text` plus an English `<p>`).
- [styles.css](styles.css) — design tokens are CSS custom properties on `:root` (gold/olive/ivory palette tied to the logo, plus `--transition-slow`/`--transition-mid` easings). Reuse these vars rather than hardcoding colors. The `.reveal` → `.reveal.active` pattern is the scroll-in animation hook used throughout the markup.
- [script.js](script.js) — four small behaviors: sticky header (`#header.scrolled` after 50px), `IntersectionObserver` that adds `.active` to `.reveal` elements, language direction toggle, and smooth-scroll for nav anchors with an 80px header offset.

[firebase-config.js](firebase-config.js) is loaded as an ES module and only initializes Firebase Analytics — there is no Firestore, Auth, or backend wiring. The config (apiKey etc.) is a public web client config and is checked in intentionally.

Assets live under [assets/logo/](assets/logo/) and [assets/images/](assets/images/); referenced by relative paths from `index.html`.

## Conventions

- Bilingual content: Arabic uses `class="arabic-text"` (Noto Sans Arabic); English body uses Outfit. Keep both versions when adding copy.
- Any new section that should animate in on scroll needs `class="reveal"` on its container — the observer is set up once at script load over the existing node list, so dynamically added elements won't auto-animate.
- New nav entries must be a `<section id="...">` in `index.html` plus a matching `<a href="#...">` in the header `<nav>` for smooth-scroll to work.
