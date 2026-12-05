# DARK ATLAS — Monetization model (working proposal)

> Status: product proposal for implementation planning, not a recovered user-approved price list. No prices or payment provider are configured.

## The product that can earn revenue

The core commercial value is the **Private Case Studio**: a secure personal research workspace in which an owner organizes a real-world question, case or family matter with a structured timeline, evidence vault, source registry, claims ledger, competing hypotheses and consent-based AI research sessions.

This is distinct from the public atlas and archive. The public product builds discovery and trust; private case work creates the recurring high-value workflow.

## Product boundaries

### Public layer — free to explore
- Atlas, public map and open geographic dossiers.
- Public archive across all research directions.
- Curated public investigations, sources and research guides.
- Public community reading and approved discussions.
- Basic public source discovery.

The public layer should remain useful without an account or paid plan wherever safety and moderation allow.

### Private layer — possible paid value
- Private case capacity and secure storage quotas.
- Evidence file volume and retention periods.
- OCR/transcription and document extraction.
- Source discovery and comparison sessions.
- Timeline, contradiction and hypothesis analysis.
- Exportable dossier reports and collaboration permissions.
- Higher research-run quotas with explicit cost controls.

## Pricing principles

- Do not invent or ship prices until the owner approves them.
- No hidden usage, no automatic paid overages and no silently enabled metered providers.
- Show the provider, model, expected usage and price/credit impact before each paid AI run.
- A user must explicitly confirm a paid run. Hard limits stop work when the budget is exhausted.
- Free quota exhaustion must not silently upgrade a user or charge a saved payment method.
- Private data must not be used for advertising, shared training or public content.
- Subscription cancellation, data export and case deletion must be straightforward.

## Rollout

1. **Zero-cost validation:** public archive and a fictional-only Case Studio preview; gather usability feedback without collecting real case data.
2. **Secure foundation:** PostgreSQL, encryption, private object storage, backups, audit logs, account recovery, deletion/export and access isolation.
3. **Free private beta:** limited case capacity and tightly bounded free AI/source quotas. Do not open real intake before security gates pass.
4. **Paid research capacity:** only after cost accounting, provider contracts, privacy review and user-approved pricing. Consider subscription capacity plus optional one-off research packs; do not decide the exact model before usage data exists.
5. **Professional collaboration:** explicit roles, evidence hand-off, export and audit trail for authorized collaborators.

## Metrics before pricing

Measure only privacy-safe operational aggregates: activation, case completion, evidence volume bands, source-discovery success, AI-run duration, provider cost per completed task, return usage, export rate and support load. Never use case titles, names, documents or allegation text as analytics dimensions.

## Historical constraint

The earliest project brief set a zero-tenge starting budget and prohibited paid AI keys, mandatory subscriptions, paid map keys and hidden charges. Later project history available for this reconstruction did not contain user-approved tariff names or exact prices. This proposal therefore preserves the free-first constraint and keeps monetization disabled until explicitly approved.
