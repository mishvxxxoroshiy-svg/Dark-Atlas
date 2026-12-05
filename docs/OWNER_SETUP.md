# DARK ATLAS — owner setup checklist

This document lists the few provider-side actions that require the project owner. Never commit credentials or paste secrets into public issues, screenshots or source files.

## Before OAuth registration

1. Choose the canonical public HTTPS domain for DARK ATLAS. A Vercel Preview URL is not the final callback target: Preview deployments may be protected by Vercel SSO and are not a stable production identity.
2. Keep the provider buttons disabled until callback handlers, state/nonce/PKCE checks, identity persistence and end-to-end tests are deployed.
3. Once the canonical domain is fixed, register the exact callback URLs below. Do not guess or register an old preview hostname.

The callback path convention prepared for this project is:

- Google: `https://YOUR-DOMAIN/api/auth/callback/google`
- Yandex ID: `https://YOUR-DOMAIN/api/auth/callback/yandex`
- Apple: `https://YOUR-DOMAIN/api/auth/callback/apple`
- Telegram OIDC: `https://YOUR-DOMAIN/api/auth/callback/telegram`

For local development, use the matching `http://localhost:3000/api/auth/callback/<provider>` redirect only in a development OAuth client/app configuration where the provider supports localhost.

## Google Sign-In (no separate paid Google OAuth fee)

