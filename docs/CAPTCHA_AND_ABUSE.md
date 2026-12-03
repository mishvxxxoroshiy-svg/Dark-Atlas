# DARK ATLAS — Registration verification and abuse controls

## Product direction

The registration experience may use a DARK ATLAS / VANTA visual wrapper: a short dossier-style verification scene, a restrained mosaic or evidence-board motif, and clear accessible instructions. The visual treatment is ours; the security decision must come from a server-verifiable challenge provider and risk controls.

A client-side slider, drag puzzle, animation or JavaScript answer alone is not a CAPTCHA. Attackers can bypass browser code, replay requests or call the API directly.

## Initial production choice

Use Cloudflare Turnstile in Managed mode as the authoritative challenge. It chooses whether an interactive challenge is needed and provides a token. DARK ATLAS can style the surrounding panel and explanatory copy, but must not imitate a provider challenge or claim a custom puzzle is secure when it is not.

The registration API must call Siteverify on the server before creating the account. Verify:
- success is true;
- hostname is on the production allowlist;
- action equals the expected action (for example, \`register\`);
- token is fresh and has not been used;
- any configured cdata / request binding matches the expected flow.

Turnstile tokens expire after five minutes and are single-use. A browser widget without server-side Siteverify validation provides no protection.

Official docs:
- https://developers.cloudflare.com/turnstile/get-started/
- https://developers.cloudflare.com/turnstile/get-started/server-side-validation/

## Registration transaction

1. The browser requests a challenge for the \`register\` action.
2. Turnstile issues a short-lived token.
3. The browser sends username/password and token to the registration endpoint over HTTPS.
4. The server validates request size and schema, then calls Siteverify using the secret stored only on the server.
5. The server checks hostname, action, expiry and success; it never trusts a client-side boolean.
6. The server applies IP/account/device rate limits and username normalization.
7. The server creates account, password credential, initial member role and session in one database transaction.
8. The challenge token is treated as consumed; audit only outcome metadata, never secrets or full tokens.

If the challenge provider is unavailable, registration fails closed with a retry message. A bypass is allowed only in local automated tests with explicit test credentials and must be impossible in production.

## Anti-abuse layers

CAPTCHA is one signal, not the whole defense:
- Distributed rate limits for registration, login, password recovery, OAuth start/callback, AI requests and community writes.
- Progressive delays and temporary blocks, with care not to create easy denial-of-service against a victim.
- Password hash parameters and credential-stuffing detection.
- Email verification only if email becomes a required account feature; do not require it just because a provider may return an email.
- OAuth state, nonce, PKCE and one-time callback transactions.
- Request body limits, schema validation and strict origin/redirect allowlists.
- Audit suspicious events with privacy-minimizing metadata.
- Moderation and reporting controls for community abuse.

## Custom challenge future option

A fully custom mosaic puzzle can be explored as a secondary interaction after a threat model and abuse testing. It must be server-issued, expiring, single-use, rate-limited, bound to a registration intent and evaluated server-side. It should not replace Turnstile until independent automated solving, replay, accessibility and adversarial testing show meaningful resistance. Never treat puzzle completion as proof of identity.
