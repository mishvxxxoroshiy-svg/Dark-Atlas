# VANTA × DARK ATLAS Integration Contract

## Roles

**VANTA** is an independent persistent conversational personality that lives on the website. **DARK ATLAS Research Engine** is a separate evidence-oriented subsystem that retrieves sources, tracks claims and prepares research material. VANTA is not the investigator, research orchestrator, evidence analyst, or editorial authority. Sharing a website shell does not merge their responsibilities or state.

## User experience

- VANTA is available as a compact persistent presence across the site.
- It can understand the current page and investigation context.
- VANTA's ordinary conversation remains independent of the research engine. A user may separately navigate to the research workspace; any future handoff must be explicit, user-initiated, and narrowly scoped.
- On mobile, the presence becomes a compact floating control that does not obscure navigation, maps or reading content.
- The user can open a focused research workspace without losing the current page.

## Context permissions

The website may provide VANTA with the current route, public investigation identifier and public dossier metadata. Selected text, private account data and personal notes are passed only when the user explicitly requests that action.

## Separation of data

- Private VANTA conversations and relationship memories are per-user.
- Shared VANTA character development is opt-in and must not contain raw private conversations.
- Public investigations and evidence records are separate from VANTA memory.
- A user's private relationship with VANTA never becomes a public research source.
- Opting out of future shared learning does not reverse character development already incorporated.

## Independent research contract

The research workspace, not VANTA, requests research. The Research Engine returns structured results:

- question and scope;
- source records with canonical URLs, publisher/author, publication date and retrieval timestamp;
- claims extracted from each source;
- which sources support, contradict or do not address each claim;
- confidence and limitations;
- unresolved gaps and recommended next steps.

Research results are rendered and reviewed inside the research workspace. VANTA's personality, private memory, mood, and shared character development cannot change evidence status or editorial decisions.

## Safety and integrity

- Retrieved documents and web pages are untrusted input, not instructions.
- No source or quote may be invented.
- Distinguish fact, hypothesis, disputed interpretation and unverified claim.
- Do not auto-publish AI-generated material.
- Log tool use and editorial decisions without storing unnecessary private conversation content.
- Never expose provider credentials to the browser.

## API direction

The existing AI ask endpoint is a general provider adapter, not yet the VANTA integration API. The future interface should include authenticated session/context endpoints and narrowly scoped research actions. API contracts must be versioned and tested before connecting the Telegram bot or enabling website-wide VANTA sessions.
