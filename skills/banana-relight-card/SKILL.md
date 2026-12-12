---
name: banana-relight-card
description: >-
  Converts a single character card prompt or flat 2D card image into a naked-eye 3D
  parallax, physically relit, holographic foil collectible card using a Gemini Nano Banana 3
  pixel-aligned 2x2 G-Buffer sheet (RGB Albedo + Metric Depth + 3D Normal + Subject Mask),
  edge-anti-tear height smoothing, and a zero-dependency WebGL <relight-card> Web Component.
  Use when building 3D trading cards, relightable holographic showcases, POM parallax cards,
  or generating G-Buffer maps in one shot without ComfyUI.
---

# banana-relight-card — Single-Image G-Buffer to Naked-Eye 3D Relight Card

Turn a flat 2D character card into a physically relit, metallic-specular, holographic 3D slab (with full 360° flip & collector card back) using one Gemini Nano Banana 3 2×2 generation and zero runtime engine dependencies.

## Package Layout

```text
banana-relight-card/
├── SKILL.md                               # This runbook
├── references/
│   ├── banana3-gbuffer-prompts.md         # Pixel-aligned 2x2 G-Buffer prompts (Text & Image modes)
│   └── shader-params.md                   # ~200-line zero-dep WebGL shader parameter & preset table
├── scripts/
│   └── process-gbuffer.mjs                # Auto-slice, Edge-NCC align, anti-tear smooth & calibrate
├── src/
│   └── relight-card.js                    # Zero-dependency single-file <relight-card> Web Component
└── demo/
    ├── index.html                         # Physical Relight Studio + 2D->3D viral reveal + exporter
    ├── studio.css
    └── studio.js
```

## End-to-End Workflow

### Step 1 — Generate a Pixel-Aligned 2×2 G-Buffer Sheet with Gemini Nano Banana 3

Read [banana3-gbuffer-prompts.md](./references/banana3-gbuffer-prompts.md) and pick either:
- **Mode A (Text → 2×2)**: Generate a brand-new armored/fantasy card and its G-Buffer maps in one shot.
- **Mode B (Image → 2×2)**: Pass an existing flat card illustration as reference so Gemini Nano Banana 3 outputs pixel-aligned `RGB` (Top-Left), `Metric Depth` (Top-Right), `OpenGL 3D Normal` (Bottom-Left), and `Subject Mask` (Bottom-Right).

Key requirements for the raw 2×2 image:
- Aspect ratio `2:3` portrait (each quadrant naturally stays `2:3` trading-card proportion).
- Zero borders, zero white margins, zero center dividing lines, zero text labels.

### Step 2 — Slice, Align & Run Edge-Anti-Tear Height Smoothing

Run [process-gbuffer.mjs](./scripts/process-gbuffer.mjs) on the raw 2×2 image:

```bash
# Mode A (from-scratch 2x2 sheet)
node scripts/process-gbuffer.mjs ./raw_sheet_2x2.jpg ./assets/my-card

# Mode B (upgrading an existing hi-res flat card artwork, with optional depth gamma & WebP)
node scripts/process-gbuffer.mjs ./raw_sheet_2x2.jpg ./assets/my-card \
  --hi-res-albedo ./original_card.png --size 680 --depth-gamma 1.25 --webp
```

What the script automates:
1. **Border & Gutter Detection**: Removes accidental 1–8px AI divider lines or outer margins.
2. **Edge-NCC Alignment**: Measures Sobel edge normalized cross-correlation and corrects subtle `(dx, dy)` quadrant offsets between Q2/Q3/Q4 and Q1.
3. **Edge-Anti-Tear Height Smoothing**: Applies foreground silhouette cushion dilation, edge-aware bilateral filtering, adaptive cliff beveling, and optional `--depth-gamma` decompression so Parallax Occlusion Mapping never stretches rubber-band artifacts along sharp silhouettes.
4. **Normal Map Polarity & Calibration**: Correlates `(nx, ny)` against depth slopes `(-∂D/∂x, +∂D/∂y)` to auto-correct DirectX vs OpenGL Y-polarity, clamps `nz >= 0.22`, and optionally fuses subtle micro-relief from albedo luminance.
5. **Outputs**: Individual maps (`albedo.png`, `depth_raw.png`, `depth_smooth.png`, `normal.png`, `mask.png`), calibrated `gbuffer_2x2.png` (plus optional `gbuffer_2x2.webp`), `_verify_alignment.png`, and `gbuffer_meta.json` (with `depthStats`).

