# 🧭 ARA 3199 · 31xx Family Catalog

![ARA 3199](docs/banner.svg)

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

The hub of the ARA 31xx family: a trilingual catalog of the other **99 agents** (ara3100–ara3198), with a visible 99/99 counter, search by number, name or group in all three languages, group filters with counts, and local favorites. Each card links to the agent's page (`https://allyxzs.github.io/araNNNN/`) and to its repository (`https://github.com/allyxzs/araNNNN`).

## How the family is composed

The 31xx family grew in three blocks, and this catalog reflects that exactly:

- **ara3100–ara3149 — Automation & Smart Flows** (50 agents): 10 themes (Triggers, Scheduling, Webhooks, APIs, Integrations, Queues, Pipelines, RPA, Chatbots, Notifications) × 5 roles (Flow Architect, Automation Engineer, Systems Chronicler, Integration Guide, Process Guardian).
- **ara3150–ara3159 — Logistics** (10 agents): reorder queue, expiry-first picking, invoice reconciliation, shipment consolidator, depot balancing, ABC cycle counting, partial order tracker, volume quote selector, kit assembly planner and dock slot planner.
- **ara3160–ara3198 — EDITH's plan** (39 agents) in eight groups: Content (3160–3164), Habits & Health (3165–3169), Travel (3170–3174), Documents (3175–3179), Code (3180–3184), Backup & Security (3185–3189), Accessibility (3190–3194) and Daily Routines (3195–3198).
- **ara3199** is this hub.

## How to use

Open `index.html` in any modern browser (or the GitHub Pages site once published). Pick a language with the EN/PT/ES selector — English is the default, and your choice is remembered. Type in the search box to filter by number, name or group (accents are ignored), tap a group chip to filter by group, star agents to favorite them, and use "Favorites only" to see just those.

## Local-first and privacy

Everything runs in your browser. Your language preference and favorites are stored only in `localStorage` under the `ara3199:` namespace. No account, no tracking, and the page makes no network requests of its own — the only outbound links are the ones you click.

## Honest limits

- This is a catalog, not a launcher with live status: it does not check whether each agent's page is online right now; a link can fail if that agent has not been published yet or its Pages deploy is still running.
- Agent names are taken from each agent's own README in the three languages; if an agent is renamed later, this catalog needs an update to match.
- Favorites and language choice live in one browser on one device; clearing site data erases them, and they do not sync.

## Tests

`node tests/run.mjs` checks the complete trilingual data, the 99 unique entries ara3100–ara3198, Pages + repository links per entry, group filters and counts summing to 99, the mobile viewport and the local-first storage namespace.

## License

MIT — see [LICENSE](LICENSE).
