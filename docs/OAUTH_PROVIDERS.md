# DARK ATLAS — Identity provider integration checklist

## Account model

Use one DARK ATLAS account with multiple linked identities. The database already defines provider identities for password, Telegram, Google, Yandex and Apple. The immutable provider subject is the identity key. Email is an attribute, never an account-merge key.

## Required environment configuration

Common:
- APP_URL — canonical HTTPS origin.
- AUTH_SECRET — high-entropy server secret for session signing/encryption.
- DATABASE_URL — runtime PostgreSQL connection after database provisioning.
- DATABASE_MIGRATION_URL — separate migration credential, never exposed to browser code.

Google:
- GOOGLE_CLIENT_ID
- GOOGLE_CLIENT_SECRET
- Callback: /api/auth/callback/google

Apple:
- APPLE_CLIENT_ID (Services ID)
- APPLE_TEAM_ID
- APPLE_KEY_ID
- APPLE_PRIVATE_KEY
- Callback: /api/auth/callback/apple
- Verify the domain and return URL in Apple Developer configuration. Handle Apple's one-time user profile payload safely.

Yandex ID:
- YANDEX_CLIENT_ID
- YANDEX_CLIENT_SECRET
- Callback: /api/auth/callback/yandex

Telegram:
- TELEGRAM_BOT_TOKEN (server-only)
- TELEGRAM_BOT_USERNAME
- Allowed website origin / domain
- Callback: /api/auth/callback/telegram
- Validate the Telegram Login Widget signature using the documented HMAC derivation, compare hashes in constant time, enforce a short auth_date window and one-time nonce/replay protection. Do not trust client-supplied username or photo without signature verification.

Local password:
- Use Argon2id or a current, reviewed password-hashing implementation.
- Verify email only if email is collected; do not use unverified email to link identities.
- Rate-limit login, registration, recovery and verification endpoints.
- Rotate sessions after authentication and privilege changes.

## Security rules

- OAuth state and nonce are generated server-side, bound to the browser session and single-use.
- PKCE is required where supported.
- Validate issuer, audience, signature, expiry, nonce and redirect URI for OIDC providers.
- Store provider secrets only in Vercel encrypted environment variables, never in Git.
- Never log authorization codes, tokens, identity assertions or raw provider profile payloads.
- Account linking requires a currently authenticated user and fresh re-authentication.
- If an identity is already linked to another account, stop and require a safe recovery process; never merge based on matching email alone.
- Add tests for state mismatch, replay, invalid signature, expired tokens, account-link collision and unlinking the last login method.

## Release state

The login page currently shows Apple ID, Google, Telegram and Yandex ID as disabled planned providers. The schema supports those provider names, but no production credentials or callback implementation are configured. Keep the buttons disabled until each provider has passed the security tests above.
