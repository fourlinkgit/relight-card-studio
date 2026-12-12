# banana-relight-card（单图 G-Buffer 裸眼 3D 物理打光闪卡引擎）

[🇺🇸 English](./README.md) · **🇨🇳 简体中文** · [✨ 在线打光台预览](https://potebo.com/skills/banana-relight-card/) · [🖥️ 全屏体验](https://potebo.com/play/banana-relight-card/) · [🤖 Agent Skill 入口](./SKILL.md)

**单张 2D 卡牌（或一句 Prompt） → 裸眼 3D 视差 + GGX 物理金属打光 + 360° 实体全息闪卡 Web 组件 & Agent Skill**

无需搭建复杂的 ComfyUI 工作流，也无需引入 Three.js 或任何打包器：只需借助 **Gemini Nano Banana 3** 一次生成单张像素级对齐的 `2×2` G-Buffer 图（原画 + 深度 + 法线 + 遮罩），即可用零依赖单文件 WebGL 组件 `<relight-card>` 在任意网页渲染出媲美实体收藏级 TCG 的裸眼 3D 全息闪卡。

---

## 为什么做这个项目？

传统把一张 2D 插画做成真 3D 受光闪卡，往往需要串联本地多个模型节点（Depth Anything 估深度 + Normal BAE 算表面法线 + SAM 抠主体遮罩 + 手工修白边），还要在前端挂载几百 KB 的 3D 引擎。

`banana-relight-card` 把整套管线浓缩成极简、轻量的三步闭环：

1. **单图一步直出 2×2 G-Buffer 咒语**（[`references/banana3-gbuffer-prompts.md`](./references/banana3-gbuffer-prompts.md)）  
   让 Gemini Nano Banana 3 在同一张 `2:3` 竖版画布中同步输出严格像素对齐的四个通道：
   - **左上 (Q1 · RGB Albedo)**：卡牌角色与背景原画
   - **右上 (Q2 · Metric Depth)**：纯灰度物理深度图（前景纯白 `#FFFFFF`，远景近黑 `#080808`）
   - **左下 (Q3 · 3D Normal)**：OpenGL 切线空间法线贴图（平坦底色 `#8080FF`，立体刻画盔甲/鳞片/衣褶棱面）
   - **右下 (Q4 · Subject Mask)**：纯黑白前景主体与镀膜分层遮罩

2. **自动裁切对齐与「边缘防撕裂」高度平滑工具**（[`scripts/process-gbuffer.mjs`](./scripts/process-gbuffer.mjs)）  
   自动裁去 AI 偶发的白边与十字分割线、通过 Sobel 边缘互相关（Edge-NCC）消除象限偏移、执行前景轮廓膨胀缓冲 + 双边滤波 + 陡崖自适应倒角（彻底解决大角度 POM 视差下的边缘橡皮筋拉伸撕裂），并自动校验翻转 DirectX/OpenGL 法线绿通道极性，同时支持 `--hi-res-albedo` 无损嫁接超清原画、`--depth-gamma` 深度解压缩与 `--webp` 导出。

3. **零依赖单文件 WebGL `<relight-card>` 组件**（[`src/relight-card.js`](./src/relight-card.js)）  
   纯原生 WebGL 1.0 + Shadow DOM 单文件实现，零外部依赖，即插即用：
   - **裸眼 3D 视差遮挡映射（POM）**：`24` 步线性光线步进 + `5` 步二分精修，中景零平面锚点 + 边缘自动收拢防穿帮。
   - **无光污染护色物理打光 & 双着色风格**：保留 sRGB 原画深邃暗部与高饱和中间调，高光柔和滚降不过曝、不发灰发白；金属棱脊专属染色 GGX 高光、黑墨压印保护、10 步柔和浮雕自阴影、高饱和宝石/火焰局部 UV 晶钻色散；内置 `dramatic`（暗黑鎏金 TCG）与 `fineart`（清透人像原画）两种打光风格。
   - **5 种实体收藏卡全息工艺**：
     - `prism`：幻彩光谱衍射流光 + 盔甲棱边金属闪
     - `etch`：日版 SAR 防摩尔纹丝绸浮雕纹理闪（配合微距放大镜可见细微蚀刻沟槽）
     - `cosmos`：复古宝可梦双层十字星芒 + 圆形全息光斑（Cosmos Orbs）
     - `gold`：24K 拉丝液态鎏金浮雕
     - `pbr`：无彩虹镀膜的纯物理雕塑打光
   - **藏家检视工具**：内置 **`2.4×` 光学微距放大镜**（`loupe` 属性 / 按住 `Alt` 键 / `L` 键）以及 **`2D ∣ 3D` 实时分屏滑动对比**（`debug-mode="compare"`）。
   - **360° 实体卡砖与 4 款全息卡背**：支持鼠标拖拽 360° 自由翻转、手机陀螺仪联动（`gyro`）、`2D→3D` 扫描波觉醒动画（`playAwakenReveal()`），内置 `gemini`（星芒）、`astrolabe`（鎏金星盘）、`cyber`（赛博棱镜）、`sakura`（绯金和纹）4 款压纹全息卡背，也支持 `back-src` 自定义卡背图。
   - **零每帧 CSS 重绘 & 空闲 0% 休眠**：3D 透视同步静态柔影与纯 GPU `translate3d` 卡背流光、DPR 智能封顶、纹理上传后即时释放临时位图内存、静止或切出视口/后台标签页时自动 `0% CPU/GPU` 休眠，低内存设备与远程桌面下依然丝滑。

---

## 10 秒快速上手 — 一行标签嵌入网页

无需构建工具，直接将 [`src/relight-card.js`](./src/relight-card.js) 引入任意 HTML 页面：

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

> **生图直出免 Node 模式**：如果你想直接加载未经 CLI 预处理的 Gemini Nano Banana 3 原始 2×2 图片，只需加上 `auto-smooth` 属性（`<relight-card src="./raw_2x2.jpg" auto-smooth>`），组件会在浏览器端自动完成去边、深度防撕裂平滑与法线归一化。

---

## 本地启动「3D 物理打光台（Relight Studio）」

使用任意静态服务器启动仓库根目录即可：

```bash
python3 -m http.server 5179
# 浏览器打开 http://127.0.0.1:5179/demo/
```

打光台内置功能与快捷操作：
- **中 / EN / 日本語 三语实时切换**，内置 **炽羽苍龙**、**炼狱喷火龙**、**月影耿鬼**、**星穹皮卡丘** 四张校准示例卡。
- **拖拽导入自定义 2×2 图**：将你用内置 Prompt 生成的 2×2 图直接拖入网页即可实时 3D 打光。
- **通道透视与对比**：支持 `3D 闪卡`、`◐ 分屏对比`、`2D 原图`、`白模打光`（纯法线与阴影验真）、`2×2 原表` 及单通道 `Depth / Normal / Mask` 检视。
- **快捷键**：`拖拽` 360° 旋转 · `双击` 或 `R` 复原正面 · 按住 `Alt` 或按 `L` 开启 2.4× 微距镜 · `F` 翻转卡背 · `空格` 播放 2D→3D 觉醒演示 · `1–4` 切换预设卡牌。
- **一键离线导出**：调好打光与镀膜参数后，点击 **「一键导出 `<relight-card>`」** 即可复制 HTML 代码片段，或直接下载包含图片与引擎的**单文件离线独立闪卡 `.html`**。

---

## 使用 CLI 校准你自己的 2×2 G-Buffer 资产

需要 Node.js 20+ 与 `sharp`：

```bash
npm install

# 模式 A：文生 2x2 新卡一步校准
node scripts/process-gbuffer.mjs ./raw_sheet_2x2.jpg ./assets/my-card

# 模式 B：已有高清平面原画，嫁接高清原画 + 深度伽马解压 + 同时导出 WebP
node scripts/process-gbuffer.mjs ./raw_sheet_2x2.jpg ./assets/my-card \
  --hi-res-albedo ./original_card.png --size 680 --depth-gamma 1.25 --webp
```

输出目录将自动生成校准后的 `gbuffer_2x2.png`（及可选 `gbuffer_2x2.webp`）、分通道贴图、边缘对齐校验图 `_verify_alignment.png` 以及法线极性/深度分布报告 `gbuffer_meta.json`。

---

## 常用 HTML 属性速查

完整 Uniform 与预设参数表请参考 [`references/shader-params.md`](./references/shader-params.md)：

| 属性名 | 默认值 | 说明 |
| :--- | :---: | :--- |
| `src` | — | `2×2` G-Buffer 贴图路径（支持 PNG / JPG / WebP） |
| `foil-mode` | `prism` | 全息工艺：`prism`（幻彩）/ `etch`（SAR 纹理闪）/ `cosmos`（星尘圆斑）/ `gold`（鎏金）/ `pbr`（纯物理） |
| `render-style` | `dramatic` | 着色风格：`dramatic`（高对比暗黑鎏金 TCG）/ `fineart`（清透柔和原画人像） |
| `depth` | `0.068` | 裸眼 3D POM 视差纵深强度（推荐 `0.035 – 0.110`） |
| `normal-scale` | `1.28` | 法线凹凸立体强度（推荐 `0.60 – 2.00`） |
| `light-intensity` | `1.08` | 动态聚光灯照度 |
| `metallic` | `0.80` | 主体棱脊染色 GGX 金属反光强度 |
| `shadow` | `0.58` | 10 步高度场浮雕自阴影强度 |
| `foil` | `0.72` | 倾角唤醒的全息镭射镀膜强度（正视静止时保持原画清透，倾斜时流光唤醒） |
| `etch` | `0.00` | 可选 SAR 丝绸浮雕纹理增益（默认 `0` 纯净无纹；SAR 卡推荐 `0.35 – 0.50`） |
| `back-style` | `gemini` | 内置全息卡背款式：`gemini` / `astrolabe` / `cyber` / `sakura`（或用 `back-src` 自定义） |
| `loupe` | `false` | 开启 `2.4×` 光学微距放大镜（也可在桌面端按住 `Alt` 实时检视） |
| `auto-smooth` | `false` | 浏览器端直接对原始生图执行去边与边缘防撕裂平滑 |
| `gyro` | `false` | 开启移动端陀螺仪倾斜联动（iOS 需在点击事件中调用 `card.requestGyro()`） |

---

## 作为 AI Agent Skill 安装

直接克隆本仓库到你的工作区或全局 Skills 目录（兼容 Antigravity / Claude Code / Codex / OpenClaw）：

```bash
git clone https://github.com/BlacksoilShi/banana-relight-card.git .agents/skills/banana-relight-card
```

- [`SKILL.md`](./SKILL.md) — Agent 端到端制卡与验真流程说明
- [`references/banana3-gbuffer-prompts.md`](./references/banana3-gbuffer-prompts.md) — 文生 2×2 / 图生 2×2 像素对齐 Prompt 模板
- [`references/shader-params.md`](./references/shader-params.md) — Shader 参数、藏家预设与排障手册

---

## 开源协议

MIT License — 详见 [`LICENSE`](./LICENSE)。
