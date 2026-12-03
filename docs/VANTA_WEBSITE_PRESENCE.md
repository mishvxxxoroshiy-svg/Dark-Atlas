# VANTA website presence — canonical integration checkpoint

Date: 2026-12-04
Canonical website: `mishvxxxoroshiy-svg/Dark-Atlas`
Source UI branch: `mishvxxxoroshiy-svg/Dark-atlas-v2.0:dev`

## Integrated in this branch
- Persistent VANTA presence mounted from the DARK ATLAS root layout.
- Expandable identity panel and localized `/vanta` route.
- Mobile positioning, keyboard-operable controls, accessible labels and reduced-motion behavior.
- VANTA motion styling layered on the current DARK ATLAS design system.
- Explicit notice that live conversation is not connected.

## Canonical portrait
The site expects `public/vanta/portrait.webp`. The binary is absent from the website repositories. The UI therefore uses an identity-pending placeholder, not a broken image or invented replacement. Add only the exact approved portrait/animation.

## Not connected
Live VANTA web API, web-to-Telegram linking, signed server-to-server assertion, replay protection, shared web/Telegram owner identity, production persistence/encryption/deletion lifecycle.

See `docs/vanta-service/WEB_SERVICE_API_CONTRACT.md`. The VANTA backend remains in VANTA-BOT.

## Verification
Latest source-repository CI runs passed at inspection time. This integration branch still requires its own CI run and browser/mobile review after deployment.
