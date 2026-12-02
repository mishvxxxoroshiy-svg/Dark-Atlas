# DARK ATLAS — Architecture

## Product shape

DARK ATLAS is a research environment, not a generic news feed or a chat wrapper. Its information architecture is built around five connected layers:

1. **Places and time** — geographic records, coordinates, temporal context and map layers.
2. **Investigations** — questions, claims, evidence, hypotheses, contradictions, timelines and editorial status.
3. **Knowledge graph** — people, organizations, places, events and explicit relationships.
4. **Archive and sources** — articles, documents, external references, provenance and licensing.
5. **Community and governance** — user hypotheses, discussion, moderation, editorial review and administration.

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
  |-- Investigation service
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
