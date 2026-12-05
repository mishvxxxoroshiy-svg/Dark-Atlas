# DARK ATLAS — Private Case Studio

## Product role

Private Case Studio is the principal user-facing commercial workflow planned for DARK ATLAS. It is not the public editorial archive and not the community forum. A person can organize a private matter such as a missing-relative search, a criminal-case document review, a family-history investigation or another personal research question.

The case owner controls the workspace. Private case material is never published, indexed on the public atlas, used in public articles, exposed to community members or added to VANTA's shared knowledge by default.

## Reconstructed product map

DARK ATLAS is a hybrid research encyclopedia, interactive museum and investigation environment. The public product is organized around:

- **Atlas** — geographic exploration, layers, masks, markers, regional dossiers and place/time context.
- **Investigations** — editorially curated public cases with facts, evidence, hypotheses, contradictions, timelines and sources.
- **Archive** — illustrated articles and research guides across UFO/UAP, paranormal claims, unexplained events, true crime, dark history, psychology, secret files and forgotten mysteries.
- **Connections** — a provenance-bearing graph of people, organizations, places, events, documents and cases.
- **Community** — attributed discussions and user hypotheses, separated from editorial findings.
- **AI Research Engine** — source discovery, claim extraction, source-to-claim assessment, contradiction detection, hypothesis comparison and cited synthesis.
- **Administration** — editorial review, moderation, abuse handling, account governance and audit.
- **VANTA** — a separate evolving conversational identity that can help users navigate research. VANTA is not the evidence engine; personality and private memory never change evidence status.

The site supports Russian, English and Kazakh (ru/en/kk). The design direction is Obsidian Black / graphite with restrained burgundy, signal red and cold-blue accents. The interface should feel like a living research instrument, not a generic news feed.

## Private Case Studio workflow

A private case has these work areas:

1. **Overview** — the question, scope, current status, next actions and a transparent activity log.
2. **People and entities** — relatives, witnesses, officials, organizations, places and other entities. Use neutral labels and distinguish confirmed identity from user-provided claims.
3. **Timeline** — events with date precision, source references and an explicit unknown-date state.
4. **Evidence vault** — documents, photographs, audio, video, messages and official records; preserve hashes, provenance and authenticity state. Original files are never rewritten.
5. **Sources** — official records, archives, media, books, datasets, interviews and user-provided references. Preserve retrieval time and the original URL.
6. **Claims ledger** — atomic statements classified as fact, allegation, interpretation, question or hypothesis. Each claim has its own review status.
7. **Hypotheses** — competing explanations with revisions and links to the claims/evidence they explain or challenge.
8. **AI research sessions** — bounded tasks such as timeline review, source assessment, contradiction scan, hypothesis comparison and next-step suggestions. Each run has a visible provider/model, task, status and cost/usage estimate.
9. **Export and sharing** — owner-controlled export and explicitly permissioned collaboration; private is the default and public publishing is a separate editorial process.

## Evidence rules

- A user statement is recorded as user-provided, not silently upgraded to fact.
- A source is not proof merely because it mentions a topic.
- AI must map each conclusion to the actual supporting or refuting source passages.
- Contradictions remain visible; the model must not silently choose a side.
- Allegations about identifiable people are never presented as established guilt without authoritative adjudication and careful editorial/legal review.
- The product is an organizer and research assistant, not a police service, emergency response channel, lawyer or substitute for investigators.
- AI must not encourage confrontation, stalking, doxxing, vigilantism, illegal access, evidence tampering or public accusations.
- For imminent danger or missing-person emergencies, the interface should direct users to local emergency services and competent authorities rather than implying that AI can intervene.

## Privacy and security rules

- Every personal case is private and owner-scoped by default.
- Separate private-case tables from public editorial investigations and public graph records.
- Encrypt sensitive text and files before storage; object storage is private, never public by URL.
- Enforce owner isolation in application authorization and PostgreSQL row-level security.
- Keep an append-only access/audit trail.
- Do not send private case content to an external model until the owner has explicitly consented to that provider/task. Offer redaction/minimization first.
- Never put raw case documents, names, allegations, prompts or model outputs in ordinary logs.
- Provide export, deletion, retention controls and consent revocation.
- Never train shared VANTA/persona memory on private case material.

## Monetization boundary

The recovered early brief explicitly required a zero-tenge start and no paid API keys, mandatory paid subscriptions, paid map keys or hidden charges. The archive does not contain a user-approved price list or specific subscription tiers. Therefore pricing is not invented in this implementation.

The commercial product hypothesis is the Private Case Studio: a free public atlas/archive can introduce the platform; paid value may later attach to private case capacity, secure evidence storage, advanced research sessions, collaboration and export. Before charging, the platform must show limits and prices clearly, enforce per-run spend ceilings and require explicit purchase/consent. Free-tier quotas must never silently turn into paid usage.

## Current implementation status

- Existing public investigations and evidence-oriented data types are present.
- Existing PostgreSQL migration 0001 defines shared research, identity, source, evidence, hypothesis and community domains.
- Migration 0002 adds a separate owner-scoped private-case schema with row-level security.
- The running app still uses the JSON prototype store; the migrations are not applied to a production database.
- The UI preview must not accept real names, criminal allegations, documents or sensitive family information. Real private case intake remains blocked until PostgreSQL, encryption/key management, private object storage, account sessions, RLS tests, backups and deletion/export are operational.
- OAuth provider design includes Telegram, Google, Yandex ID and Apple. Buttons must remain disabled until each provider's credentials and callback verification are deployed and tested.
- No live private-case AI research is claimed until a consent-aware retrieval pipeline, auditable source handling and cost controls exist.

## Release gates

1. Provision PostgreSQL and private object storage with separate migration/runtime credentials.
2. Apply 0001 and 0002 in staging; test RLS for every private child table and cross-account denial.
3. Implement typed repositories, encryption envelope/key rotation, signed upload/download URLs and virus/file validation.
4. Implement session rotation, CSRF/origin protections, account recovery and provider OAuth.
5. Add owner consent, data minimization, AI provider allowlists, per-case budget limits and redaction.
6. Implement retrieval adapters with provenance snapshots and claim-level source assessments.
7. Run security review, deletion/export tests, backup restore drills and end-to-end tests before enabling real case intake.
