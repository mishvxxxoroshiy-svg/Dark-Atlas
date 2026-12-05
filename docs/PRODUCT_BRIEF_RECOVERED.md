# DARK ATLAS — Recovered product brief and decisions

This document consolidates the project history available from prior DARK ATLAS conversations and the current repository. It distinguishes user-approved constraints from assistant-proposed implementation details. It is not a verbatim transcript of every historical chat.

## 1. Origin and early direction

### 27 November 2026 — original product shape

The project was established as a hybrid encyclopedia, investigation platform and interactive museum. The intended atmosphere was hybrid: serious and documentary, but atmospheric enough to invite exploration. Multilingual support was part of the initial direction.

The first MVP constraints were deliberately small:
- Vite + React + TypeScript, HashRouter and a custom SVG map.
- No paid external map API.
- Local storage only for non-personal interface state.
- No accounts, comments, CMS, audio/video or monetization in that first MVP.
- Two or three reference investigations plus seven draft cases.
- Russian, English and Kazakh.
- Image-led editorial covers.

These were early MVP constraints, not the final product ceiling. Later conversations expanded the platform.

### 28 November 2026 — research universe and private investigations

DARK ATLAS was expanded into an interactive research universe: map, investigations, archive, AI, community, sources, connections, geospatial analysis and administration.

The early budget constraint was explicit:
- Starting budget: 0 KZT.
- Use free AI/services only.
- No paid API keys, mandatory paid subscriptions, paid map keys or hidden charges.
- If AI quota is unavailable, the site must continue working without AI.

The AI editorial engine was intended to create and improve original research articles using traceable sources and properly licensed media, not merely paste or repackage summaries. Before creating a new public case or research branch, the engine should check semantic similarity against existing investigations and suggest the closest existing dossier when the subject substantially overlaps, reducing duplicate cases. The private investigation workflow was described as a central high-value module. The proposed case structure included:
- Overview and background.
- Timeline.
- Evidence.
- Documents and photographs.
- Theories / hypotheses.
- Sources.
- Related cases.
- Community discussion as a separate, permissioned layer.

The research rules were explicit: facts, evidence, hypotheses and interpretations must remain distinct; AI must not turn a hypothesis into a fact. Confidence/status labels range from unverified through documented/disputed to closed/resolved. A user theory or popularity score must never silently change editorial truth status.

The original public journey was: discover a location or topic on the map, open a dossier, inspect evidence and sources, follow the timeline and related connections, then contribute a clearly attributed hypothesis or discussion where permitted. The West Kazakhstan / Uralsk region was selected as the first geographic pilot, with a custom SVG map, region-specific markers and dossier-style information widgets. The atlas was intended to grow from a local pilot into a global research map.

### 2 December 2026 — consolidation and VANTA

The project was consolidated around the main Dark-Atlas repository, importing 128 files from Dark-atlas-v2.0 (dev, commit a1db2a7) and preserving the broader architecture. The project moved from the early Vite MVP toward the current Next.js application.

The recovered target navigation is:
1. Atlas.
2. Investigations.
3. Archive.
4. Connections / knowledge graph.
5. Community.
6. AI Research Engine.
7. Administration.
8. VANTA.

The site languages are Russian, English and Kazakh (ru/en/kk). The visual direction evolved through graphite/near-black, charcoal and ivory, cold-blue and signal-red accents, restrained burgundy and living typography. The interface should feel atmospheric, strict and interactive rather than like a conventional news portal.

VANTA was defined as a separate, persistent conversational identity. The AI Research Engine handles evidence and research; VANTA is the personality and guide. VANTA's personality or private memories must never change evidence status. Private conversations must not become shared knowledge without explicit consent.

## 2. Private Case Studio — current central commercial direction

In the 5 December 2026 continuation, the user explicitly reaffirmed the central product as a private investigation workspace: a person can add a personal matter such as a criminal case, a missing or absent relative, or another family/personal research question, then work through it with the built-in research AI.

The intended experience is more than a chat:
- The owner creates a private case.
- The owner adds a question, context and people/organizations/places using neutral, attributable labels.
- Documents, photographs, audio, video, messages and official records can be organized in an evidence vault.
- Events become a dated timeline with date precision and source links.
- Sources are registered with provenance, retrieval time and original URLs.
- Claims are split into facts, allegations, interpretations, questions and hypotheses.
- Competing hypotheses remain separate and can be revised.
- AI can review chronology, compare sources, find contradictions, identify gaps and suggest lawful next research steps.
- Every AI output must show its source basis and uncertainty.
- The owner controls export, deletion and any future collaboration.

Private cases are not public editorial investigations. They must not appear in the public atlas, public graph, articles or forum unless the owner separately chooses an editorial submission and passes review.

