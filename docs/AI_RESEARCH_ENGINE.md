# DARK ATLAS — AI Research Engine

## Purpose

The AI Research Engine is an evidence workflow, not a free-form answer box. It supports public editorial research and, only after the security gates pass, private owner-controlled case research. It is separate from VANTA.

## Research pipeline

1. **Research brief** — define the question, scope, date range, jurisdiction and what would count as a useful answer. Record exclusions and known unknowns.
2. **Discovery plan** — propose source types and search terms. Prefer primary sources, official registries, archives, peer-reviewed literature and original records where available.
3. **Retrieval** — retrieve only from allowlisted or explicitly approved sources. Validate URL scheme, host, DNS/IP ranges, redirects, content type, response size and timeout to prevent SSRF and unsafe file handling.
4. **Source snapshot** — preserve canonical URL, publisher, author, publication date, retrieval time, content hash, license/terms metadata and the exact passages used. A later-edited web page must not silently replace the version used in a report.
5. **Claim extraction** — split sources into atomic statements. Preserve exact quoted passages and location/page references. Store the source's own confidence and language separately from DARK ATLAS assessment.
6. **Claim ledger** — classify each statement as fact, allegation, interpretation, question or hypothesis. Attach supporting, conflicting and contextual sources individually.
7. **Cross-check** — compare dates, names, locations and event descriptions. Surface inconsistencies as candidates for human review; do not auto-resolve conflicts based on popularity or model confidence.
8. **Hypothesis comparison** — retain competing explanations. For each, show what it explains, what contradicts it, what evidence is missing and what observation could distinguish it from alternatives.
9. **Synthesis** — produce a concise report with a traceable chain from conclusion to claims to source passages. Separate established facts, reported claims, plausible interpretations, unresolved contradictions and unknowns.
10. **Semantic deduplication** — before a new public investigation or branch is created, compare its question, entities, time range and evidence outline against existing dossiers. Show likely overlaps and offer to continue the existing investigation; never silently merge cases.
11. **Review and revision** — the owner/editor can accept, reject, amend or annotate findings. Every revision is recorded; AI cannot silently overwrite a human decision.

## Research task types

- Timeline consistency review.
- Source provenance and quality assessment.
- Claim extraction from a document.
- Contradiction and discrepancy discovery.
- Hypothesis comparison.
- Research gap identification.
- Next lawful research steps.
- Drafting a sourced dossier or editorial article.

## Output contract

Every substantive result must include:
- The question/task and its scope.
- Sources used, with stable references and retrieval dates.
- Exact supporting or conflicting passages where licensing permits.
- A distinction between source content and model inference.
- Uncertainty and missing data.
- Alternative explanations.
- What would change the conclusion.
- Model/provider and usage/cost metadata for AI runs.

Never use numeric confidence scores as a substitute for evidence. Avoid simplistic trust meters. Prefer descriptive states such as unverified, supported by one source, independently corroborated, disputed, contradicted or unresolved, each with an explanation.

## Private case mode

Private case mode is a separate authorization boundary:
- Load only the owner's selected case and selected records.
- Do not use public search providers with personal names, case identifiers, addresses or sensitive case facts unless the owner explicitly approves the specific external disclosure.
- Offer redaction and data minimization before any external model call.
- Obtain per-case consent for the selected provider and task.
- Show the provider, model, expected usage and any charge before the run; require explicit confirmation for paid use.
- Enforce a hard per-case and per-account budget. Stop rather than silently switch to a paid provider.
- Do not log prompts, documents, names, allegations or generated private content in ordinary application logs.
- Encrypt run results and keep a non-sensitive audit record.
- Do not add private case material to VANTA memory, public search indexes, editorial drafts or community content.

## Public source discovery currently implemented

The AI page contains a metadata-only scholarly search adapter using OpenAlex and Crossref. It is not an AI synthesis engine and does not establish that a publication supports a claim. Search queries are sent to those external public catalogues, so the UI warns users not to enter private case details. The endpoint requires an account and returns a capped list of bibliographic records.

## What remains before full research automation

- Persistent source snapshot store and content hashing.
- Retrieval allowlist and SSRF-safe fetcher.
- HTML/PDF/document extraction with page/paragraph locators.
- OCR and transcription with original-file preservation.
- Claim extraction and evidence-to-claim graph.
- Contradiction candidate generation with human review.
- Background job queue and resumable research runs.
- Private-case consent and encrypted retrieval.
- Cost accounting, provider allowlists and budget enforcement.
- Evaluation set for hallucinations, citation correctness, false contradictions and bias.
