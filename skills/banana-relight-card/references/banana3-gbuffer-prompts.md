# Gemini Nano Banana 3 — Pixel-Aligned 2×2 G-Buffer Prompt Playbook

This reference encapsulates the prompt structure required to make **Gemini Nano Banana 3** (`gemini-nano-banana-3`) emit four pixel-aligned G-Buffer passes in a single `2:3` portrait generation — replacing complex local ComfyUI ControlNet / Marigold / Depth-Anything / Normal-BAE pipelines with one prompt.

---

## Mandatory Layout & Alignment Rules (Never Omit)

Always keep these three guardrails in every prompt:
1. **Exact 2×2 Math**: `Exact 2x2 grid splitting the full image into 4 mathematically equal quadrants (each exactly 50% width x 50% height).`
2. **Zero Borders / Labels**: `EDGE-TO-EDGE seamless quadrants: ZERO white margins, ZERO outer borders, ZERO dividing lines or black gutters between quadrants, ZERO text, ZERO labels, ZERO watermarks.`
3. **Pixel-Lock Clause**: `PIXEL-PERFECT ALIGNMENT: All four quadrants must share the exact same camera viewpoint, framing, proportions, pose, and silhouette down to every pixel.`

### Quadrant Contract (Expected by `process-gbuffer.mjs` & `<relight-card>`)

| Quadrant | Position | Content | Encoding Contract |
| :--- | :--- | :--- | :--- |
| **Q1** | Top-Left | RGB Albedo / Original Art | Full-color illustration, balanced even illumination (avoid crushed black shadows so dynamic relighting has tonal headroom) |
| **Q2** | Top-Right | Metric Depth Map | Strictly pure grayscale (`R=G=B`), near camera = `#FFFFFF`, far background = `#080808`, continuous smooth volumetric depth |
| **Q3** | Bottom-Left | 3D Normal Map | OpenGL tangent-space RGB (`#8080FF` flat surface, pink-red = `+X` right, cyan-green = `+Y` up). Zero baked shadows or albedo bleed |
| **Q4** | Bottom-Right | Subject & Foil Mask | Pure black & white (`#FFFFFF` foreground subject/props/armor, `#000000` background sky). Clean anti-aliased silhouette |

---

## Mode A — Text → 2×2 G-Buffer (One-Shot New Card)

Use `2:3` portrait aspect ratio. Replace `[SUBJECT_DESCRIPTION]` with your card concept.

```text
Generate a single high-resolution 2x2 technical G-Buffer contact sheet (aspect ratio 2:3 portrait).

CRITICAL LAYOUT & ALIGNMENT RULES:
- Exact 2x2 grid splitting the full image into 4 mathematically equal quadrants (each exactly 50% width x 50% height).
- EDGE-TO-EDGE seamless quadrants: ZERO white margins, ZERO outer borders, ZERO dividing lines or black gutters between quadrants, ZERO text, ZERO labels, ZERO numbers, ZERO watermarks anywhere in the image.
- PIXEL-PERFECT ALIGNMENT: All four quadrants must depict the EXACT SAME character, exact same camera angle, exact same framing, exact same proportions, exact same silhouette, and exact same pose down to every pixel.

SUBJECT (shown in all 4 quadrants):
[SUBJECT_DESCRIPTION]
Clean full-bleed collectible trading card illustration (no text, no UI numbers, no card frame borders).

EXACT 4 QUADRANTS:
- TOP-LEFT QUADRANT (RGB Albedo Color): Rich full-color ultra-detailed illustration with crisp sculpted armor/material surfaces and balanced studio illumination so dynamic relighting can be applied later.
- TOP-RIGHT QUADRANT (Metric Depth Map): Strictly PURE GRAYSCALE depth map matching Top-Left pixel-for-pixel. Closest protruding foreground elements = pure bright white (#FFFFFF); main character torso/head/armor = bright light gray (#D4D4D4 to #A0A0A0); midground elements = medium-dark gray (#505050); distant background sky = near black (#080808). Smooth continuous volumetric depth shading, zero color tint, zero grain.
- BOTTOM-LEFT QUADRANT (Tangent-Space 3D Normal Map): Classic OpenGL tangent-space RGB normal map matching Top-Left pixel-for-pixel. Flat background = standard periwinkle lavender-blue (#8080FF), right-facing bevels = pinkish-red, left-facing bevels = cyan-blue, upward-facing slopes = bright green-cyan, downward-facing slopes = magenta-purple. Sharp sculptural 3D relief capturing every carved armor plate, scale, horn, gem facet, and weapon edge. Pure normal-map RGB colors only, NO baked shadows or albedo colors.
- BOTTOM-RIGHT QUADRANT (Subject & Foil Matte Mask): Strictly PURE BLACK-AND-WHITE grayscale segmentation mask matching Top-Left pixel-for-pixel. Complete foreground character and protruding foreground props = crisp pure bright white (#FFFFFF); distant background = pure jet black (#000000). Clean sharp silhouette boundary.
```

