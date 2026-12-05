# DARK ATLAS — Architecture

## Product shape

DARK ATLAS is a research environment, not a generic news feed or a chat wrapper. Its information architecture is built around five connected layers:

1. **Places and time** — geographic records, coordinates, temporal context and map layers.
2. **Investigations** — questions, claims, evidence, hypotheses, contradictions, timelines and editorial status.
3. **Knowledge graph** — people, organizations, places, events and explicit relationships.
4. **Archive and sources** — articles, documents, external references, provenance and licensing.
5. **Community and governance** — user hypotheses, discussion, moderation, editorial review and administration.
6. **Private Case Studio** — owner-only personal investigations, separate from public editorial cases and community content.

The current recovered application already contains routes and domain modules for these areas. It uses typed, localized starter data in `src/lib` and an App Router interface in `src/app`.

## Core domain rules

- A source is not automatically proof of every claim it mentions.
- A claim should have its own provenance and review state.
- Facts, interpretations, hypotheses, disputed statements and fiction must never share an indistinguishable visual status.
- Contradictions are first-class records, not something the AI should silently resolve.
- Every generated research draft should preserve source URLs, retrieval time, attribution and licensing metadata.
- User-submitted theories remain attributed to their authors and do not become editorial facts by popularity or reaction count.

## Planned target architecture

```text
Web / Mobile UI
      |
Next.js application + authenticated API
      |
Application services
  |-- Identity and access
  |-- Public editorial investigation service
  |-- Private Case Studio service (strict owner isolation)
  |-- Evidence ledger and source registry
  |-- Atlas / entity / relationship services
  |-- Forum and moderation
  |-- Editorial workflow
  |-- VANTA adapter
      |
Persistent database + object storage + background jobs
      |
External source adapters / AI providers
```

The existing `src/lib/store.ts` JSON-file store is only a prototype persistence layer. It must be replaced with a transactional database before multi-instance or serverless deployment. Research content currently stored in TypeScript modules should migrate to a reviewed content model once editorial tooling is ready.

## AI boundary

The research engine should operate as a set of constrained services:

- source discovery and retrieval;
- extraction of claims and metadata;
- claim-to-source mapping;
- contradiction detection;
- synthesis with explicit uncertainty;
- draft generation;
- editorial review and publication.

The model must not fabricate a citation, infer that a source supports a claim merely because it is topically related, or publish without review.

## VANTA boundary

VANTA is the conversational identity and user-facing guide. The evidence engine is a separate service. VANTA may ask research tools to investigate, summarize verified evidence, explain uncertainty and help a user navigate a dossier. Its evolving personality, opinions and private relationship memories must not alter evidence status.

Private conversations are isolated by account and are excluded from shared character learning unless the user explicitly opts in. Even with opt-in, raw private conversations must not be copied into public investigations.

## Localization

The interface supports `ru`, `en` and `kk`. The current content helpers provide Russian/English research text and a Kazakh fallback. This fallback must be visible and honest; factual content should not be machine-translated and presented as reviewed Kazakh copy.

## Deployment assumptions

- Keep provider keys and signing secrets on the server.
- Use a persistent database and object storage.
- Use background jobs for source retrieval and long-running research.
- Add structured audit logs for editorial and administrative actions.
- Add backups, restore drills, retention policies and account deletion workflows.
- Apply request limits to authentication, AI and user-generated-content endpoints.
- Verify mobile map usability, keyboard access and reduced-motion behavior.


## Durable data foundation

The first PostgreSQL domain migration is now defined at `db/migrations/0001_core_identity_research.sql`. It introduces account identities and sessions, registration verification, investigations, claims, evidence, sources and source snapshots, claim/source assessments, hypotheses and revisions, contradictions, graph entities and relationships, community branches and moderation, and separated VANTA persona/private-memory records.

This is a schema foundation only. The active application still uses `src/lib/store.ts`; production cutover is blocked until the database adapter, migration runner, data backfill, row-level-security tests, backups and restore drills are implemented. See `docs/DATA_MODEL.md`.

## Identity providers

The stable internal account can link Telegram, Google, Yandex ID, Apple and password credentials. Provider identities are keyed by immutable provider subject, never by email. Account linking requires an authenticated, explicit action. Each provider flow must use server-side authorization-code processing, state validation, PKCE where supported, OIDC nonce and issuer/audience/signature/expiry checks as applicable. Provider buttons remain disabled until credentials and callback validation are configured. See `docs/IDENTITY_AND_AUTH.md`.

## Registration protection

Registration uses a branded DARK ATLAS presentation around a server-verified managed challenge. Cloudflare Turnstile is the initial provider candidate; its Siteverify response must be checked server-side for every registration. A custom visual puzzle is not considered a security control unless it has server-issued, expiring, single-use challenges and has passed adversarial testing. Rate limiting remains a separate mandatory layer. See `docs/CAPTCHA_AND_ABUSE.md`.


## Editorial publishing boundary

The editorial CMS schema is introduced in `db/migrations/0003_editorial_cms.sql`. It stores localized article/investigation drafts, source manifests, revision snapshots and media metadata. The current public archive is still seeded from TypeScript modules; the admin interface can currently change publication status but cannot persist article-body edits. The CMS schema is not runtime-active until PostgreSQL repositories and media storage are provisioned.

The AI page also has a public scholarly metadata discovery adapter for OpenAlex and Crossref. It returns bibliographic metadata only; it does not establish that a source supports a claim. Queries leave DARK ATLAS for those public catalogues, so private case data must never be sent through this endpoint.

## Private Case Studio boundary

Private personal cases are a separate domain and must never be represented by public editorial investigation records. The dedicated schema is introduced in `db/migrations/0002_private_case_studio.sql`. Every private record is owner-scoped, every sensitive free-text payload is application-encrypted, and PostgreSQL RLS is defense in depth. Private evidence binaries live only in private object storage and are referenced by opaque object keys and content hashes. AI processing requires per-case explicit consent; ordinary logs store metadata only. The demo UI at `/my-cases` is fictional and must not accept real personal information until the release gates in `docs/PRIVATE_CASE_STUDIO.md` pass.
