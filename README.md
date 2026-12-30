# Xgo Local LLM Guide v1000.0

Original educational guide to running large language models (LLMs) locally on your own computer: a hardware/RAM/VRAM checker, a model-fit calculator, model size and quantisation (Q4/Q8) explained, context window and tokens/sec expectations, generic step-by-step setup (Ollama-style workflow described generically), an offline prompt template builder you can copy from, privacy/safety notes, a saved troubleshooting checklist, and a quiz. Your plan, checklist ticks and quiz answers are stored in localStorage on this device/browser, and you can export your plan as .txt or JSON.

## How to use — step by step
1. Open `index.html` (preview link first — nothing goes live until moelzy approves).
2. In Check, enter your RAM, VRAM (0 if none/shared), device type and free storage, then tap **Check my hardware** for a recommended model size range. Or tap **Load sample plan** to try a 16 GB laptop straight away.
3. Use the model-fit calculator: enter a model size in billions, pick a quantisation (start with Q4) and a context window, then tap **Calculate fit** to see estimated memory, headroom and tokens/sec.
4. Read Models for quantisation/context/speed, then follow Setup step by step — including the labelled picture guide — to install a separate local runtime from its official source and pull a model whose licence you have checked.
5. Build a prompt in Prompt and copy it into your local model. Use Fix if things are slow or crash, try the Quiz, and export your plan .txt/JSON from About.

## Honest limits
- Guide/planner only: this app does **not** download, bundle or run any LLM, and contains no model weights. Any runtime (for example an Ollama-style app) or model is separate software you choose, download from official/trusted sources, and install yourself.
- All memory, fit and tokens/sec numbers are estimates only. Real results vary by model architecture, runtime, context length, thermals and other apps. Always leave headroom.
- Check licences: every model and runtime has its own licence and terms; "open weights" is not always open source. This guide is educational, not legal advice.
- Local models hallucinate, have a knowledge cut-off, and are weaker than big cloud models. Verify anything important, especially health, legal, money and safety.
- No cloud by this app: no account, no tracking, no network calls in the page. Saved plan/checklist/quiz data stays in localStorage on this device/browser; clearing browser/site data can delete it, so export a backup.
- Single-file app, phone-first, left scrolling spacey 3D nebula icon rail, dark terminal style. Works offline as a guide.
- Preview before going live: moelzy checks the local `index.html` preview first; nothing is published, pushed to GitHub or offered by subscription until he approves.

## Price
Subscription A$20/month. By Joel Garland / Xgo.

## Permission to code
Ask first: open an issue, pull request only, at least one approval from moelzy, moelzy merges himself. All Rights Reserved.

## Tests
Run `node test.js` (structural checks plus pure-logic checks extracted between the LOGIC markers).

## Style + picture guide
- Big transparent 3D realistic icon (`icon.webp`, AI-generated illustration) behind the title writing, embedded as favicon and watermark, spacey 3D icon buttons, smaller clearer font (15.5px, 15px on phone).
- Labelled SVG picture diagram in Setup, "How it works — picture guide": Check your RAM → Pick a model size → Install a runtime → Chat offline, with an honest caption that this guide does not download or run models.

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

## Add to your phone Home Screen

Open this package's `index.html` in your phone browser, then use **Add to Home Screen** (iPhone Safari: Share button; Android Chrome: browser menu) to keep an Xgo shortcut with the rest of your apps. This is a browser shortcut, not an App Store or Google Play install: it opens the same page, needs the file or hosted page to stay where it is, and does not change the honest demo/starter limits above. It never asks for your password, card details or one-time codes.

## Files (18 top-level entries)

`.editorconfig` · `.gitattributes` · `.github` · `.gitignore` · `404.html` · `BRANCH-PROTECTION.md` · `CHANGELOG.md` · `CODE_OF_CONDUCT.md` · `CODEOWNERS` · `CONTRIBUTING.md` · `icon.webp` · `index.html` · `LICENSE` · `PRIVACY.md` · `README.md` · `SECURITY.md` · `SUPPORT.md` · `test.js`

The app/demo files are the starting point; the support, privacy, security, licence, changelog and GitHub permission files explain the honest demo/starter limits and how to get help. Ask first / pull request only / only moelzy merges; never send passwords, card details or one-time codes. Where a subscription is shown, pay only through the official Stripe checkout link in this README (PayPal only once the owner confirms it is live).

## Support and help

For support or help with this package, contact Xgo through the place you bought or downloaded it from, and say which package and version (v1000.0) you are using and what happened. Never send your password, card details or one-time codes to anyone — Xgo will never ask for them. Payment help and cancellations are handled safely inside Stripe (or PayPal once live) through the checkout link in the app where shown, not by bank transfer, gift card or code. Code changes are ask-first and pull-request only, need moelzy's approval, and only moelzy merges.

## Support

See `SUPPORT.md` for how to get help, the honest demo/starter limits, and the permission-only contribution rules (ask first, pull request only, only moelzy merges).

See `PRIVACY.md` for what stays on your device, the external checkout/link rules, and the honest demo/starter limits (ask first, pull request only, only moelzy merges).


## Package picture

Xgo Local LLM Guide uses the Xgo realistic professional v4 picture (deep navy/gold, adult presentation, no cartoon/kid look), embedded as the hero/guide picture in `index.html`. Image: AI-generated realistic picture — not a photograph. Honest limits: Demo / starter limits apply — see package page.
