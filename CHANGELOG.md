# Changelog

Format: [Keep a Changelog](https://keepachangelog.com), newest first.

## 2027-01-02 – feat: alerts start after the email is confirmed

### Changed

- After the form is sent, the page asks to click the link in the email; only then the alerts start.

## 2027-01-02 – feat: alerts are free

### Changed

- Alerts for Teide and Caminito del Rey are back and free, in all three languages. The form no longer asks for a currency or a payment;
  after it is sent, the page confirms that the alerts are on. Masca stays on hold.
- The page, its data for search engines and the terms say that the service is free. Refunds concern only earlier payments.

### Removed

- The `PURCHASES_ENABLED` switch: there is nothing to buy any more.

## 2026-12-27 – feat: purchases are disabled

### Changed

- Purchases are disabled: the buttons of Teide and Caminito del Rey are gray, with a note in the language of the page.
  To turn them on: `PURCHASES_ENABLED` in `scripts/cfg.js` and `PAYMENTS_ENABLED=true` in elteide-api.

## 2026-12-26 – feat: questions and answers for ChatGPT and other search engines

### Added

- "What is TeidePermit?" on all three pages: what it does, the price, and that permits are booked on the official website.
- The questions and answers of the guide as data (schema.org) for ChatGPT and other search engines, in each language. Until now the
  data had other questions than the page, and the Polish page had none.

## 2026-12-26 – feat: Spanish version and permit guide

### Added

- Spanish version of the page (`/es/`) and of the terms, with a Spanish flag in the language switch.
- "How to get a Teide summit permit" on all three pages: where, when and for how much, and what to do when it is sold out.

### Changed

- Shorter titles, headings and descriptions that start with what people search for.
- Lighter pictures on the cards, so the page loads faster.

### Fixed

- The number of spots per day (up to 300, not 200) and the period the app checks (about 8 weeks for Teide).
- Links between the language versions lead straight to the right addresses; the Polish page no longer repeats its tags.

## 2026-12-26 – fix: right address of the Polish page for search engines

### Fixed

- The Polish page tells search engines that its own address (`/pl/`) is the right one; until now it pointed to the English page.
- Both pages tell search engines about each other as language versions.
