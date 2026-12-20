# Changelog

## 1.0.0 — 2026-12-20

- Initial release of the ARA 3199 hub: trilingual (EN default / PT / ES) catalog of the 99 agents of the 31xx family (ara3100–ara3198), with a visible 99/99 counter.
- Search by number, name or group in all three languages (accent-insensitive), group filters with counts (Automation & Smart Flows 50, Logistics 10, Content 5, Habits & Health 5, Travel 5, Documents 5, Code 5, Backup & Security 5, Accessibility 5, Daily Routines 4), and local favorites.
- Each card links to the agent's GitHub Pages site and repository.
- Local-first: language preference and favorites stored only in `localStorage` under the `ara3199:` namespace; no account, no tracking, no network requests.
- Trilingual READMEs (EN/PT-BR/ES) with the real three-block composition of the family and honest limits; MIT license; banner; `tests/run.mjs` covering i18n, the 99 unique entries, links, groups, viewport and storage namespace.
