import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const skillRoot = path.resolve(__dirname, '..');

function resolveBananaRoot(explicitRoot) {
  const candidates = [
    explicitRoot,
    process.env.BANANA_RELIGHT_ROOT,
    path.resolve(skillRoot, '..', 'banana-relight-card'),
    path.join(os.homedir(), '.agents', 'skills', 'banana-relight-card'),
  ].filter(Boolean);
  for (const dir of candidates) {
    const abs = path.resolve(dir);
    if (fs.existsSync(path.join(abs, 'src', 'relight-card.js'))) {
      return abs;
    }
  }
  throw new Error(
    `Could not locate banana-relight-card/src/relight-card.js. Tried: ${candidates.join(', ')}. ` +
      'Install banana-relight-card beside this skill or pass --banana-root <path>.'
  );
}

function parseArgs(argv) {
  const opts = {
    title: 'CUSTOM 3D HOLO CARD',
    subtitle: '裸眼 3D 物理打光全息闪卡 · 超清原画嫁接 + 零依赖 WebGL',
    aspect: '2 / 3',
    foilMode: 'prism',
    renderStyle: 'dramatic',
    depth: '0.068',
    normalScale: '1.26',
    lightIntensity: '1.08',
    lightColor: '#eaf4ff',
    rimColor: '#3ce8ff',
    metallic: '0.82',
    shadow: '0.54',
    foil: '0.72',
    etch: '0',
    backStyle: 'gemini',
    standaloneName: 'card-3d-standalone.html',
  };
  for (let i = 2; i < argv.length; i++) {
    const k = argv[i];
    const v = argv[i + 1];
    if (k === '--project') { opts.project = v; i++; }
    else if (k === '--gbuffer') { opts.gbuffer = v; i++; }
    else if (k === '--gbuffer-webp') { opts.gbufferWebp = v; i++; }
    else if (k === '--back') { opts.back = v; i++; }
    else if (k === '--title') { opts.title = v; i++; }
    else if (k === '--subtitle') { opts.subtitle = v; i++; }
    else if (k === '--aspect') { opts.aspect = v; i++; }
    else if (k === '--foil-mode') { opts.foilMode = v; i++; }
    else if (k === '--render-style') { opts.renderStyle = v; i++; }
    else if (k === '--depth') { opts.depth = v; i++; }
    else if (k === '--normal-scale') { opts.normalScale = v; i++; }
    else if (k === '--light-intensity') { opts.lightIntensity = v; i++; }
    else if (k === '--light-color') { opts.lightColor = v; i++; }
    else if (k === '--rim-color') { opts.rimColor = v; i++; }
    else if (k === '--metallic') { opts.metallic = v; i++; }
    else if (k === '--shadow') { opts.shadow = v; i++; }
    else if (k === '--foil') { opts.foil = v; i++; }
    else if (k === '--etch') { opts.etch = v; i++; }
    else if (k === '--back-style') { opts.backStyle = v; i++; }
    else if (k === '--standalone-name') { opts.standaloneName = v; i++; }
    else if (k === '--banana-root') { opts.bananaRoot = v; i++; }
  }
  return opts;
}

function toDataUrl(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const mime = ext === '.webp' ? 'image/webp' : ext === '.png' ? 'image/png' : 'image/jpeg';
  return `data:${mime};base64,${fs.readFileSync(filePath).toString('base64')}`;
}

const opts = parseArgs(process.argv);
if (!opts.project || !opts.gbuffer) {
  console.error('Usage: node build-card-project.mjs --project <dir> --gbuffer <path> [--gbuffer-webp <path>] [--back <path>] [--banana-root <dir>] [--title "..."]');
  process.exit(1);
}

const bananaRoot = resolveBananaRoot(opts.bananaRoot);

const projectDir = path.resolve(opts.project);
fs.mkdirSync(projectDir, { recursive: true });

// 1. Copy zero-dependency <relight-card> component
const relightSrc = path.join(bananaRoot, 'src', 'relight-card.js');
const relightDest = path.join(projectDir, 'relight-card.js');
fs.copyFileSync(relightSrc, relightDest);

// 2. Resolve relative paths for index.html
const gbufferAbs = path.resolve(opts.gbuffer);
const gbufferRel = './' + path.relative(projectDir, gbufferAbs).replace(/\\/g, '/');
let backAttr = `back-style="${opts.backStyle}"`;
let backAbs = null;
if (opts.back) {
  backAbs = path.resolve(opts.back);
  const backRel = './' + path.relative(projectDir, backAbs).replace(/\\/g, '/');
  backAttr = `back-src="${backRel}"`;
}