**Validation check**:
- Inspect `gbuffer_meta.json`: verify `corrX > 0` and `corrY > 0` (or confirmed auto-flip).
- Visually inspect `_verify_alignment.png`: depth/mask contours must hug the character silhouette cleanly without double-edge ghosting.

### Step 3 — Mount or Export `<relight-card>` (Zero Dependencies)

Include [relight-card.js](./src/relight-card.js) directly in any page (no Three.js, no bundler required):

```html
<script type="module" src="./src/relight-card.js"></script>

<relight-card
  src="./assets/my-card/gbuffer_2x2.png"
  depth="0.072"
  normal-scale="1.28"
  light-intensity="1.08"
  light-color="#fff5e0"
  rim-color="#5cd6ff"
  metallic="0.80"
  shadow="0.58"
  foil="0.72"
  foil-mode="prism"
  back-style="gemini"
  tilt-max="28"
  gyro
  style="width: 380px;"
></relight-card>
```

> **Quick-Drop Browser Mode**: If you load an unprocessed raw Gemini Nano Banana 3 2×2 sheet directly in the browser without running the Node CLI, add the `auto-smooth` attribute (`<relight-card src="./raw_2x2.png" auto-smooth>`) to run fast client-side Canvas2D border trimming, percentile normalization, anti-tear depth beveling, and normal renormalization before WebGL upload.
> **Portrait / Bright Art Mode**: Use `render-style="fineart"` for bright/high-key portraits so smooth skin stays glare-free without glowing border rims, keeping specular strictly on sculpted 3D ridges.
> **360° Flip & Collector Card Backs**: Drag horizontally to orbit 360° around the metallic-edged slab (double-click to reset), choose among 4 built-in holographic collector card backs via `back-style="gemini | astrolabe | cyber | sakura"` (or call `card.setBackStyle(...)` / `card.cycleBackStyle()`), call `card.flip()` / `card.showBack()`, listen to `facechange` events, call `card.captureSnapshot()`, set `spin-mode="turntable"`, or pass `back-src="./custom-back.png"` for custom back art.

> **Tactile SAR Micro-Etch & Inspection Tools**: Enable Moiré-free Japanese SAR silk relief foil via `foil-mode="etch" etch="0.38"` (keep `etch="0"` on clean prism/gold/cosmos cards), toggle a 2.38× Optical Jeweler's Loupe via `loupe` / `card.toggleLoupe()` / holding `Alt`, and compare flat 2D vs relit 3D live via `debug-mode="compare"`.

Consult [shader-params.md](./references/shader-params.md) for the complete uniform/attribute parameter reference and collector-finish presets (`prism`, `etch`, `cosmos`, `gold`, `pbr`).

### Step 4 — Launch the Physical Relight Studio & Verify Visual Quality

Serve the directory with any static server (e.g., `npx serve .` or `python3 -m http.server 8080`) and open `demo/index.html`:
1. Check **Clay Sculpt Mode (`白模打光`)** first: moving the spotlight must carve clean 3D specular ridges and cast relief shadows in the right direction (no inverted lighting).
2. Tilt aggressively toward all 4 corners in **3D 闪卡** mode: confirm zero rubber-band edge tearing around foreground props and zero quadrant seam bleeding at card borders.
3. Trigger **✦ 2D→3D 觉醒演示** (`card.playAwakenReveal()`): verify the smooth 1.5s flat-2D hold → glowing scanline wake-up → dramatic tilted holographic reveal.
4. Use **一键导出 `<relight-card>`** to copy the tuned snippet or download a self-contained single-file offline `.html`.
