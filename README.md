<div align="center">

# Wealth Day

### Freedom, measured in months. Not account balance.

A minimalist, zero-dependency, 100% local web app that turns the 20M-view X essay *"How to master the game of money"* into a 3-minute interactive ritual — ending with your printable **1-Page Operating Manual**, **Dark-Mode Crash Letter**, and **Privacy-Safe Share Card**.

<p>
  <a href="https://fangx-ai.github.io/wealth-day/"><strong>Live Demo →</strong></a>
  &nbsp;·&nbsp;
  <a href="./README.zh-CN.md"><strong>简体中文文档</strong></a>
  &nbsp;·&nbsp;
  <a href="https://x.com/Fangxin95399"><strong>Follow @Fangxin95399</strong></a>
</p>

<p>
  <img src="https://img.shields.io/badge/Live-fangx--ai.github.io%2Fwealth--day-0071E3?style=flat-square" alt="Live Demo">
  <img src="https://img.shields.io/badge/Privacy-100%25%20Local%20%C2%B7%20Zero%20Tracking-1D8348?style=flat-square" alt="100% Local">
  <img src="https://img.shields.io/badge/Dependencies-0%20(Vanilla%20HTML%2FCSS%2FJS)-1D1D1F?style=flat-square" alt="Zero Dependencies">
  <img src="https://img.shields.io/badge/Bilingual-EN%20%2F%20%E4%B8%AD%E6%96%87-6E6E73?style=flat-square" alt="Bilingual">
  <img src="https://img.shields.io/badge/License-MIT-black?style=flat-square" alt="MIT License">
</p>

<br>

<a href="https://fangx-ai.github.io/wealth-day/">
  <img src="./docs/preview-hero.png" alt="Wealth Day First Screen" width="880">
</a>

</div>

---

## Why I Built This

73,000+ people bookmarked `@antibearthesis`'s 32-minute essay *"How to master the game of money"* in 36 hours — yet almost nobody blocks 6 hours with pen and paper to finish all the exercises.

**Wealth Day** distills the entire framework into a calm, tactile 3-minute web experience:

- **Zero friction first screen** — Drag two sliders (`Accessible Cash` & `Real Monthly Spend`) and watch your **Months of Freedom** roll smoothly along a 12-month time ruler, with live double-leverage insight (why cutting fixed costs adds freedom twice as fast as a raise).
- **Zero Audit & 50% Crash Stress Test** — Catch the 5 traps that force you to sell at the bottom (thin runway, leverage, >10% APR debt, <5-yr cash in stocks, single-stock concentration).
- **The Honest Mirror (6 Questions)** — Honestly classify yourself as an *Index Builder*, *Core & Conviction*, or *Business Analyst*.
- **Dark-Mode Crash Letter Ritual** — Seal a letter to your future panicked self. Click **"Simulate -30% Crash · Unseal"** to experience the quiet dark-mode unsealing moment.
- **Instant Deliverables** — Print a clean A4 **1-Page Operating Manual**, export a **Privacy-Safe Share Card PNG** (automatically hides exact dollar/RMB balances!), or copy a pre-filled **AI Coach Prompt** with your exact numbers.

---

## Interface Highlights

<table>
  <tr>
    <td align="center" width="50%">
      <img src="./docs/preview-crash-dark.png" alt="Dark-Mode Crash Letter Unseal" width="100%">
      <br>
      <sub><b>Dark-Mode Crash Letter Ritual</b> — Smoothly dims the stage when unsealed</sub>
    </td>
    <td align="center" width="50%">
      <img src="./docs/preview-share-card.png" alt="Privacy-Safe Share Card" width="100%">
      <br>
      <sub><b>Privacy-Safe Share Card</b> — Hides exact balances so you can share safely</sub>
    </td>
  </tr>
</table>

---

## Privacy & Architecture

| Aspect | Implementation |
| :--- | :--- |
| **Data Privacy** | **100% client-side.** Zero backend, zero analytics, zero login. Numbers are saved only in your browser's `localStorage`. |
| **Tech Stack** | Pure HTML + CSS + Vanilla JavaScript (`index.html`, `styles.css`, `app.js`). Zero npm packages, zero build step. |
| **Canvas Export** | Native HTML5 Canvas 2D renderer — crisp 2x PNG exports work offline with zero external libraries. |
| **Print Layout** | Dedicated `@media print` stylesheet turns Step 5 into a clean A4 desk worksheet. |
| **Bilingual & Currency** | Instant toggle between `中文 / EN` and `¥ CNY / $ USD`. |

---

## Quick Start (Self-Host in 10 Seconds)

No `npm install`. No build tools. Just open `index.html` or deploy anywhere:

```bash
git clone https://github.com/Fangx-AI/wealth-day.git
cd wealth-day
# Double-click index.html, or serve locally:
npx serve .
```

Deploy for free to **GitHub Pages**, **Cloudflare Pages**, or **Vercel** by pointing directly to the root directory.

---

## Credits & Disclaimer

- Created by indie developer **[@Fangxin95399](https://x.com/Fangxin95399)**.
- Inspired by Noah **[@antibearthesis](https://x.com/antibearthesis)**'s essay *"How to master the game of money"*.
- Educational & personal planning tool only — **not financial advice**.

<div align="center">
  <br>
  <b>If this helped you calculate your Months of Freedom, consider giving it a ⭐ Star!</b>
</div>