// 3. Generate interactive studio index.html
const tpl = fs.readFileSync(path.join(skillRoot, 'resources', 'studio-template.html'), 'utf8');
const replacements = {
  '{{TITLE}}': opts.title,
  '{{SUBTITLE}}': opts.subtitle,
  '{{ASPECT}}': opts.aspect,
  '{{GBUFFER_SRC}}': gbufferRel,
  '{{BACK_ATTR}}': backAttr,
  '{{RENDER_STYLE}}': opts.renderStyle,
  '{{FOIL_MODE}}': opts.foilMode,
  '{{DEPTH}}': opts.depth,
  '{{NORMAL_SCALE}}': opts.normalScale,
  '{{LIGHT_INTENSITY}}': opts.lightIntensity,
  '{{LIGHT_COLOR}}': opts.lightColor,
  '{{RIM_COLOR}}': opts.rimColor,
  '{{METALLIC}}': opts.metallic,
  '{{SHADOW}}': opts.shadow,
  '{{FOIL}}': opts.foil,
  '{{ETCH}}': opts.etch,
};
let indexHtml = tpl;
for (const [token, val] of Object.entries(replacements)) {
  indexHtml = indexHtml.split(token).join(val);
}
fs.writeFileSync(path.join(projectDir, 'index.html'), indexHtml, 'utf8');

// 4. Generate self-contained offline standalone HTML
const jsCode = fs.readFileSync(relightSrc, 'utf8').replace(/<\/script/gi, '<\\/script');
const embedFrontPath = opts.gbufferWebp && fs.existsSync(opts.gbufferWebp) ? path.resolve(opts.gbufferWebp) : gbufferAbs;
const frontDataUrl = toDataUrl(embedFrontPath);
const standaloneBackAttr = backAbs ? `back-src="${toDataUrl(backAbs)}"` : `back-style="${opts.backStyle}"`;

const standaloneHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${opts.title} — 3D Holographic Card (Standalone)</title>
  <style>
    :root { color-scheme: dark; }
    html, body {
      margin: 0; min-height: 100vh; display: grid; place-items: center;
      background: radial-gradient(circle at 50% 40%, #0e1b38, #050914 70%);
      color: #edf5ff; font-family: "Segoe UI", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
    }
    .wrap { display: flex; flex-direction: column; align-items: center; gap: 16px; padding: 24px; }
    relight-card { width: min(380px, 86vw); --relight-aspect: ${opts.aspect}; --relight-radius: 20px; }
    .bar { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; }
    button {
      border: 1px solid rgba(60, 232, 255, 0.45); background: rgba(12, 24, 46, 0.85);
      color: #edf5ff; padding: 8px 14px; border-radius: 10px; cursor: pointer; font-size: 13px;
    }
    button:hover { background: rgba(60, 232, 255, 0.22); }
  </style>
</head>
<body>
  <div class="wrap">
    <relight-card id="card"
      src="${frontDataUrl}"
      ${standaloneBackAttr}
      render-style="${opts.renderStyle}"
      foil-mode="${opts.foilMode}"
      depth="${opts.depth}"
      normal-scale="${opts.normalScale}"
      light-intensity="${opts.lightIntensity}"
      light-color="${opts.lightColor}"
      rim-color="${opts.rimColor}"
      metallic="${opts.metallic}"
      shadow="${opts.shadow}"
      foil="${opts.foil}"
      etch="${opts.etch}"
      tilt-max="28"
      gyro
    ></relight-card>
    <div class="bar">
      <button type="button" onclick="card.playAwakenReveal()">✦ 2D→3D 觉醒</button>
      <button type="button" onclick="card.flip()">翻转卡背</button>
      <button type="button" onclick="card.setAttribute('spin-mode', card.getAttribute('spin-mode') === 'turntable' ? 'none' : 'turntable')">360° 自转</button>
      <button type="button" onclick="card.toggleLoupe()">🔍 微距</button>
      <button type="button" onclick="card.resetView()">↺ 复原</button>
    </div>
  </div>
  <script type="module">${jsCode}<\/script>
</body>
</html>`;

const standaloneOut = path.join(projectDir, opts.standaloneName);
fs.writeFileSync(standaloneOut, standaloneHtml, 'utf8');

console.log(JSON.stringify({
  projectDir,
  indexHtml: path.join(projectDir, 'index.html'),
  standaloneHtml: standaloneOut,
  standaloneSizeKB: Math.round(Buffer.byteLength(standaloneHtml) / 1024),
  relightCardJs: relightDest,
}, null, 2));