---

## Mode B — Single Flat Card Image → 2×2 G-Buffer Extraction

Attach/upload an existing flat `2:3` character card illustration as reference input and run:

```text
Using the attached reference card artwork, generate a single high-resolution 2x2 technical G-Buffer extraction sheet (aspect ratio 2:3 portrait).

CRITICAL LAYOUT & ALIGNMENT RULES:
- Exact 2x2 grid splitting the full image into 4 mathematically equal quadrants (each exactly 50% width x 50% height).
- EDGE-TO-EDGE seamless quadrants: ZERO white margins, ZERO outer borders, ZERO dividing lines or black gutters between quadrants, ZERO text, ZERO labels, ZERO watermarks.
- PIXEL-PERFECT ALIGNMENT: All four quadrants must match the exact composition, camera angle, pose, wings/limbs, props, and proportions of the reference artwork down to every pixel.

EXACT 4 QUADRANTS:
- TOP-LEFT QUADRANT (RGB Original Art): Faithful pixel-exact copy of the reference artwork.
- TOP-RIGHT QUADRANT (Metric Depth Map): Strictly PURE GRAYSCALE depth map aligned pixel-for-pixel with Top-Left. Closest foreground props/hands/weapons = pure bright white (#FFFFFF); main subject head/chest/body = bright light gray (#D8D8D8 to #989898); midground environment = medium-dark gray (#505050); far sky/background = near black (#080808). Smooth volumetric shading, no color tint.
- BOTTOM-LEFT QUADRANT (Tangent-Space 3D Normal Map): Classic OpenGL tangent-space RGB normal map aligned pixel-for-pixel with Top-Left. Standard lavender-blue (#8080FF) neutral background, crisp cyan/green/pink/violet directional normal colors sculpting every scale, armor ridge, gem facet, fabric fold, and carved surface. Pure tangent-space normals only, no baked lighting or albedo color.
- BOTTOM-RIGHT QUADRANT (Subject & Foreground Mask): Strictly PURE BLACK-AND-WHITE segmentation mask aligned pixel-for-pixel with Top-Left. Foreground character and close foreground props = crisp pure bright white (#FFFFFF); distant background = pure jet black (#000000). Clean sharp silhouette.
```

> **Pro Tip for Mode B**: When running `scripts/process-gbuffer.mjs`, pass `--hi-res-albedo ./your-original-card.png`. The script will upscale Q2/Q3/Q4 cleanly with Lanczos3, align them onto your original crisp artwork via Edge-NCC, and fuse fine micro-relief into the normal map — giving you 2× sharper card detail than the raw 2×2 quadrant!

---

## High-Impact Subject Recipes (Designed for Maximum 3D POM + Specular Pop)

What makes a relight card go viral in a 5-second mouse-wiggle video?
- **Foreshortened foreground anchor**: A sword blade, armored gauntlet, dragon claw, or floating monolith thrusting toward the lens (`depth = 0.95+`) creates unmistakable parallax separation against a deep dark backdrop (`depth = 0.05`).
- **Beveled metallic relief**: Carved gold filigree, layered titanium armor plates, faceted gemstones, or metallic dragon scales catch razor-sharp GGX Cook-Torrance specular streaks as the spotlight sweeps across the normal map.
- **Dark atmospheric background**: Makes the Pokémon-style iridescent prism rainbow & cosmos starlight pop dramatically behind the hero silhouette.

### Ready-to-Paste `[SUBJECT_DESCRIPTION]` Plug-Ins

1. **Astral Valkyrie (Armored Fantasy Knight)**
   > An armored celestial warrior maiden wearing heavily sculpted dark obsidian-titanium and engraved gold filigree plate armor, winged helmet crown, glowing cyan-prism crystal core on her breastplate, translucent energy wings behind her, with her armored gauntlet and an ornate crystalline greatsword angled forward in bold foreshortened perspective toward the camera, framed against a deep midnight-indigo cathedral eclipse sky.

2. **Gilded Oni Cyber-Samurai (Sci-Fi Shogun)**
   > A heavily armored futuristic shogun warrior wearing layered matte-black carbon lacquer armor with intricately embossed crimson and brushed-gold trim, sculpted horned golden Oni faceplate mask, glowing amber visor eyes, holding a razor-sharp katana diagonally across the foreground close to the lens, surrounded by glowing maple embers in front of a dark crimson moon and torii gate silhouette.

3. **Eclipse Crystal Dragon (Collector TCG Boss)**
   > A coiled celestial dragon clad in dark metallic bronze-and-gold armor scales with faceted glowing cyan crystals along its horns, chest core, and tail, fiery golden-blue wings spreading edge-to-edge, flanked by two carved floating obsidian rune monoliths close to the foreground lens, set against a cosmic solar eclipse nebula.
