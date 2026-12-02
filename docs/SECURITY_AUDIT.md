# Initial Security and Production-Readiness Audit

This audit reflects a source review of the recovered `dev` code. It is not a penetration test.

## Release blockers

### 1. JSON file persistence

`src/lib/store.ts` reads and writes `data/db.json` through Node filesystem APIs and a process-local cache. This is not safe for horizontally scaled, serverless or ephemeral hosting. Concurrent writes can overwrite one another; data may disappear on redeploy or instance replacement.

**Required:** migrate users, sessions, forum records, publication status and AI audit events to a transactional persistent database. Add schema migrations, constraints, indexes and backup/restore tests.

### 2. First registrant becomes administrator

`registerUser` currently assigns the `admin` role when the user table is empty. Public registration therefore controls initial administrator creation.

**Required:** remove public first-user privilege escalation. Bootstrap the first administrator through a one-time deployment secret or an explicit operator-controlled migration. Never rely on signup order.

### 3. Predictable fallback signing secret

`src/lib/auth.ts` falls back to a hard-coded development secret when `AUTH_SECRET` is absent.

**Required:** fail closed in production when `AUTH_SECRET` is missing; rotate and store it only in deployment secrets. Add session expiry and revocation strategy.

### 4. No request throttling

The AI ask route and authentication endpoints do not implement rate limiting in the reviewed code. The AI route is callable without an authenticated session.

**Required:** add per-IP and per-account throttles, payload limits, abuse monitoring and provider spend ceilings. Decide explicitly which AI features are public.

### 5. AI output is not evidence-grounded

`src/lib/ai-engine.ts` sends a question to a configured model with a short system prompt. It does not retrieve source documents, construct a claim ledger, or verify that citations support individual claims.

**Required:** label this feature as a general AI assistant until source retrieval and evidence attribution exist. Research conclusions must be backed by source records and editorial review.

## Additional hardening

- Add CSRF/origin checks for state-changing routes where appropriate.
- Validate all request bodies with schemas and reject oversized or malformed payloads.
- Add account lockout/backoff and security event logging.
- Review session cookie behavior behind the production proxy; set `secure` in production.
- Ensure admin and moderator operations are authorized server-side on every endpoint.
- Add content sanitization and safe rendering for user-submitted text.
- Add retention, deletion and export workflows for account data.
- Review third-party API terms and per-file image/document licensing.
- Add automated dependency and secret scanning.

## Verification still required

- Install dependencies with the pinned Bun lockfile.
- Run lint, TypeScript checks and production build.
- Test authentication, role boundaries, forum moderation and mobile navigation.
- Test data persistence across restarts and multiple instances after database migration.
- Perform a security review before accepting real accounts or sensitive submissions.
