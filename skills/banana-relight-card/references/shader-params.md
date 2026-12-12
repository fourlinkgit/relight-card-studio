# WebGL Holographic Relighting Shader Parameter Table & Reference

Reference documentation for the ~200-line zero-dependency WebGL 1.0 fragment shader inside [src/relight-card.js](../src/relight-card.js).

---

## 1. Shader Uniforms & `<relight-card>` HTML Attributes

| HTML Attribute | GLSL Uniform | Type | Default | Recommended Range | Visual & Physical Role |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `src` | `uTex` | `sampler2D` | — | Calibrated 2×2 PNG/JPG/WebP | Single 2×2 G-Buffer atlas (`Q1` Albedo, `Q2` Depth, `Q3` Normal, `Q4` Mask), sampled with 2-texel quadrant clamping to eliminate cross-quadrant bleeding |
| `render-style` | `uRenderStyle` | `int` | `dramatic` (`0`) | `dramatic` / `fineart` | `dramatic`: High-contrast TCG metallic specular & rim; `fineart`: Glare-free portrait relief (no white frame rim, ridge-only specular, highlight guard) |
| `depth` | `uDepth` | `float` | `0.068` | `0.035 – 0.110` | Parallax Occlusion Mapping (POM) ray-march amplitude (`24` linear + `5` binary refinement steps, mid-depth pivot at `0.45`, auto perimeter taper `0.048`) |
| `normal-scale` | `uNormalScale` | `float` | `1.28` | `0.60 – 2.00` | Tangent-space normal `(nx, ny)` slope multiplier. Higher values carve sharper metallic bevels & dragon scale highlights |
| `light-intensity` | `uLightPower` | `float` | `1.08` | `0.60 – 2.00` | Dynamic key spotlight radiance affecting sculptural diffuse, bevel GGX specular, Fresnel rim, and clear-coat glint |
| `light-color` | `uLightColor` | `vec3` | `#fff5e0` | Any hex RGB | Key spotlight tint. Warm ivory (`#fff5e0`) flatters gold/bronze armor; cool silver (`#e6f2ff`) fits sci-fi/cyber cards |
| `rim-color` | `uRimColor` | `vec3` | `#5cd6ff` | Any hex RGB | Counter-positioned grazing Fresnel rim light color that traces 3D silhouette bevels on tilt |
| `ambient` | `uAmbient` | `float` | `0.42` | `0.20 – 0.65` | Base shadow-pocket fill floor. Lower values carve deeper shadow pockets; higher values soften contrast on pastel art |
| `metallic` | `uMetallic` | `float` | `0.80` | `0.00 – 1.40` | Drives bevel-gated, chroma-tinted GGX specular (`0.36 -> 0.12` roughness) on sculpted hero armor/crystals (zero background sky fog) |
| `shadow` | `uShadowStr` | `float` | `0.58` | `0.00 – 0.90` | 10-step clamped penumbra heightfield relief self-shadowing cast from foreground structures onto recessed planes along `L` |
| `foil` | `uFoil` | `float` | `0.72` | `0.00 – 1.40` | Angle-awakened holographic coating gain (crystal-clear at 0° rest, ignites on tilt with black-ink overprint & highlight protection) |
| `foil-mode` | `uFoilMode` | `int` | `prism` (`0`) | `prism` / `etch` / `cosmos` / `gold` / `pbr` | `0`: Spectral prism ribbons; `1`: Cosmos starlight + vintage WotC holo orbs; `2`: 24K brushed gold; `3`: Pure PBR; `4`: Japanese SAR textured contour foil |
| `etch` | `uEtch` | `float` | `0.00` | `0.00 – 1.20` | Optional Nyquist-safe SAR silk relief grain (`0` by default on clean prism/gold/cosmos cards; `0.35–0.50` for Japanese SAR textured foil, revealing fine grooves under the 2.4× Loupe) |
| `tilt-max` | *(CSS 3D)* | `float` | `28` | `10 – 45` (deg) | Maximum hover CSS `rotateX`/`rotateY` tilt angle; dragging orbits freely across full `360°` yaw & `±58°` pitch |
| `spin-mode` | *(JS orbit)* | `string` | `none` | `none` / `float` / `turntable` | `turntable` spins the slab continuously 360° showing front, metallic edge & holographic back; `float` gently sways |
| `back-style` | *(DOM back face)* | `string` | `gemini` | `gemini` / `astrolabe` / `cyber` / `sakura` | Switches built-in embossed holographic card back (`gemini` 4-point Gemini sparkle crest, `astrolabe` gilded compass, `cyber` prism matrix, `sakura` imperial gold Seigaiha) |
| `back-src` | *(DOM back face)* | `string` | Built-in SVG crest | Any image URL | Optional custom card back artwork (overrides `back-style`) |
| `reveal` | `uReveal` | `float` | `1.0` | `0.0 – 1.0` | Morphs seamlessly between flat dead 2D card (`0.0`) and awakened 3D relit holo card (`1.0`). Animated automatically by `playAwakenReveal()` |
| `debug-mode` | `uDebugMode` | `int` | `final` (`0`) | `final` / `compare` / `albedo` / `depth` / `normal` / `mask` / `quad` / `clay` | Built-in G-Buffer X-Ray, `clay` silver relight proof, and `compare` live `2D ∣ 3D` interactive split divider |
| `loupe` | `uLoupe` | `bool` | `false` | Attribute flag (or Hold `Alt`) | Opens a 2.38× Optical Jeweler's Loupe glass lens under the cursor to inspect real texels, POM parallax & SAR micro-etch ridges |
| `auto-smooth` | *(CPU pre-pass)* | `bool` | `false` | Attribute flag | Enables fast browser-side Canvas2D border trimming, percentile normalization, anti-tear depth beveling, and normal renormalization on raw 2×2 sheets |
| `auto-float` | *(JS spring)* | `bool` | `false` | Attribute flag | Enables gentle figure-8 hover motion when no pointer is active |
| `gyro` | *(DeviceOrientation)* | `bool` | `false` | Attribute flag | Enables mobile gyroscope tilt tracking (call `card.requestGyro()` on a user click for iOS 13+ permission) |
| `--relight-aspect` | *(CSS var)* | `ratio` | `2 / 3` | Any CSS ratio | Overrides card aspect ratio (`--relight-radius` overrides corner radius, default `20px`) |