### Safety and evidence boundaries

- A user's statement is recorded as user-provided, not as a verified fact.
- A source is not proof merely because it mentions a topic.
- Allegations about identifiable people must not be presented as established guilt without authoritative adjudication and careful review.
- AI must not encourage confrontation, stalking, doxxing, vigilantism, unauthorized access, evidence tampering or public accusations.
- The platform is not an emergency service, police service, lawyer or substitute for investigators.
- In immediate danger or a recent disappearance, the interface should direct people to competent local authorities and emergency services.
- Private content is never fed into VANTA's shared persona or public research memory.

### Privacy boundary

Private case intake stays disabled until persistent PostgreSQL, application-level encryption, private object storage, owner-scoped authorization, row-level security, audit logs, backups, restore tests, export and deletion are implemented and verified. External AI processing requires explicit per-case consent and visible provider/cost disclosure. Redaction and data minimization must be available.

## 3. Public library and audience

The public archive should welcome different audiences without flattening research quality. It needs material across the eight current research directions:
- Human Monsters / documented crime.
- Paranormal.
- Unsolved cases and disappearances.
- Unknown / UAP and unexplained events.
- Dark History.
- Human Mind / psychology.
- Secret Files / declassified documents.
- Forgotten Mysteries / archaeology and lost knowledge.

Public materials should use editorial covers, maps, timelines, documents, photographs, diagrams and related-case links where they add value. Images must be credited and labelled correctly: illustrative artwork is not evidence. The archive should include both accessible introductory guides and deeper dossiers.

## 4. Identity and accounts

The recovered identity design uses one stable DARK ATLAS account with several linkable sign-in identities:
- Apple ID / Sign in with Apple.
- Google.
- Telegram.
- Yandex ID.
- Local username/password as a fallback.

Provider identities are keyed by immutable provider subject, not email. Account linking must be an explicit authenticated action; matching email addresses must never merge accounts. Provider login buttons stay disabled until credentials, callback URLs and server-side token verification are configured and tested.

Telegram is also the bridge between the website and VANTA bot. The website and bot should ultimately resolve to one account and one account-scoped VANTA memory, not two separate identities.

## 5. Monetization — what is and is not confirmed

The broader commercial vision also included user accounts, personal cabinets, subscriptions, paid investigations, AI upgrades and a community/forum. The user now identifies the private investigation workflow as the main monetizable product direction. The public atlas and archive can act as the free discovery layer; private case capacity, storage, advanced research sessions, collaboration and exports are possible paid value.

However, the historical context recovered for this brief contains no user-approved tariff names, exact prices, subscription tiers or credit amounts. The original 0 KZT / no hidden charges constraint remains important. The repository therefore documents a free-first monetization proposal in docs/MONETIZATION.md, but does not invent prices or enable billing.

## 6. Current repository and release state

- Main repository: mishvxxxoroshiy-svg/Dark-Atlas.
- Current framework: Next.js App Router, TypeScript.
- VANTA-BOT remains a separate canonical backend project; DARK ATLAS contains the website presence and integration documentation.
- db/migrations/0001_core_identity_research.sql defines the shared identity/research domain.
- db/migrations/0002_private_case_studio.sql adds private owner-scoped case records and RLS.
- db/migrations/0003_editorial_cms.sql adds revisioned editorial documents and media metadata.
- src/lib/store.ts is still a JSON prototype. SQL migrations are validated in CI but are not applied to a production database.
- OAuth provider flows are designed but not active.
- The AI module has basic provider-backed question/answer capability and public scholarly metadata discovery via OpenAlex/Crossref; it is not yet a complete evidence-led investigation agent with source snapshots, claim assessments, contradiction analysis and durable jobs.
- The admin UI can change publication status but cannot yet persist article-body edits; the editorial CMS migration is a foundation, not a live editor.
- The /my-cases route is a fictional-only interface preview. It must not be used to enter real personal information.

## 7. Implementation priority

1. Provision a free-tier PostgreSQL service only after confirming its actual limits and no automatic paid overages; apply migrations 0001–0003 in staging.
2. Replace JSON storage with typed transactional repositories and account/session lifecycle.
3. Implement encryption, private object storage, upload validation, audit, RLS tests, export/deletion and restore drills.
4. Implement OAuth for Apple, Google, Telegram and Yandex.
5. Activate the editorial CMS and real article editor with revision history, media management and review workflow.
6. Build the consent-aware private case service and evidence vault.
7. Expand source retrieval, snapshots, licensing/provenance, claim-to-source assessments and contradiction detection.
8. Connect AI research sessions with per-run cost limits, provider disclosure and explicit consent.
9. Add billing only after the owner approves a transparent model and prices.
