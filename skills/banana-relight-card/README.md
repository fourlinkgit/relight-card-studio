# banana-relight-card

**Single-Image G-Buffer → Naked-Eye 3D Parallax, Physical Relighting & 360° Holographic Card Engine + Agent Skill**  
**单图 2×2 G-Buffer → 裸眼 3D 视差、物理金属打光与 360° 收藏级全息闪卡引擎 + Agent Skill**

[**🇨🇳 完整中文文档 (README.zh-CN.md)**](./README.zh-CN.md) · [中文速览](#中文介绍) · [🇺🇸 English](#english-documentation) · [✨ Live Preview Studio](https://potebo.com/skills/banana-relight-card/) · [🖥️ Fullscreen](https://potebo.com/play/banana-relight-card/) · [🤖 `SKILL.md`](./SKILL.md)

---

## 中文介绍

`banana-relight-card` 可以把**单张平面 2D 角色卡牌**（或**一句角色描述 Prompt**）变成具有真实深度视差、金属棱脊高光、浮雕自阴影与 360° 正反面翻转的**实体级全息收藏闪卡**——基于 **Gemini Nano Banana 3** 单张 `2×2` G-Buffer 同步直出与**零依赖单文件 WebGL 组件 `<relight-card>`**，无需搭建 ComfyUI 节点流，也无需引入 Three.js。

### 核心亮点
1. **单图一步生成 2×2 像素对齐 G-Buffer**（[Prompt 模板](./references/banana3-gbuffer-prompts.md)）：同一张 `2:3` 画布同步输出 **左上 RGB 原画 + 右上物理深度图 + 左下 OpenGL 3D 法线图 + 右下前景主体遮罩**，天然像素级对齐。
2. **边缘防撕裂高度平滑与自动极性校准**（[`scripts/process-gbuffer.mjs`](./scripts/process-gbuffer.mjs)）：自动裁白边/分割线、Sobel 边缘互相关对齐、前景轮廓膨胀 + 自适应陡崖倒角（彻底消除大倾角 POM 视差边缘拉伸撕裂），支持 `--hi-res-albedo` 嫁接高清原画、`--depth-gamma` 深度解压与 `--webp` 导出；同时也支持浏览器端 `auto-smooth` 免 Node 直拖渲染。
3. **无光污染护色物理打光 + 5 种收藏级闪卡工艺**（[`src/relight-card.js`](./src/relight-card.js)）：
   - **护色 sRGB 雕塑光影**：保留原画深邃暗部与高饱和色彩，高光柔和滚降不泛白、黑墨线条不发灰，支持 `dramatic`（暗黑鎏金 TCG）与 `fineart`（清透人像原画）双风格，以及宝石/火焰局部 UV 晶钻折射。
   - **5 款工艺**：`prism`（幻彩全息）、`etch`（日版 SAR 防摩尔纹丝绸浮雕闪）、`cosmos`（复古十字星芒 + 圆形全息光斑）、`gold`（24K 拉丝鎏金）、`pbr`（纯物理打光）。
   - **藏家检视与 360° 实体卡砖**：内置 **`2.4×` 微距放大镜**（按住 `Alt` 或点 `🔍 微距`）、**`2D ∣ 3D` 实时分屏对比**、**360° 自由翻转 + 4 款内置全息卡背**（`gemini / astrolabe / cyber / sakura`），以及 **2D→3D 扫描觉醒演示**。
   - **高帧率低内存架构**：3D 透视同步柔影 + 纯 GPU `translate3d` 合成（每帧 `0` CSS 重绘、`0` 同步回流），纹理上传后立即释放临时位图内存，卡片静止或切到后台自动 `0% CPU/GPU` 休眠。

### 10 秒快速使用

```html
<!-- 1. 直接引入零依赖单文件组件（无 Three.js、无需打包器） -->
<script type="module" src="./src/relight-card.js"></script>

<!-- 2. 挂载裸眼 3D 全息闪卡（原始 2x2 生图可加 auto-smooth 属性） -->
<relight-card
  src="./assets/draco/gbuffer_2x2.png"
  foil-mode="prism"
  back-style="gemini"
  depth="0.074"
  normal-scale="1.32"
  metallic="0.84"
  foil="0.74"
  gyro
  style="width: 360px;"
></relight-card>
```

本地启动交互式 **3D 物理打光台**（支持中 / EN / 日三语切换、拖入自定义 2×2 图、一键导出单文件离线 `.html`）：

```bash
python3 -m http.server 5179
# 打开 http://127.0.0.1:5179/demo/
```

👉 **查看完整中文教程、CLI 参数与属性速查表：[README.zh-CN.md](./README.zh-CN.md)**

---

## English Documentation

Turn a single flat 2D character card (or one text prompt) into a physically relit, metallic-specular, holographic 3D collector slab using **Gemini Nano Banana 3** (`gemini-nano-banana-3`) and a **zero-dependency WebGL `<relight-card>` Web Component** — no Three.js, no ComfyUI graph required.

- **Live Preview Studio**: https://potebo.com/skills/banana-relight-card/ (Fullscreen: https://potebo.com/play/banana-relight-card/)
- **Agent Skill Entrypoint**: [`SKILL.md`](./SKILL.md)

### Why This Exists

Traditionally, relighting a 2D trading card with true 3D depth required chaining local ComfyUI nodes (Depth Anything + Normal BAE + SAM segmentation + manual alpha cleanup) and shipping a heavy 3D engine.

`banana-relight-card` compresses the entire pipeline into three clean pieces:

1. **One-Shot Gemini Nano Banana 3 2×2 G-Buffer Prompts** ([`references/banana3-gbuffer-prompts.md`](./references/banana3-gbuffer-prompts.md))  
   Generates four pixel-aligned passes in a single `2:3` contact sheet:
   - **Top-Left (Q1)**: RGB Albedo
   - **Top-Right (Q2)**: Metric Depth Map (near = `#FFFFFF`, far = `#080808`)
   - **Bottom-Left (Q3)**: OpenGL Tangent-Space 3D Normal Map (`#8080FF` neutral)
   - **Bottom-Right (Q4)**: Subject & Foil Matte Mask
2. **Auto-Slicer, Edge-NCC Aligner & Edge-Anti-Tear Height Smoother** ([`scripts/process-gbuffer.mjs`](./scripts/process-gbuffer.mjs))  
   Trims accidental grid borders, aligns quadrants via Sobel Edge-NCC, applies foreground silhouette cushion dilation + bilateral filtering + adaptive steep-cliff beveling to eliminate POM rubber-band tearing, supports `--depth-gamma` depth decompression and `--webp` export, auto-calibrates DirectX/OpenGL normal Y-polarity against depth slopes, and supports `--hi-res-albedo` to graft full-resolution original card artwork cleanly onto the G-Buffer.
3. **Zero-Dependency Single-File WebGL `<relight-card>` Component** ([`src/relight-card.js`](./src/relight-card.js))  
   Pure WebGL 1.0 (zero external dependencies, zero per-frame CSS repaints):
   - **Parallax Occlusion Mapping (POM)**: 24-step raymarch + 5-step binary refinement (`1/768` depth precision) + mid-depth zero-plane pivot + border taper guard
   - **Glare-Free Physical Relighting & Dual Render Styles**: sRGB-preserving sculptural diffuse + soft highlight roll-off shoulder (1:1 deep velvet darks, zero chalky washout), bevel-gated chroma-tinted GGX specular, black-ink overprint protection, 10-step clamped penumbra relief self-shadowing, Spot-UV crystal dispersion, and `render-style="dramatic | fineart"`
   - **5 Collector Holographic Finishes & Moiré-Free SAR Relief**: `prism` (Rainbow Diffraction), `etch` (Japanese SAR Topographic Silk Foil, revealing micro-grooves under the 2.4× Loupe), `cosmos` (4-Point Starlight + Vintage WotC Holo Orbs), `gold` (24K Brushed Liquid Gold), and `pbr` (Pure Physical Studio)
   - **Collector Inspection Tools**: Built-in **2.38× Optical Jeweler's Loupe** (`loupe` attribute / `toggleLoupe()` / Hold `Alt`) and live **`2D ∣ 3D` Split-Screen Compare** (`debug-mode="compare"`)
   - **High-FPS Zero-Repaint & Lifecycle Resilience**: Perspective-locked static 3D soft shadow, pure GPU `translate3d` back-face sheen, immediate Canvas/Bitmap RAM release after texture upload, offscreen/tab-hidden pause, 0% CPU/GPU idle sleep, `webglcontextlost`/`restored` recovery, `captureSnapshot()`, and `facechange` events
   - **Full 360° Slab & 4 Collector Card Backs**: Drag-to-orbit `360°` yaw & `±58°` pitch, 3-layer metallic slab core, 4 switchable embossed holographic card backs (`back-style="gemini | astrolabe | cyber | sakura"`, plus `back-src` custom image support), mobile gyroscope (`gyro`), keyboard navigation, and scripted 2D→3D awakening wave (`playAwakenReveal()`).

---

### Quick Start — Embed `<relight-card>` in 10 Seconds

Drop [`src/relight-card.js`](./src/relight-card.js) into any HTML page (zero bundler, zero Three.js):

```html
<script type="module" src="./src/relight-card.js"></script>

<relight-card
  src="./assets/draco/gbuffer_2x2.png"
  depth="0.074"
  normal-scale="1.32"
  light-intensity="1.10"
  light-color="#fff5e0"
  rim-color="#5cd6ff"
  metallic="0.84"
  shadow="0.62"
  foil="0.74"
  foil-mode="prism"
  back-style="gemini"
  tilt-max="28"
  gyro
  style="width: 360px;"
></relight-card>
```

> **Raw 2×2 Sheet Quick-Drop**: Add the `auto-smooth` attribute (`<relight-card src="./raw_2x2.jpg" auto-smooth>`) to run fast browser-side Canvas2D anti-tear depth beveling without invoking Node.

---

### Run the Physical Relight Studio Locally

Serve the repository with any static HTTP server:

```bash
python3 -m http.server 5179
# Open http://127.0.0.1:5179/demo/
```

Studio features:
- **✦ 2D→3D Awakening Reveal**: Holds a dead flat 2D card for 1.5s, then sweeps a glowing scan wave into full POM 3D depth, metallic armor specular, and holographic prism foil.
- **Channel X-Ray, Live 2D∣3D Split & 2.4× Optical Loupe**: Switch between `3D 闪卡`, `◐ 分屏对比 (2D∣3D Split)`, `2D 原图`, `白模打光 (Clay Sculpt)`, `2×2 原表`, `Depth`, `Normal`, and `Mask`, or toggle `🔍 微距` (or hold `Alt`) to inspect fine texels and SAR relief grooves under a 2.38× magnifying glass.
- **360° Flip & Turntable**: Drag freely to inspect the embossed holographic card back or toggle `翻转卡背` / `360° 自转`.
- **Drag-and-Drop Custom 2×2 Import + One-Click Export**: Drop your own Gemini Nano Banana 3 2×2 image onto the page, tune the lighting rig, and export an inline single-file offline `.html` or tuned `<relight-card>` snippet.

---

### Calibrate Your Own 2×2 G-Buffer Sheet (CLI)

Requires Node.js 20+ and `sharp`:

```bash
npm install
# Mode A: From-scratch 2x2 sheet
node scripts/process-gbuffer.mjs ./raw_sheet_2x2.jpg ./assets/my-card

# Mode B: Upgrading an existing high-res flat card illustration with WebP + depth gamma
node scripts/process-gbuffer.mjs ./raw_sheet_2x2.jpg ./assets/my-card \
  --hi-res-albedo ./original_card.png --size 680 --depth-gamma 1.25 --webp
```

Outputs `gbuffer_2x2.png` (and optional `gbuffer_2x2.webp`), individual calibrated maps (`albedo.png`, `depth_smooth.png`, `normal.png`, `mask.png`), `_verify_alignment.png`, and `gbuffer_meta.json` (including `depthStats`).

---

### Install as an Agent Skill

Copy or clone this repository into your workspace or global skills directory:

```bash
# Workspace skill (Antigravity / Claude Code / Codex / OpenClaw compatible)
git clone https://github.com/BlacksoilShi/banana-relight-card.git .agents/skills/banana-relight-card
```

Core skill files:
- [`SKILL.md`](./SKILL.md) — End-to-end agent workflow
- [`README.zh-CN.md`](./README.zh-CN.md) — Complete Chinese documentation (完整中文说明文档)
- [`references/banana3-gbuffer-prompts.md`](./references/banana3-gbuffer-prompts.md) — Pixel-aligned 2×2 G-Buffer prompt templates (Text→2×2 & Image→2×2)
- [`references/shader-params.md`](./references/shader-params.md) — Complete WebGL shader parameter table, collector finish presets, and troubleshooting guide
- [`scripts/process-gbuffer.mjs`](./scripts/process-gbuffer.mjs) — Automated slicer, Edge-NCC aligner & edge-anti-tear height smoother
- [`src/relight-card.js`](./src/relight-card.js) — Zero-dependency `<relight-card>` Web Component

---

## License

MIT — see [`LICENSE`](./LICENSE).