1. Open [Google Cloud Console](https://console.cloud.google.com/).
2. Create or select a project named DARK ATLAS.
3. Open [Google Auth Platform](https://console.cloud.google.com/auth/overview), complete Branding and Audience, and choose External if ordinary public users will sign in.
4. In Clients, create an OAuth client of type Web application.
5. Add the canonical site origin to Authorized JavaScript origins.
6. Add the exact Google callback URL above to Authorized redirect URIs.
7. Copy the OAuth Client ID and Client Secret into the Vercel project environment as sensitive values:
   - `GOOGLE_CLIENT_ID`
   - `GOOGLE_CLIENT_SECRET`
8. If the app remains in Testing mode, add test users. Before public launch, complete Google's verification requirements for the scopes actually requested. Request only basic profile and email scopes.

Official guide: https://developers.google.com/identity/oauth2/web/guides/get-google-api-clientid

## Yandex ID (no separate paid OAuth fee)

1. Open [Yandex OAuth — create an authorization app](https://oauth.yandex.ru/client/new/id/).
2. Sign in with the Yandex account that will own the application.
3. Select the user-authorization application type (not API access).
4. Name it DARK ATLAS and provide a support contact.
5. Request only the minimum login/profile permissions needed.
6. Register the exact Yandex callback URL above in the platform/redirect settings.
7. Save the application ID and secret in the Cloudflare Worker as secrets:
   - `YANDEX_CLIENT_ID`
   - `YANDEX_CLIENT_SECRET`

Official guide: https://yandex.ru/dev/id/doc/ru/register-auth

## Telegram Login (free)

1. Open [@BotFather](https://t.me/BotFather) in Telegram.
2. Create a dedicated DARK ATLAS login bot with `/newbot`, or explicitly decide that an existing DARK ATLAS-owned bot will also serve as the login identity.
3. Open the bot's Login Widget / Telegram Login settings and add the canonical website origin and the exact Telegram callback URL above to Allowed URLs.
4. Copy the Telegram Login Client ID and Client Secret shown by BotFather's Login settings. Also keep the bot token and username.
5. Add these as Cloudflare Worker secrets:
   - `TELEGRAM_CLIENT_ID`
   - `TELEGRAM_CLIENT_SECRET`
   - `TELEGRAM_BOT_TOKEN`
   - `TELEGRAM_BOT_USERNAME`
6. Do not send the bot token to anyone. Telegram login must validate the signed response or OIDC ID token on the server, enforce expiry and replay protection, and must never trust browser-supplied profile fields.

Official setup: https://core.telegram.org/bots/telegram-login

## Sign in with Apple (not zero-cost)

Apple web sign-in requires a Services ID associated with an enabled primary App ID, a verified website domain and a private key. Apple Developer Program membership is USD 99/year (local pricing may vary). A free Apple developer account does not include the full membership capabilities required for this setup.

Do not purchase this solely to make the first release work. We can launch with Google, Yandex and Telegram first, then add Apple if the project budget permits.

If/when approved:
1. Enroll at https://developer.apple.com/programs/ .
2. Open https://developer.apple.com/account/resources/identifiers/list and register a Services ID.
3. Enable Sign in with Apple and associate the Services ID with a primary App ID that has the capability enabled.
4. Register and verify the canonical domain and exact Apple callback URL.
5. Create a Sign in with Apple private key and download the `.p8` file. Save it securely; Apple only allows the key file to be downloaded once.
6. Record Services ID, Team ID, Key ID and the full private key in Cloudflare Worker Secrets:
   - `APPLE_CLIENT_ID`
   - `APPLE_TEAM_ID`
   - `APPLE_KEY_ID`
   - `APPLE_PRIVATE_KEY`

Official guides:
- https://developer.apple.com/help/account/identifiers/register-a-services-id
- https://developer.apple.com/help/account/capabilities/configure-sign-in-with-apple-for-the-web
- https://developer.apple.com/help/account/capabilities/create-a-sign-in-with-apple-private-key/

## Persistent database (Neon Free)

The PostgreSQL runtime is not connected yet. Create the free database project now; do not send its connection strings in ChatGPT.

1. Open [Neon Console](https://console.neon.tech/).
2. Sign up with GitHub or Google and create a project named DARK ATLAS.
3. Select the Free plan and a region close to the Cloudflare application region/users (choose the nearest available region; do not upgrade).
4. Keep the default database name/user, then open the Connect panel.
5. We will need two connection strings later:
   - pooled connection string for the web runtime;
   - direct connection string for migration automation.
6. Store both privately. Do not paste either string into chat, GitHub issues, source code or screenshots.

Neon Free currently provides a limited allowance (compute, storage and network transfer). If the quota is exhausted, the database can suspend or block writes; the app will be designed to stop safely rather than upgrade automatically.

## Cloudflare application hosting

The current Vercel project is for preview only. Public production hosting is planned for Cloudflare Workers Free because Vercel Hobby is restricted to personal/non-commercial use.

1. Open [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. Go to Workers & Pages and authorize the GitHub repository when we are ready to create the Worker.
3. A free `workers.dev` hostname is sufficient for the initial launch; no paid domain is required for that stage.
4. Do not enable a paid plan or paid add-on. We will use the Free plan and configure hard usage limits before public launch.

R2 is intentionally not required for the first MVP. Initial private evidence files will be encrypted and stored in PostgreSQL under a strict global quota; object storage can be added later only if the owner approves its billing model.

## Where to add credentials

Production target: Cloudflare Workers. Open Cloudflare Dashboard → Workers & Pages → DARK ATLAS Worker → Settings → Variables and Secrets:
https://dash.cloudflare.com/

Add credentials as Worker Secrets, not plaintext variables. Never put secrets in `NEXT_PUBLIC_*` variables. The current Vercel project remains an engineering preview; do not rely on its environment variables for the future production Worker.

Other required server configuration:
- `APP_URL` — canonical public HTTPS origin.
- `AUTH_SECRET` — high-entropy server-only session secret.
- `DATABASE_URL` — Neon pooled runtime connection string after the database adapter is implemented.
- `DATABASE_MIGRATION_URL` — separate direct migration connection string, used only by migration automation.
- `ADMIN_BOOTSTRAP_TOKEN` — one-time first-admin bootstrap secret; remove/rotate after bootstrap.
- `CASE_ENCRYPTION_KEY` — only after the encrypted evidence storage implementation is deployed and tested.

## What the owner should send back

Do not send passwords, bot tokens, client secrets, private keys or screenshots containing them in ChatGPT.

For Google, Yandex and Telegram, the owner only needs to report:
- provider app/bot created;
- Client ID copied into Cloudflare Worker Secrets;
- Client Secret/token copied into Cloudflare Worker Secrets;
- canonical domain and callback URLs saved.

For Apple, simply say whether the paid membership already exists. If not, leave Apple sign-in postponed.

## Free-first launch order

1. Password registration with persistent database and email verification/recovery.
2. Telegram login.
3. Google login.
4. Yandex ID login.
5. Apple login only after the paid Apple membership decision.

Provider availability depends on each provider's current review, verification and regional requirements. A created client ID alone does not make sign-in production-ready.
