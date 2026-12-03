# Repository consolidation map

Last verified: 2026-12-04

| Repository | Role | Status |
|---|---|---|
| [Dark-Atlas](https://github.com/mishvxxxoroshiy-svg/Dark-Atlas) | Main DARK ATLAS web application | Canonical web app |
| [Dark-atlas-v2.0](https://github.com/mishvxxxoroshiy-svg/Dark-atlas-v2.0) | Earlier development source and recovery point | Retained; VANTA website work carried forward |
| [VANTA-BOT](https://github.com/mishvxxxoroshiy-svg/VANTA-BOT) | Independent VANTA Character Core, Telegram adapter, private memory, development, persistence and privacy | Canonical VANTA service |
| [Vanta](https://github.com/mishvxxxoroshiy-svg/Vanta) | Placeholder repository | Empty except README |

DARK ATLAS owns website accounts, investigations, evidence, sources, public content and editorial workflow.

VANTA owns its persistent character, private conversations, personal memories, relationship context, consent and character development. They may share a site shell but never merge reasoning engines, prompts, knowledge stores or development histories.

The browser must never call the VANTA model provider directly or receive service/database/encryption credentials. A future authenticated DARK ATLAS backend-for-frontend must call VANTA using the signed server-to-server contract in `vanta-service/WEB_SERVICE_API_CONTRACT.md`.

The persistent VANTA presence and localized `/vanta` page are aligned with the current DARK ATLAS shell. The current graphite/ivory/cold-blue/signal-red landing experience is preserved; the older v2 homepage is not copied over it.

The VANTA UI remains a visual preview. Live conversation is not enabled. The site expects the exact approved portrait at `public/vanta/portrait.webp`, but the canonical binary is absent from the website repository. A deliberate placeholder is used instead of a broken image or invented replacement face.

The `docs/vanta-service/` directory mirrors VANTA-BOT contracts for convenience. VANTA-BOT remains the source of truth. Snapshot source: [commit d1bd8a0](https://github.com/mishvxxxoroshiy-svg/VANTA-BOT/commit/d1bd8a0beb0c298e0afa436b9ed5eb483ca34934).

Preserve both source repositories until the canonical web app, VANTA service and deployment pass functional/security verification. The current app still uses JSON-backed runtime storage; SQL migrations and CI do not mean production PostgreSQL is provisioned. GitHub Actions verifies code quality but does not host this Next.js server application.
