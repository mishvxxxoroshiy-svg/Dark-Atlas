# VANTA website integration boundary

## Non-negotiable separation

VANTA is a separate product service and a persistent character. DARK ATLAS is the
research and investigation platform. They may share a website shell and account
experience, but they must not share their reasoning engines, system prompts,
knowledge stores, or development histories.

Do not route VANTA messages through `/api/ai/ask`, the investigation engine, the
editorial pipeline, or research-branch storage. Do not make VANTA responsible for
investigation claims, source verification, case ranking, or moderation decisions.

## Target topology

```text
Browser
  |
  | same-origin session
  v
DARK ATLAS Next.js BFF (/api/vanta/*)
  |
  | server-to-server authenticated request
  v
VANTA service (VANTA-BOT repository)
  |-- canonical shared character state (VANTA-owned)
  |-- private conversation and memory per linked account
  |-- explicit consent for generalized character learning
  |-- encrypted private storage
  `-- append-only generalized development history
```

The browser must never receive VANTA service credentials, database credentials,
encryption keys, provider API keys, or internal service URLs.

## Identity and ownership

- The web session is authenticated by DARK ATLAS, but its user UUID is not a
  Telegram user ID.
- Establish an explicit account-linking record between the DARK ATLAS user UUID
  and a VANTA principal. Do not derive a numeric Telegram ID from a web UUID.
- VANTA remains the authority for private conversation ownership, consent,
  memory access, deletion, and character development.
- A user may link Telegram and web access to one VANTA principal; both clients
  then reach the same private VANTA archive, never another user's archive.
- The BFF forwards only a short-lived, audience-bound assertion for the
  authenticated user. VANTA validates signature, issuer, audience, expiry,
  nonce/jti, and linked principal before accepting a request.

## API boundary

The future BFF should expose only the minimum browser-facing operations:

- `GET /api/vanta/session` — linked-account and availability status.
- `GET /api/vanta/history` — the current user's own bounded conversation history.
- `POST /api/vanta/messages` — send a message to the VANTA service.
- `GET /api/vanta/consent` and `PUT /api/vanta/consent` — inspect or change
  explicit permission for generalized character learning.
- `DELETE /api/vanta/account-data` — request deletion through VANTA's verified
  ownership path.

These are interface contracts, not implemented endpoints. Do not render a
working-looking chat UI until the service API, identity link, and persistence
path are live and tested end to end.

## Character learning and privacy

VANTA may interpret emotions in a private turn to respond with nuance. That
immediate understanding is not permission to modify the shared personality.
Only an explicit opt-in permits a later, separate reflection step. That step may
retain a broad, tentative human pattern, never the source story, user identity,
relationship details, names, locations, dates, quotes, or a recoverable narrative.
If consent is off, no shared reflection request is made.

Private memories, relationship history, and messages remain owner-scoped and
encrypted by VANTA. They are not DARK ATLAS evidence, research sources, article
material, or public forum content.

## Delivery gates

Before enabling the website chat:

1. VANTA must support a non-Telegram principal with the same owner-isolation
   guarantees as Telegram accounts.
2. Every private store and derived index must be encrypted or excluded from
   production; key management and legacy-data migration must be tested.
3. BFF-to-VANTA authentication, replay protection, per-user rate limits, and
   audit-safe error handling must pass integration tests.
4. Consent must be visible, revocable, and independently enforced by VANTA.
5. End-to-end tests must prove that two web accounts cannot read, search, mutate,
   or delete each other's conversations or memories.
6. The approved VANTA face remains canonical; web presentation must reference
   the canonical asset and must not regenerate or morph the identity.

Until these gates pass, the integration is design-only and must not be described
as deployed or operational.
