# DARK ATLAS — free-first deployment architecture

## Decision

Keep the current Vercel deployment as an engineering preview only. Vercel Hobby is explicitly limited to personal/non-commercial use, so it is not the correct public hosting plan for a platform whose intended product includes paid private investigations. Do not launch paid features or accept real customer cases on Vercel Hobby.

For a zero-budget public MVP, evaluate and stage this stack:

- **Application hosting:** Cloudflare Workers Free, using the supported Next.js adapter path. Cloudflare currently documents Next.js 16 support through OpenNext; Cloudflare's newer vinext path is recommended for new projects but remains beta, so do not migrate blindly.
- **Relational database:** Neon Postgres Free. This preserves the existing PostgreSQL migrations and avoids rewriting the schema to D1.
- **Private file storage:** Cloudflare R2 Standard, with strict application quotas and private buckets. The free monthly allowance is 10 GB-month storage, 1 million Class A operations and 10 million Class B operations. R2 is usage-billed beyond included usage; never assume unlimited free storage.
- **AI inference:** Cloudflare Workers AI Free allocation, with a daily hard quota of 10,000 Neurons. The app must stop or queue AI work when the allowance is exhausted; it must never silently switch to paid inference.
- **Source discovery:** OpenAlex and Crossref public bibliographic APIs, already implemented for public metadata search. Respect provider rate limits and terms.

## Published free-tier constraints (checked 2026-12-05)

- Cloudflare Workers Free: 100,000 requests/day; 10 ms CPU time per request; 128 MB memory.
- Cloudflare D1 Free: 5 GB total storage, 5 million rows read/day and 100,000 rows written/day. D1 is not selected initially because the current migrations are PostgreSQL-specific.
- Cloudflare R2 Standard: 10 GB-month free storage, 1 million Class A operations and 10 million Class B operations per month; usage above the included allowance is billable.
- Cloudflare Workers AI: 10,000 Neurons/day free allocation; exceeding the allowance on Free causes further inference operations to fail, rather than granting unlimited free compute.
- Neon Postgres Free: 100 CU-hours per project/month, 1 GB storage per project, up to 20 GB across the account, and 5 GB public network transfer per project/month. Compute scales to zero when idle; quotas can suspend compute or block writes. Free tier does not provide production-grade backup/restore guarantees.

Limits can change. Recheck provider pricing and limits before enabling public traffic.

## Security and no-surprise-cost rules

1. Keep a visible global storage cap below the provider free allowance (initial target: 5 GB total private evidence, 100 MB per file, configurable per account).
2. Use random object keys; private bucket only; no public object URLs. Generate short-lived signed upload/download URLs only after ownership checks.
3. Encrypt private case files and sensitive fields before upload/write. Keep encryption keys separate from the database and object store.
4. Do not accept private case uploads until encryption, account isolation, RLS, deletion/export, backup strategy and malware/file validation are tested.
5. Use a server-side quota ledger. Reject uploads before the free storage cap; do not allow provider overage as a fallback.
6. Keep AI on an explicit allowlist of free models. Track daily Neuron usage; queue or reject when the free quota is exhausted. Never auto-fallback to a paid model or external provider.
7. External AI processing of a private case is disabled until the owner has consented to the named provider and task. Offer data minimization/redaction.
8. Add monitoring for request quotas, database compute/storage/egress, R2 storage/operations and AI usage. Notify the owner before approaching a cap.
9. Use a separate encrypted export/backup process. A free database tier with short restore history is not the only copy of private customer data.
10. No paid resource, billing plan, domain purchase, paid AI key or paid marketplace integration may be provisioned without explicit owner approval.

## Migration sequence

1. Keep current Vercel Preview for code review only.
2. Add a Cloudflare Worker deployment configuration and run local Worker-runtime compatibility tests; keep the Vercel build intact until parity is proven.
3. Create Neon staging database and run the existing PostgreSQL migrations with a migration-only credential.
4. Implement a typed Postgres repository and remove every production dependency on the JSON filesystem store.
5. Add R2 private object storage, envelope encryption, signed uploads/downloads, quotas, audit events and malware/file validation.
6. Add a separate least-privilege runtime database role, RLS context from verified sessions, account-isolation tests, backup/export/delete tests.
7. Add Cloudflare Workers AI as an optional provider with hard daily quotas and no paid fallback.
8. Run full end-to-end tests on Cloudflare Preview/Workers before changing the public domain or enabling real case intake.
9. Only after tests pass, move the canonical public hostname to Cloudflare and retire Vercel from public serving.

## Owner actions eventually required

- Create a Neon account/project and select a nearby supported region; copy the pooled runtime connection string and a separate direct migration connection string into the secure deployment environment.
- In Cloudflare, enable R2 only after reviewing the free allowance and billing flow; create a private bucket for DARK ATLAS.
- Authorize the GitHub repository in Cloudflare Workers Builds or provide the required account/deployment authorization through the Cloudflare dashboard.
- Choose the canonical public hostname. A free workers.dev hostname can be used for initial testing; a custom domain requires ownership of a domain.
- Do not paste database URLs, tokens, R2 secrets or encryption keys into ChatGPT or GitHub.

## Important limitation

This architecture can run a low-volume, fully functioning MVP within free allowances, not an unlimited commercial service. Free quotas can be exhausted, services may suspend or throttle, and free plans do not provide the availability, backups, support or contractual guarantees expected for high-sensitivity case management. The application must fail closed at quotas and must not claim enterprise-grade confidentiality or availability.
