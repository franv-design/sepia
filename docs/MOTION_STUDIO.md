# Living Patterns · Motion Studio

Internal creative exploration at `/lab/sepia/motion` (noindex). Linked from Visual Lab; no changes to the public landing or static SVG generation.

The three editorial artwork keyframes use seed 445105922, 1440 × 810, density 1700, base radius 6, activation 70, irregularity 19, deformation 81, contrast 100 and intensity 100. The original SVG labels establish clustering / scale / breaks: Uniform 12 / 95 / 0; Mottle 83 / 235 / 7; Disruptive 69 / 395 / 54. Random pigmentation uses equal weights Sea/500 and Sea/700; the video places this transparent artwork on Neutral/50.

The static engine generates 25 samples per transition. The Canvas renderer interpolates the eight control points and opacity by stable cell index between adjacent samples. Disappearing shapes fade instead of popping; changing the underlying region threshold is avoided. This is editorial animation, not a biological simulation. Exact original engine geometry is preserved at default keyframes; small differences from SVG rounding/rasterization are expected. Square and vertical output crop the same composition.

Default 18 s loop: 2 s hold plus 4 s transition for each pattern, smooth easing. Preview begins paused, with scrubbing and reduced-motion handling. Keyframes, timing and output composition are editable. Video export is one cycle in real time, target 30 fps, using supported MediaRecorder MP4 or WebM, at 12 Mbps; keep the browser tab visible. Actual frame cadence and codec depend on the browser and hardware.

Verification: standalone engine comparison reproduced counts (1950/1562/1650), cell indices, control points, and seamless equality between adjacent keyframe endpoints. Timeline wrap and easing checked. Browser integration, lint, typecheck, build and recording compatibility require local confirmation; added Playwright regression for transport, format, keyframes and reduced motion. No claim of visual or accessibility validation.

## Living Patterns · public hero integration

Home keeps the original Disruptive SVG as its initial still. The 18 s cycle (2 s holds and 4 s transitions) starts automatically when the hero enters the viewport and motion is permitted. The single labelled Pause/Resume animation button freezes playback independently of focus. Resuming continues from the stored phase. The named pattern selectors remain in Motion Studio only: the hero is editorial artwork, not a pattern editor.

The original Disruptive SVG is the static fallback, including reduced motion and forced colors. A preference change stops motion; removing the restriction requires explicit resumption. Offscreen artwork and hidden tabs suspend rendering without resetting the user's play/pause choice. The renderer is loaded only when playback is permitted and the hero is visible. Transparent Canvas retains the cover crop and underlying Light/Dark surface. Video export retains its opaque Neutral/50 default. No new tokens or video assets in the public route.

The pause mechanism addresses WCAG 2.2.2 for automatically moving content lasting more than five seconds; it does not establish full WCAG conformance. See https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.

Earlier Node/native Canvas checks preserved transparent/painted pixels for all three keyframes, adjacent endpoint equality and the opaque video default. Updated browser regressions cover autoplay, persistent keyboard pause, resumption, reduced motion and forced colors. Build, visual review, browser regression and production performance profiling remain pending.
