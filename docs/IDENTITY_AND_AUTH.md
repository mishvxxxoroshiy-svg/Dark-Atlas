# DARK ATLAS — Identity and authentication design

## Account model

A DARK ATLAS account is the stable internal principal. A person may attach several sign-in identities to that account:

- Telegram Login (preferred first-class bridge to VANTA)
- Google
- Yandex ID
- Sign in with Apple
- Local username/password (optional fallback)

Each provider identity is identified by the provider's immutable subject identifier, not by display name or email. The unique key is \`(provider, provider_subject)\`. Email is profile metadata and is not a safe account-linking key.

## Sign-in and account linking

- A first-time provider login creates one account and one provider identity in a single database transaction.
- A returning provider login resolves the exact provider subject to its existing account.
- Linking a provider to an existing account requires a fresh authenticated session and a one-time OAuth transaction bound to that account.
- If the provider subject already belongs to another account, linking stops. The user must use a deliberate account-recovery/merge process; identities are never silently moved.
- Unlinking is permitted only when another usable sign-in method remains. The last authentication method cannot be removed without a recovery path.
- Provider access tokens are discarded after identity verification unless a specific future feature requires them. Any retained refresh token must be encrypted and separately consented.
- Never trust a provider's email as verified unless the provider's verified claim is validated.

## OAuth/OIDC protocol requirements

All provider flows are server-mediated Authorization Code flows with state validation, PKCE where supported, nonce validation for OIDC, strict redirect URI allowlists, short transaction expiry and one-time callback consumption. Use maintained protocol libraries for JWT/JWKS validation rather than handwritten cryptography.

### Telegram

Use the current Telegram Login / OpenID Connect flow where available, with Authorization Code + PKCE. Register exact allowed origins and redirect URIs with BotFather. Validate the ID token's signature, issuer, audience, expiry and nonce. The immutable Telegram subject is the provider key. Do not use the legacy widget hash check as a substitute for the current OIDC flow when implementing the new login.

Telegram documentation: https://core.telegram.org/bots/telegram-login

### Google

Use Google OpenID Connect. Validate signature against Google's published JWKS, issuer, audience, expiry and nonce. Use \`sub\` as the stable subject. Do not trust client-submitted profile JSON or accept an ID token without server-side validation.

Google documentation: https://developers.google.com/identity/openid-connect/openid-connect

### Yandex

Use Yandex ID OAuth 2.0 Authorization Code flow with state and PKCE where supported. Exchange the code server-side, then request the authenticated profile from the official Yandex ID API. Use the returned immutable Yandex user ID as the provider subject. Request only the minimum scopes; email and phone are not required for basic sign-in.

Yandex documentation: https://yandex.ru/dev/id/doc/en/

### Apple

Use Sign in with Apple for web with the Services ID, registered domain and exact return URL. Generate the client secret as a short-lived developer-signed JWT, exchange the authorization code server-side, and validate Apple's ID token against Apple's JWKS (issuer, audience, expiry, nonce). Persist the stable \`sub\`; email may be a private relay address and may only be provided on the first authorization.

Apple documentation: https://developer.apple.com/documentation/signinwithapplerestapi

## Session model

- Generate at least 256 bits of cryptographically secure randomness for each opaque session token.
- Store only a keyed or cryptographic hash of the token in \`auth_sessions\`.
- Cookie: HttpOnly, Secure in production, SameSite=Lax (or stricter where compatible), Path=/, no Domain unless required.
- Rotate sessions after sign-in, privilege changes and sensitive account-linking actions.
- Enforce idle and absolute expiry, revocation, logout-all-devices and account suspension.
- Use CSRF protection for state-changing cookie-authenticated requests.
- Never put access tokens, refresh tokens or session identifiers in URLs or logs.

## Roles and authorization

Roles are grants, not a single user-controlled string. The server checks permission for every operation. Admin bootstrap must remain a one-time operational procedure, never a public registration feature. Sensitive role changes require an audit event and preferably step-up authentication.

## Configuration required before provider launch

All credentials are server-side environment variables. Use distinct credentials for development, staging and production.

- Telegram: client ID/secret from BotFather Login configuration; exact allowed origins and callback URI.
- Google: OAuth client ID/secret; verified consent configuration and exact redirect URI.
- Yandex: OAuth app ID/secret; registered redirect URI and required scopes.
- Apple: Services ID, Team ID, Key ID, private key, registered domain and return URL.

No provider should appear as an enabled login button until its server-side configuration and callback validation are deployed and tested. Missing credentials are a disabled capability, not a fake demo login.


## Telegram bot and website account linking

Telegram OIDC sign-in on the website identifies the same Telegram subject used by the bot. For users who first registered through another provider, the website can offer an explicit **Connect VANTA in Telegram** action:

1. An authenticated website session requests a link challenge.
2. The server generates a high-entropy one-time token, stores only its digest in \`telegram_link_challenges\`, and gives the raw token to the user in a Telegram deep link.
3. The bot receives \`/start link_<token>\` and sends the token plus the Telegram sender's immutable numeric user ID to the backend over an authenticated bot-to-server channel.
4. The backend atomically consumes the unexpired challenge and links that Telegram subject to the requesting account. If the subject already belongs to another account, the operation is rejected and audited.
5. The raw token is never logged or persisted. Challenges expire quickly and cannot be replayed. The bot service must authenticate Telegram webhooks with the configured webhook secret and receive narrowly scoped database permission to execute `consume_telegram_link_challenge(bytea, text)`; it must not receive broad account-table access.

This link is not a second account system: it binds the bot conversation to the same DARK ATLAS account and therefore to the same private VANTA memory. A user can revoke the bot connection from account settings. Telegram OIDC and bot-link flows must converge on one canonical provider subject.
