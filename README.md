# DARK ATLAS

**An evidence-led atlas for investigations, places, events, documents and competing explanations.**

DARK ATLAS is a multilingual research platform. It brings together an interactive geographic atlas, investigative dossiers, a documentary archive, a relationship graph, a research-source explorer, a community forum and an editorial administration workspace.

## Product principles

- **Evidence before narrative.** Documented facts, hypotheses, disputed claims and unverified material must remain visibly distinct.
- **Traceability.** Research claims should point to sources that readers can inspect. AI output is assistance, not evidence.
- **No manufactured certainty.** Missing sources, contradictory records and unresolved questions must be shown honestly.
- **Independent review.** AI may discover, compare and draft; publication remains subject to editorial review.
- **Privacy by design.** Private user conversations and account data must never become public research material by default.
- **Mobile-first access.** Core reading, navigation, maps and discussion flows must work on small screens as first-class experiences.
- **Multilingual interface.** Russian, English and Kazakh are supported. Research content must not be silently machine-translated when accuracy is uncertain.

## Current application

The recovered GigaStudio `dev` source is now imported into this repository.

| Area | Current route |
|---|---|
| Overview | `/` |
| Geographic atlas | `/atlas` |
| Investigations | `/investigations` |
| Investigation dossier | `/investigations/[slug]` |
| Archive | `/archive` |
| Archive item | `/archive/[slug]` |
| Relationship graph | `/graph` |
| Sources explorer | `/sources` |
| AI assistant | `/ai` |
| Community forum | `/forum` |
| Account | `/login`, `/profile` |
| Administration | `/admin` |

## Stack

- Next.js App Router, React and TypeScript
- Bun package manager
- Tailwind CSS and shadcn/ui-style primitives
- D3 and TopoJSON for visualization
- Multi-provider server-side AI adapter (Gemini, Groq, OpenRouter, Cloudflare Workers AI)

## Local development

Requirements: Node.js 24+ and Bun 1.3.14.

```bash
bun install --frozen-lockfile
bun run dev
```

Quality checks:

```bash
bun run lint
bun run typecheck
bun run build
```

Copy `.env.example` to `.env.local` and configure server-only credentials before enabling AI providers. Never commit API keys.

## Architecture and release status

- [Architecture and product boundaries](docs/ARCHITECTURE.md)
- [Initial security and production-readiness audit](docs/SECURITY_AUDIT.md)
- [VANTA integration contract](docs/VANTA_INTEGRATION.md)
- [Source recovery record](docs/RECOVERY.md)

**Important:** the recovered code is a substantial functional prototype, not yet a production-hardened service. The initial audit identifies persistence, rate limiting and evidence provenance as release blockers. Administrator bootstrap and production session-secret handling have received an initial hardening pass. Do not deploy with real user accounts or sensitive data until these are resolved.

## Source recovery

The initial codebase was recovered from the `dev` branch of `Dark-atlas-v2.0` and imported into the canonical `Dark-Atlas` repository. The source repository is retained temporarily as a recovery point until the imported project has passed build, security and functional verification.

## Project engineering docs

- [Repository consolidation and service boundaries](docs/REPOSITORY_CONSOLIDATION.md)
- [VANTA website presence checkpoint](docs/VANTA_WEBSITE_PRESENCE.md)
- [VANTA service documentation snapshot](docs/vanta-service/README.md)

- [Execution roadmap](docs/ROADMAP.md)
- [Data model](docs/DATA_MODEL.md)
- [Identity and authentication](docs/IDENTITY_AND_AUTH.md)
- [CAPTCHA and abuse controls](docs/CAPTCHA_AND_ABUSE.md)
- [Security audit](docs/SECURITY_AUDIT.md)
