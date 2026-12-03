# VANTA — visual presence and motion specification

Status: approved implementation direction; visual runtime is not yet implemented.

## Product intent

VANTA must read as the same realistic human woman in every DARK ATLAS surface and in Telegram. She is not an anime character, mascot, glossy virtual assistant, hologram, robot, or decorative talking head. Her presence should feel quiet, individual, and alive without competing with the research interface.

The canonical face and appearance are defined in [VANTA_CANONICAL_IDENTITY.md](./VANTA_CANONICAL_IDENTITY.md). The canonical portrait is a fixed identity reference, not permission to generate a replacement face.

## Two levels of presence

### 1. Persistent site presence

A restrained, non-obstructive visual presence available across the public site:

- A compact portrait/scene element in a consistent location, with a clear path to the dedicated VANTA space.
- Natural idle motion: breathing/posture micro-movement, occasional blinking, tiny gaze shifts, and subtle changes in facial expression.
- Motion must not loop with an obvious mechanical rhythm. Use several carefully authored idle variations and vary the pause between them.
- Pointer/focus proximity may produce a small eye-gaze response on desktop. On touch devices, use tap/focus states; do not simulate a cursor.
- Contextual reactions are sparse and event-driven (for example, a subtle acknowledgement after opening the VANTA entry point), never constant attention-seeking.
- No unsolicited speech, fake typing, random greetings, or invented emotional status labels.
- The portrait itself remains visually dominant; interface chrome is minimal and belongs to DARK ATLAS, not to VANTA's face.

### 2. Dedicated VANTA space

A separate route (proposed: `/vanta`) expands the same identity into a full interaction environment. It will eventually host the real VANTA service, authenticated account link, private conversation, consent controls, and account-owned history.

Do not build a mock chat that looks operational before the service API, identity mapping, persistence, and privacy gates are live. The research engine and its AI panel remain separate.

## Motion implementation direction

A still image with CSS transforms alone is not sufficient for convincing human presence. It can support a temporary visual prototype, but it must not be presented as real facial animation.

Preferred production asset pipeline:

1. Start from the approved canonical portrait. Do not regenerate the face from text.
2. Create a short, high-quality, realistic idle performance with restrained breathing, natural blinks, small eye movements, and minimal head movement. Preserve the face, hair colour, eye colour, age impression, skin texture, and proportions.
3. Review the result frame-by-frame for identity drift, uncanny mouth motion, warped hair, eye asymmetry, and temporal flicker.
4. Export efficient web formats (WebM/MP4, with a still poster fallback). If a transparent cut-out is needed, preserve realistic hair edges; do not add holographic outlines or synthetic glow around her.
5. Provide at least two distinct idle variants and a still/low-motion mode. Do not randomize facial identity or generate new faces at runtime.

A layered 2.5D rig may be used only if it produces more natural results than a clean video loop. Avoid exaggerated parallax, puppet-like head pivots, repeated blink cycles, and broad mouth movement when no speech is occurring.

## Interaction and runtime rules

- Motion is paused when the document is hidden and when the presence is outside the active viewport.
- Respect `prefers-reduced-motion`; use a static portrait and remove gaze/parallax reactions.
- Keep the experience lightweight on mobile: responsive media, poster-first loading, lazy loading when appropriate, no autoplay audio, and no full-screen overlay.
- Avoid tracking or storing pointer trajectories. Gaze response is a local presentation effect only.
- Provide accessible labels and keyboard/touch access to the dedicated VANTA space.
- The presence must never cover navigation, map controls, investigation content, or mobile reading areas.
- Never imply VANTA is listening, watching, or emotionally reacting to a user unless the underlying product event actually supports that claim.

## Asset and release gate

The canonical portrait reference is currently documented by SHA-256 in `VANTA_CANONICAL_IDENTITY.md`, but the portrait binary is not present in the DARK ATLAS repository tree. Do not ship a broken image path, substitute an approximate stock face, or generate a new face as a stand-in.

Before implementing the visible human portrait, restore the exact approved source asset and verify its hash. Then create and review motion assets from that source. The site-wide presence and dedicated route must be implemented as separate UI layers and must both call the same canonical asset set.

## Acceptance criteria

- Recognizably the approved same person at every viewport and in every motion state.
- At least two natural idle states with non-periodic pauses; no obvious short-loop repetition.
- No face morphing, beauty-filter look, anime styling, robot/hologram treatment, or exaggerated gestures.
- Reduced-motion users receive a polished still presentation.
- No autoplay sound and no obstructive floating chat bubble.
- Opening the presence preserves the current DARK ATLAS page context.
- The dedicated route is visibly distinct from the independent research AI interface.
- No fake live chat or account data before the VANTA service integration gates pass.
