---
name: relight-card-studio-workflow
description: >-
  End-to-end production workflow for turning 1 or 2 user-supplied trading card images
  (front artwork + optional custom card back) into a calibrated 3D holographic relight card
  using banana-relight-card, with high-res albedo grafting, anti-tear depth refinement,
  a custom interactive relight studio, a self-contained offline single-file HTML export,
  and live browser verification (Windows, macOS, and Linux). Use whenever the user uploads
  card artwork or asks to build a custom 3D holographic card, double-sided trading card,
  or offline relight card.
---

# Custom 3D Relight Card End-to-End Workflow (Cross-Platform)

This workflow extends the sibling `banana-relight-card` skill (`../banana-relight-card` relative to this skill directory) into a one-shot, repeatable production pipeline that converts user-supplied card artwork (front + optional custom back) into:
1. Calibrated `2×2` G-Buffer assets (`PNG` + `WebP`) with lossless original high-res albedo grafted onto Q1;
2. A dedicated interactive 3D Relight Studio (`index.html`) supporting custom card backs (`back-src`);
3. A double-click offline standalone single-file HTML (`*-standalone.html`);
4. Live browser verification covering 3D POM parallax, Clay sculpt lighting, and 180° card-back flip.

## Cross-Platform Environment Notes
- **Prerequisites**: Node.js 20+ and the sibling `banana-relight-card` skill installed alongside this skill (e.g. under `~/.agents/skills/` or `<workspace>/.agents/skills/`).
- **Installing `sharp` once per machine**: Check `<banana-relight-card>/node_modules/sharp`. If missing, run `npm.cmd install` (Windows PowerShell, avoids blocked `npm.ps1`) or `npm install` (macOS/Linux) inside `<banana-relight-card>`.
- **Static Server**: Always serve locally with Node via [serve-dir.mjs](./scripts/serve-dir.mjs) instead of `python`/`python3` (avoids empty Windows Store Python aliases and works identically across OSes).
- **Avoid Complex Inline Shell JS**: Use the `.mjs` helper scripts in `./scripts/` instead of complex `node -e "..."` strings to avoid shell quoting pitfalls.

---

## Step-by-Step Procedure

### Step 1 — Inspect Uploaded Assets & Prepare Project Folder
1. Create a dedicated folder inside the active workspace (e.g. `<workspace>/<card-slug>/source/` and `<workspace>/<card-slug>/assets/`).
2. Copy the uploaded front artwork to `source/front_original.<ext>` and (if provided) the custom card back to `source/card_back.<ext>` + `assets/card_back.<ext>`.
3. Measure exact pixel dimensions (`width x height`) of the front image so `--size <width>` and `--aspect "<width> / <height>"` match 1:1.

### Step 2 — Generate Pixel-Aligned 2×2 G-Buffer Sheet via `image-generator`
Invoke the `image-generator` subagent using the front artwork as reference and follow Mode B from `../banana-relight-card/references/banana3-gbuffer-prompts.md`:
- Enforce **strict `2:3` portrait** (or matching card aspect), **exact 2×2 equal quadrants**, **zero outer borders / margins / dividing lines / labels / watermarks**, and **pixel-perfect alignment**.
- Customize Q2 (Metric Depth), Q3 (OpenGL Tangent-Space Normal), and Q4 (Pure B&W Foreground/Frame Mask) explicitly for the card's layers (e.g., metallic outer frame & nameplate closest, protruding armor/weapons next, face & flowing hair mid-front, mid-ground props, distant sky/planet darkest).
- Visually inspect the generated 2×2 image with `read_file` before proceeding, then copy it to `source/raw_sheet_2x2.jpg`.

### Step 3 — Calibrate, Graft High-Res Albedo & Verify Alignment
Run `process-gbuffer.mjs` from `<banana-relight-card>/scripts/process-gbuffer.mjs`:

```bash
node "<banana-relight-card>/scripts/process-gbuffer.mjs" \
  "<project>/source/raw_sheet_2x2.jpg" "<project>/assets" \
  --hi-res-albedo "<project>/source/front_original.jpg" \
  --size <frontWidth> --dilate 2 --smooth 4 --bevel 4 --mask-boost 0.06 --depth-gamma 1.45 --webp
```

**Parameter tuning & validation checklist**:
1. Check `gbuffer_meta.json`:
   - `normalCalibration.corrX > 0` and `corrY > 0` (no inverted lighting).
   - `depthStats.clippedNearPct`: aim for `< 10%`. If near white clips (`> 12%`), increase `--depth-gamma` (`1.35–1.65`) and/or lower `--mask-boost` (`0.04–0.08`) to restore subtle relief on bright armor/faces.
   - Use `--dilate 2` for fine hair/delicate silhouettes; increase to `3–4` for bold protruding weapons.
2. Visually inspect `<project>/assets/_verify_alignment.png` and `depth_smooth.png` via `read_file`: verify contours hug the subject cleanly without double-edge ghosting.

### Step 4 — Build Dedicated Studio & Standalone Offline HTML
Run [build-card-project.mjs](./scripts/build-card-project.mjs) (automatically locates sibling `../banana-relight-card` or accepts `--banana-root <dir>`):

```bash
node "<relight-card-studio-workflow>/scripts/build-card-project.mjs" \
  --project "<project>" \
  --gbuffer "<project>/assets/gbuffer_2x2.png" \
  --gbuffer-webp "<project>/assets/gbuffer_2x2.webp" \
  --back "<project>/assets/card_back.jpg" \
  --title "<CARD TITLE>" \
  --subtitle "<CARD SUBTITLE>" \
  --aspect "<frontWidth> / <frontHeight>" \
  --foil-mode prism --render-style dramatic \
  --light-color "#eaf4ff" --rim-color "#3ce8ff" \
  --standalone-name "<card-slug>-3d-standalone.html"
```

*(Omit `--back` if the user only provided a front image; the script falls back to `--back-style gemini`.)*

### Step 5 — Serve Locally & Verify in Browser
1. Start a background daemon static server using [serve-dir.mjs](./scripts/serve-dir.mjs):
   ```bash
   node "<relight-card-studio-workflow>/scripts/serve-dir.mjs" "<project>" 5180
   ```
   *(Pick another port if `5180` is already serving a previous card.)*
2. Delegate live verification to the `browser` subagent (`Model: "flash"`):
   - Open `http://127.0.0.1:<port>/` and confirm `0` network/console errors.
   - Hover off-center to verify 3D POM parallax, specular highlights, and zero edge tearing.
   - Toggle `白模打光` (Clay mode) to verify outward-facing sculptural relief and shadow direction.
   - Flip 180° (`翻转卡背`) to verify the custom card back renders cleanly, then flip back to the front 3D view and leave the tab open for the user.
3. Inspect the final host-verified screenshot (`BROWSER_HOST_FACTS`) with `read_file` before presenting the result and clickable links to all generated files.