### Imperative Methods & DOM Events
- **Events**: `load` (`{ width, height }`), `error` (`{ error }`), `viewreset`, and `facechange` (`{ side: 'front' | 'back', showingBack: boolean }`).
- **Methods**: `setParams(patch)`, `getState()`, `toggleLoupe(force)`, `loadSheet(src, { autoSmooth })`, `captureSnapshot(type, quality)`, `setOrbit(yawDeg, pitchDeg)`, `flip()`, `showBack()`, `showFront()`, `setBackStyle(style)`, `cycleBackStyle()`, `resetView()`, `playAwakenReveal()`, `stopAwakenReveal()`, `requestGyro()`.

---

## 2. Curated Collector Finish Presets (Glare-Free sRGB Balanced)

| Preset | `depth` | `normal-scale` | `light-intensity` | `metallic` | `shadow` | `foil` | `etch` | `foil-mode` | `light-color` / `rim-color` | Best For |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **Secret Rare Armored** | `0.074` | `1.32` | `1.10` | `0.84` | `0.62` | `0.74` | `0.00` | `prism` | `#fff5e0` / `#5cd6ff` | Metallic knights, dragons, carved armor |
| **Volcanic Gilded Foil** | `0.070` | `1.24` | `1.06` | `0.72` | `0.58` | `0.72` | `0.00` | `gold` | `#ffd2a6` / `#ff5533` | Fire dragons, gilded relics, dark gold cards |
| **Japanese SAR Textured** | `0.072` | `1.28` | `1.08` | `0.74` | `0.58` | `0.76` | `0.38` | `etch` | `#e6f2ff` / `#c06bff` | Full-art SAR cards, ghosts, nocturnal/cyber art |
| **Vintage Cosmos Orbs** | `0.068` | `1.18` | `1.02` | `0.56` | `0.50` | `0.80` | `0.00` | `cosmos` | `#fff5e0` / `#5cd6ff` | Pokémon-style bright creatures, starry skies |
| **Museum Physical PBR** | `0.064` | `1.38` | `1.15` | `0.90` | `0.66` | `0.00` | `0.00` | `pbr` | `#ffffff` / `#d8e6ff` | Pure physical relighting without rainbow foil |

---

## 3. Edge-Anti-Tear Height Smoothing Parameters (`scripts/process-gbuffer.mjs`)

| CLI Flag | Default | Purpose | When to Increase / Decrease |
| :--- | :---: | :--- | :--- |
| `--dilate` | `3` (px @ 420w) | Foreground silhouette max-cushion | Increase to `4–5` if thin weapons/horns shrink under extreme tilt; decrease to `1–2` for fine hair |
| `--smooth` | `5` | Joint bilateral spatial radius | Increase to `7–8` if Gemini Nano Banana 3 depth map has painterly grain; decrease to `3` for ultra-crisp hard-surface mecha |
| `--bevel` | `4` | Adaptive Gaussian ramp applied **only** on high-gradient depth cliffs | Increase to `6` if POM shows any rubber-band stretching at `depth > 0.09` |
| `--mask-boost` | `0.14` | Subtle figure-ground plane lift guided by Q4 mask | Increase to `0.20` if subject merges into background; set `0.0` for continuous landscape cards |
| `--detail` | `0.12` | Micro-relief normal fusion from albedo luminance | Increase to `0.20` for fine engraved filigree; set `0.0` if Q3 normal map already has razor-sharp detail |
| `--depth-gamma` | `1.0` | Monotonic depth decompression curve (`pow(d, gamma)`) | Increase to `1.25–1.80` when foreground depth plateaus near white (`clippedNearPct` high) to restore facial/weapon separation |
| `--webp` / `--webp-quality` | `false` / `92` | Also export `gbuffer_2x2.webp` alongside PNG | Enable for lighter web delivery (check `--webp-quality 90..95` for clean normal maps) |

---

## 4. Troubleshooting Quick Reference

- **Rubber-band stretching along hero outline**: Run `process-gbuffer.mjs` with `--bevel 6 --dilate 4` or lower `depth` from `0.09` to `0.068`.
- **Lighting highlights appear upside-down**: Check `gbuffer_meta.json` → `normalCalibration.corrY`. `process-gbuffer.mjs` automatically detects and flips DirectX-inverted green channels (`corrY < -0.5`).
- **Thin line visible at card edge**: Ensure the raw 2×2 image has no white/black outer margins; `process-gbuffer.mjs` trims borders up to `3%` automatically and the shader guards a `2px` inner texel inset per quadrant.
- **Mobile iOS gyroscope inactive**: Safari requires calling `await document.querySelector('relight-card').requestGyro()` inside a direct user click/tap event handler over HTTPS.
