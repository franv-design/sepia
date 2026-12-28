# Sepia · Demo captures

Optional launch and portfolio assets (D01–D02). No new visual content is embedded in the chat itself.

The capture script uses the actual running product, the same initial conversation, a local unsent draft and the same viewport (1440 × 1000 CSS px, device scale factor 2). It changes only one preference at a time; all captures use reduced motion, Spanish and a fresh session. The response is a local simulation, not evidence of participant testing or accessibility conformance.

## Generate

From the repository root, with the current branch installed and a local production build running at port 3000:

```sh
pnpm build
pnpm start
```

In a second terminal:

```sh
node scripts/capture-sepia-demo.mjs
```

The script uses the existing Playwright dependency. If needed, use `pnpm exec playwright install chromium`, or specify an installed Chrome/Edge with the repository's existing `BUTTON_BROWSER_CHANNEL` environment variable. Use `BUTTON_BASE_URL` to point to a different local port.

## Outputs

- `demo-standard-light.png` — baseline / D01.
- `demo-high-contrast-light.png` — same scene, High Contrast.
- `demo-structured-clarity-light.png` — same scene, explicit presentation.
- `demo-standard-dark.png` — same scene, Dark scheme.

Generated at 2880 × 2000 device pixels. Review the four captures together before publishing or committing: check visibility of the response actions, absence of developer overlays, matching crop and conversation, and accuracy of the selected preferences. Existing historical captures used in Research are not replaced.
