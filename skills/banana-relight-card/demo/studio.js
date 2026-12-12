import '../src/relight-card.js?v=20261211h';

if (new URLSearchParams(location.search).get('embed') === '1') {
  document.body.classList.add('is-embed');
}

const I18N = {
  zh: {
    pageTitle: 'banana-relight-card · 单图 G-Buffer 裸眼 3D 物理打光台',
    title: '单图 G-Buffer 裸眼 3D 物理打光台',
    subtitle: 'Gemini Nano Banana 3 单张 2×2 同步输出 RGB / Depth / Normal / Mask · 零引擎依赖 POM 视差 + GGX 金属反光 + 360° 全息闪卡',
    hintDrag: '拖拽 360° 自由旋转 · 按住 Alt 微距放大 · 双击复原',
    hintDrop: '支持拖入任意 Gemini Nano Banana 3 2×2 G-Buffer 图',
    dropTitle: '松开加载 2×2 G-Buffer 闪卡',
    dropSub: '将自动执行浏览器端边缘防撕裂高度平滑并实时渲染',
    btnViral: '✦ 2D→3D 觉醒演示',
    dbgFinal: '3D 闪卡',
    dbgCompare: '◐ 分屏对比',
    dbgAlbedo: '2D 原图',
    dbgClay: '白模打光',
    dbgQuad: '2×2 原表',
    btnFlipBack: '翻转卡背',
    btnFlipFront: '翻回正面',
    linkFlipBack: '翻转看卡背',
    linkFlipFront: '翻回正面',
    dockBackPrefix: '卡背',
    btnTurntable: '360° 自转',
    btnFloat: '微摆',
    btnLoupe: '🔍 微距',
    btnExport: '一键导出 <relight-card>',
    panelTitle: '打光台 & Shader 参数',
    secGbuf: 'G-BUFFER 2×2 资产',
    btnPrompt: '复制 Prompt 咒语',
    btnUpload: '＋ 导入 2×2 图',
    secBack: '收藏卡背款式',
    backGemini: 'Gemini 星芒',
    backAstrolabe: '鎏金星盘',
    backCyber: '赛博棱镜',
    backSakura: '绯金和纹',
    backShort: { gemini: 'Gemini', astrolabe: '星盘', cyber: '赛博', sakura: '绯金' },
    secLight: '实时聚光灯控台',
    lFollow: '跟随',
    lOrbit: '环绕',
    lManual: '手动',
    swIce: '圣辉冰蓝',
    swLava: '熔岩炽金',
    swNeon: '霓虹星穹',
    swStudio: '棚拍纯白',
    secFoil: '全息镭射镀膜工艺',
    foilPrism: '幻彩全息',
    foilEtch: 'SAR 纹理闪',
    foilCosmos: '星尘碎闪',
    foilGold: '鎏金浮雕',
    foilPbr: '纯物理打光',
    secRenderStyle: '打光着色风格',
    rDramatic: '暗黑鎏金',
    rFineart: '清透原画',
    slDepth: '裸眼 3D 纵深 (POM Depth)',
    slNormal: '法线立体凹凸 (Normal Relief)',
    slLight: '聚光灯强度 (Spotlight)',
    slMetal: '金属棱脊高光 (Metallic GGX)',
    slFoil: '全息镭射镀膜 (Holo Foil)',
    slEtch: '微蚀刻肌理 (SAR Micro-Etch)',
    slShadow: '浮雕自阴影 (Relief Shadow)',
    slTilt: '悬停倾角幅度 (Hover Tilt)',
    slReveal: '2D ↔ 3D 觉醒混合 (Reveal)',
    btnGyro: '📱 开启陀螺仪',
    btnReset: '↺ 恢复默认',
    expTitle: '一键导出 <relight-card> 零依赖 Web 组件',
    expSub: '已同步当前打光台全部 POM / GGX / 全息与卡背参数，可直接嵌入任意网页或下载单文件离线版',
    expCodeHead: 'HTML 嵌入式代码片段',
    btnCopyCode: '复制代码',
    btnDlHtml: '⬇ 下载单文件独立闪卡 (.html)',
    btnDlJs: '⬇ 下载零依赖组件 (relight-card.js)',
    prTitle: 'Gemini Nano Banana 3 · 单图 2×2 像素对齐 G-Buffer 咒语',
    prSub: '一句话生成 RGB + Metric Depth + 3D Normal + Subject Mask，生成后直接拖入本页面即可 3D 打光',
    prTabImg: '图生 2×2 G-Buffer（已有角色卡牌）',
    prTabTxt: '文生 2×2 G-Buffer（零基础一键出卡）',
    prLblImg: '上传你的平面角色卡牌，配以下咒语发送给 Gemini Nano Banana 3 (2:3 竖图)',
    prLblTxt: '无需原图，直接发送给 Gemini Nano Banana 3 一步生成 2×2 闪卡 G-Buffer (2:3 竖图)',
    btnCopyPrompt: '一键复制咒语',
    stFlat: 'FLAT 2D CARD · 未开启立体打光',
    stLoading: '正在加载 2×2 G-BUFFER…',
    stFinal: '3D RELIT HOLO · POM 24+5 · GGX PBR',
    stCompare: '2D ∣ 3D LIVE SPLIT · 移动光标实时对比平面与立体打光',
    stClay: 'CLAY SCULPT RELIGHT · 纯法线+浮雕阴影验真',
    stViralHold: 'FLAT 2D CARD · 死板平面卡牌 (1.5s 后觉醒)',
    stViralAwake: '✦ 3D 实体闪卡已觉醒 · POM 裸眼立体 + 金属反光 + 全息流光',
    tBackSwitched: (name) => `已切换卡背：${name}`,
    tLoupeOn: '已开启 2.4× 藏家微距放大镜（移动光标检视微蚀刻纹）',
    tLoupeOff: '已关闭微距放大镜',
    tResetView: '已复原正面视角',
    tResetAll: '已恢复默认视角与打光参数',
    tGyroOk: '已开启陀螺仪倾斜联动',
    tGyroDeny: '设备未授予陀螺仪权限',
    tGyroUnsupported: '当前浏览器不支持陀螺仪，请用鼠标体验',
    tUploadBad: '请上传 PNG / JPG / WebP 格式的 2×2 G-Buffer 图像',
    tUploadOk: '自定义 2×2 G-Buffer 已加载并完成防撕裂平滑',
    tLoadErr: '加载 2×2 G-Buffer 图像失败',
    tCopyFail: '复制失败，请手动复制框内文本',
    tCustomBadge: (fn) => `自定义 2×2 · ${fn}`,
    tCustomDesc: '已自动执行浏览器端边缘防撕裂高度平滑',
    tCopiedPrompt: '已复制 Gemini Nano Banana 3 像素对齐 G-Buffer 咒语',
    tCopiedCode: '已复制 <relight-card> 嵌入代码',
    tDlJs: '已下载零依赖 relight-card.js 组件',
    tDlHtmlStart: '正在打包单文件离线闪卡 HTML...',
    tDlHtmlDone: (fn) => `已导出单文件独立闪卡 ${fn}`,
    expComment1: '<!-- 1. 引入零依赖单文件 WebGL 组件 (无 Three.js，支持 360° 翻转与 4 款全息卡背) -->',
    expComment2: '<!-- 2. 一行代码挂载 3D 视差物理打光闪卡 -->',
  },
  en: {
    pageTitle: 'banana-relight-card · Single-Image G-Buffer 3D Relight Studio',
    title: 'Single-Image G-Buffer 3D Relight Studio',
    subtitle: 'Gemini Nano Banana 3 2×2 pixel-aligned RGB / Depth / Normal / Mask · Zero-dependency POM parallax + GGX metallic relighting + 360° holo slab',
    hintDrag: 'Drag 360° orbit · Hold Alt for 2.4× Loupe · Double-click reset',
    hintDrop: 'Drop any Gemini Nano Banana 3 2×2 G-Buffer sheet here',
    dropTitle: 'Drop 2×2 G-Buffer Sheet',
    dropSub: 'Automatic browser-side edge-anti-tear height smoothing enabled',
    btnViral: '✦ 2D→3D Reveal',
    dbgFinal: '3D Holo',
    dbgCompare: '◐ 2D∣3D Split',
    dbgAlbedo: 'Flat 2D',
    dbgClay: 'Clay Relight',
    dbgQuad: '2×2 Sheet',
    btnFlipBack: 'Flip Back',
    btnFlipFront: 'Flip Front',
    linkFlipBack: 'View Back',
    linkFlipFront: 'View Front',
    dockBackPrefix: 'Back',
    btnTurntable: '360° Spin',
    btnFloat: 'Float',
    btnLoupe: '🔍 Loupe',
    btnExport: 'Export <relight-card>',
    panelTitle: 'Relight Rig & Shader Params',
    secGbuf: 'G-BUFFER 2×2 ASSET',
    btnPrompt: 'Copy Prompts',
    btnUpload: '＋ Import 2×2',
    secBack: 'COLLECTOR CARD BACK',
    backGemini: 'Gemini Sparkle',
    backAstrolabe: 'Gilded Astrolabe',
    backCyber: 'Cyber Prism',
    backSakura: 'Imperial Sakura',
    backShort: { gemini: 'Gemini', astrolabe: 'Astrolabe', cyber: 'Cyber', sakura: 'Sakura' },
    secLight: 'LIVE SPOTLIGHT RIG',
    lFollow: 'Follow',
    lOrbit: 'Orbit',
    lManual: 'Manual',
    swIce: 'Celestial',
    swLava: 'Magma Gold',
    swNeon: 'Cyber Neon',
    swStudio: 'Studio White',
    secFoil: 'HOLOGRAPHIC FOIL FINISH',
    foilPrism: 'Prism Holo',
    foilEtch: 'SAR Etch',
    foilCosmos: 'Cosmos Glitter',
    foilGold: 'Gilded Etch',
    foilPbr: 'Pure PBR',
    secRenderStyle: 'Shading Style',
    rDramatic: 'Dramatic TCG',
    rFineart: 'Fine-Art',
    slDepth: '3D Parallax Depth (POM)',
    slNormal: 'Normal Relief Strength',
    slLight: 'Spotlight Intensity',
    slMetal: 'Metallic Bevel (GGX)',
    slFoil: 'Holographic Foil Gain',
    slEtch: 'SAR Micro-Etch Grain',
    slShadow: 'Relief Self-Shadow',
    slTilt: 'Hover Tilt Angle',
    slReveal: '2D ↔ 3D Reveal Morph',
    btnGyro: '📱 Enable Gyro',
    btnReset: '↺ Reset All',
    expTitle: 'Export Zero-Dependency <relight-card> Component',
    expSub: 'Synced with all current POM, GGX, holographic foil, and card-back settings. Embed anywhere or download an offline single-file HTML.',
    expCodeHead: 'HTML Embed Snippet',
    btnCopyCode: 'Copy Code',
    btnDlHtml: '⬇ Download Standalone Card (.html)',
    btnDlJs: '⬇ Download Component (relight-card.js)',
    prTitle: 'Gemini Nano Banana 3 · 2×2 G-Buffer Prompts',
    prSub: 'Generate pixel-aligned RGB + Metric Depth + 3D Normal + Subject Mask in one shot, then drag the image directly onto this stage.',
    prTabImg: 'Image → 2×2 G-Buffer (Existing Card)',
    prTabTxt: 'Text → 2×2 G-Buffer (From Scratch)',
    prLblImg: 'Attach your flat character card and send with this prompt to Gemini Nano Banana 3 (2:3 portrait)',
    prLblTxt: 'Send directly to Gemini Nano Banana 3 to generate a 2×2 G-Buffer card in one shot (2:3 portrait)',
    btnCopyPrompt: 'Copy Prompt',
    stFlat: 'FLAT 2D CARD · RELIGHTING OFF',
    stLoading: 'LOADING 2×2 G-BUFFER…',
    stFinal: '3D RELIT HOLO · POM 24+5 · GGX PBR',
    stCompare: '2D ∣ 3D LIVE SPLIT · MOVE CURSOR TO COMPARE FLAT VS RELIT',
    stClay: 'CLAY SCULPT RELIGHT · NORMAL + RELIEF SHADOW PROOF',
    stViralHold: 'FLAT 2D CARD · AWAKENING IN 1.5s',
    stViralAwake: '✦ 3D HOLO CARD AWAKENED · POM DEPTH + GGX + PRISM FOIL',
    tBackSwitched: (name) => `Card back switched: ${name}`,
    tLoupeOn: '2.4× Optical Loupe enabled — hover card to inspect micro-etch',
    tLoupeOff: 'Optical Loupe disabled',
    tResetView: 'Front view restored',
    tResetAll: 'Restored default view & lighting',
    tGyroOk: 'Gyroscope tilt tracking enabled',
    tGyroDeny: 'Gyroscope permission denied',
    tGyroUnsupported: 'Gyroscope unavailable on this browser',
    tUploadBad: 'Please upload a PNG / JPG / WebP 2×2 G-Buffer image',
    tUploadOk: 'Custom 2×2 G-Buffer loaded with anti-tear smoothing',
    tLoadErr: 'Failed to load 2×2 G-Buffer image',
    tCopyFail: 'Copy failed — please copy the snippet manually',
    tCustomBadge: (fn) => `Custom 2×2 · ${fn}`,
    tCustomDesc: 'Auto-smoothed client-side to prevent POM edge tearing',
    tCopiedPrompt: 'Copied Gemini Nano Banana 3 2×2 G-Buffer prompt',
    tCopiedCode: 'Copied <relight-card> embed snippet',
    tDlJs: 'Downloaded zero-dependency relight-card.js',
    tDlHtmlStart: 'Packaging standalone offline HTML card...',
    tDlHtmlDone: (fn) => `Exported standalone card ${fn}`,
    expComment1: '<!-- 1. Zero-dependency single-file WebGL component (No Three.js, 360° flip & 4 card backs) -->',
    expComment2: '<!-- 2. Mount the 3D parallax & holographic relight card -->',
  },
  ja: {
    pageTitle: 'banana-relight-card · 単一画像 G-Buffer 3D ライティング閃カード台',
    title: '単一画像 G-Buffer 裸眼3D ライティング台',
    subtitle: 'Gemini Nano Banana 3 の 2×2 単一画像から RGB / Depth / Normal / Mask を同時出力 · 依存ゼロ WebGL POM視差 + GGX金属光沢 + 360°ホロカード',
    hintDrag: 'ドラッグで360°回転・Alt長押しで2.4×拡大ルーペ・ダブルクリックでリセット',
    hintDrop: 'Gemini Nano Banana 3 の 2×2 G-Buffer 画像をドロップして読込',
    dropTitle: 'ドロップして 2×2 G-Buffer を読込',
    dropSub: 'ブラウザ側でエッジ裂け防止の深度スムージングを自動適用します',
    btnViral: '✦ 2D→3D 覚醒デモ',
    dbgFinal: '3D ホロ',
    dbgCompare: '◐ 分割比較',
    dbgAlbedo: '2D 原画',
    dbgClay: 'クレイ照明',
    dbgQuad: '2×2 原表',
    btnFlipBack: '裏面へ',
    btnFlipFront: '表面へ',
    linkFlipBack: '裏面を見る',
    linkFlipFront: '表面へ戻す',
    dockBackPrefix: '裏面',
    btnTurntable: '360° 回転',
    btnFloat: '揺らぎ',
    btnLoupe: '🔍 ルーペ',
    btnExport: '<relight-card> 出力',
    panelTitle: '照明 & Shader パラメータ',
    secGbuf: 'G-BUFFER 2×2 素材',
    btnPrompt: 'プロンプトをコピー',
    btnUpload: '＋ 2×2 画像を読込',
    secBack: 'コレクター裏面デザイン',
    backGemini: 'Gemini 星芒',
    backAstrolabe: '鎏金星盤',
    backCyber: 'サイバープリズム',
    backSakura: '緋金和柄',
    backShort: { gemini: 'Gemini', astrolabe: '星盤', cyber: 'サイバー', sakura: '和柄' },
    secLight: '動的スポットライト',
    lFollow: '追従',
    lOrbit: '周回',
    lManual: '手動',
    swIce: '聖輝アイス',
    swLava: '溶岩金',
    swNeon: 'ネオン紫',
    swStudio: '純白棚撮',
    secFoil: 'ホログラム加工仕上げ',
    foilPrism: 'プリズム',
    foilEtch: 'SAR微紋',
    foilCosmos: 'コスモス',
    foilGold: '鎏金エッチ',
    foilPbr: '純PBR照明',
    secRenderStyle: 'ライティング調',
    rDramatic: '重厚ホロ',
    rFineart: '原画クリア',
    slDepth: '裸眼3D 深度 (POM Depth)',
    slNormal: '法線レリーフ強度 (Normal)',
    slLight: 'スポットライト強度',
    slMetal: '金属エッジ光沢 (GGX)',
    slFoil: 'ホログラム箔強度 (Foil)',
    slEtch: 'SAR微細エッチング (Etch)',
    slShadow: '浮彫りセルフシャドウ',
    slTilt: 'ホバー傾斜角 (Hover Tilt)',
    slReveal: '2D ↔ 3D 覚醒ブレンド',
    btnGyro: '📱 ジャイロ有効',
    btnReset: '↺ リセット',
    expTitle: '依存ゼロ <relight-card> Webコンポーネントを出力',
    expSub: '現在の POM / GGX / ホロ / 裏面設定をすべて反映。任意のページへ埋め込み、または単一オフライン HTML として保存できます。',
    expCodeHead: 'HTML 埋め込みスニペット',
    btnCopyCode: 'コードをコピー',
    btnDlHtml: '⬇ 単一ファイル独立カード (.html)',
    btnDlJs: '⬇ コンポーネント本体 (relight-card.js)',
    prTitle: 'Gemini Nano Banana 3 · 2×2 画素整合 G-Buffer プロンプト',
    prSub: '1回の生成で RGB + Metric Depth + 3D Normal + Subject Mask を出力。生成画像をそのまま本画面へドロップできます。',
    prTabImg: '画像 → 2×2 G-Buffer（既存カード）',
    prTabTxt: 'テキスト → 2×2 G-Buffer（新規生成）',
    prLblImg: '平面カード画像を添付し、以下のプロンプトを Gemini Nano Banana 3 へ送信 (2:3 縦長)',
    prLblTxt: '元画像不要で Gemini Nano Banana 3 から 2×2 G-Buffer カードを一発生成 (2:3 縦長)',
    btnCopyPrompt: 'プロンプトをコピー',
    stFlat: 'FLAT 2D CARD · 3D ライティング OFF',
    stLoading: '2×2 G-BUFFER 読込中…',
    stFinal: '3D RELIT HOLO · POM 24+5 · GGX PBR',
    stCompare: '2D ∣ 3D LIVE SPLIT · カーソル移動で平面と3D照明を同時比較',
    stClay: 'CLAY SCULPT RELIGHT · 法線＆浮彫り陰影検証',
    stViralHold: 'FLAT 2D CARD · 1.5秒後に3D覚醒',
    stViralAwake: '✦ 3D ホロカード覚醒 · POM 立体視差 + 金属反射 + 虹色箔',
    tBackSwitched: (name) => `裏面を切り替えました：${name}`,
    tLoupeOn: '2.4× 拡大ルーペを有効化（カーソル位置を微細検視）',
    tLoupeOff: '拡大ルーペをオフにしました',
    tResetView: '正面ビューへリセットしました',
    tResetAll: '視点と照明設定を初期値に戻しました',
    tGyroOk: 'ジャイロ連動を有効にしました',
    tGyroDeny: 'ジャイロ権限が許可されませんでした',
    tGyroUnsupported: 'このブラウザはジャイロ非対応です',
    tUploadBad: 'PNG / JPG / WebP 形式の 2×2 G-Buffer 画像を選択してください',
    tUploadOk: 'カスタム 2×2 G-Buffer を読込・エッジ平滑化しました',
    tLoadErr: '2×2 G-Buffer 画像の読込に失敗しました',
    tCopyFail: 'コピーに失敗しました。手動でコピーしてください',
    tCustomBadge: (fn) => `カスタム 2×2 · ${fn}`,
    tCustomDesc: 'ブラウザ側でエッジ裂け防止の深度平滑を適用済み',
    tCopiedPrompt: 'Gemini Nano Banana 3 プロンプトをコピーしました',
    tCopiedCode: '<relight-card> 埋め込みコードをコピーしました',
    tDlJs: 'relight-card.js をダウンロードしました',
    tDlHtmlStart: '単一ファイル HTML カードを生成中...',
    tDlHtmlDone: (fn) => `独立 HTML カード ${fn} を書き出しました`,
    expComment1: '<!-- 1. 依存ゼロ単一ファイル WebGL コンポーネント (Three.js不要・360°回転＆4種裏面対応) -->',
    expComment2: '<!-- 2. 3D 視差ライティング＆ホログラムカードを配置 -->',
  },
};

const BACK_STYLES = [
  { key: 'gemini', i18nKey: 'backGemini', dot: 'linear-gradient(135deg,#4796e3,#9177c7,#da6678)' },
  { key: 'astrolabe', i18nKey: 'backAstrolabe', dot: 'linear-gradient(135deg,#fff0c2,#c8963e,#1b2848)' },
  { key: 'cyber', i18nKey: 'backCyber', dot: 'linear-gradient(135deg,#4ef2e8,#38bdf8,#c084fc)' },
  { key: 'sakura', i18nKey: 'backSakura', dot: 'linear-gradient(135deg,#ff9eb8,#f0be63,#4e1022)' },
];

const CARDS = [
  {
    id: 'draco',
    name: { zh: '炽羽苍龙', en: 'Eclipse Draco', ja: '熾羽蒼龍' },
    tag: { zh: '原生 2×2', en: 'Native 2×2', ja: '純正 2×2' },
    originBadge: {
      zh: 'Gemini Nano Banana 3 原生 2×2',
      en: 'Gemini Nano Banana 3 Native 2×2',
      ja: 'Gemini Nano Banana 3 純正 2×2',
    },
    metaDesc: {
      zh: 'RGB+Depth+Normal+Mask 一句同步输出 · 边缘防撕裂平滑',
      en: 'Single-shot RGB/Depth/Normal/Mask · Edge-anti-tear smoothed',
      ja: 'RGB/Depth/Normal/Mask 一発同時生成・エッジ裂け防止平滑済',
    },
    src: '../assets/draco/gbuffer_2x2.png',
    defaults: {
      depth: 0.074, normalScale: 1.32, lightPower: 1.10, metallic: 0.84,
      shadowStr: 0.62, foil: 0.74, etch: 0.0, foilMode: 'prism', lightColor: '#fff5e0', rimColor: '#5cd6ff',
    },
  },
  {
    id: 'charizard',
    name: { zh: '炼狱喷火龙', en: 'Inferno Charizard', ja: '煉獄リザードン' },
    tag: { zh: '鎏金浮雕', en: 'Gilded Etch', ja: '鎏金浮彫' },
    originBadge: {
      zh: 'Gemini Nano Banana 3 分层 G-Buffer',
      en: 'Gemini Nano Banana 3 Layered G-Buffer',
      ja: 'Gemini Nano Banana 3 分層 G-Buffer',
    },
    metaDesc: {
      zh: '火山峡谷多阶纵深 · 24K 拉丝鎏金浮雕与微蚀刻校准',
      en: 'Multi-plane volcanic canyon depth · 24K gilded relief & micro-etch',
      ja: '火山渓谷の多層深度・24K鎏金レリーフ＆微細エッチング済',
    },
    src: '../assets/charizard/gbuffer_2x2.png',
    defaults: {
      depth: 0.070, normalScale: 1.24, lightPower: 1.06, metallic: 0.72,
      shadowStr: 0.58, foil: 0.72, etch: 0.0, foilMode: 'gold', lightColor: '#ffd2a6', rimColor: '#ff5533',
    },
  },
  {
    id: 'gengar',
    name: { zh: '月影耿鬼', en: 'Moonlit Gengar', ja: '月影ゲンガー' },
    tag: { zh: 'SAR 纹理闪', en: 'SAR Etch', ja: 'SAR微紋' },
    originBadge: {
      zh: 'Gemini Nano Banana 3 分层 G-Buffer',
      en: 'Gemini Nano Banana 3 Layered G-Buffer',
      ja: 'Gemini Nano Banana 3 分層 G-Buffer',
    },
    metaDesc: {
      zh: '日版 SAR 指纹等高线微蚀刻肌理 · 鬼火局部 UV 晶钻折射',
      en: 'Tactile SAR fingerprint contour etching · Spot-UV spirit wisps',
      ja: 'SAR指紋等高線マイクロエッチング・鬼火スポットUV屈折',
    },
    src: '../assets/gengar/gbuffer_2x2.png',
    defaults: {
      depth: 0.072, normalScale: 1.28, lightPower: 1.08, metallic: 0.74,
      shadowStr: 0.58, foil: 0.76, etch: 0.38, foilMode: 'etch', lightColor: '#e6f2ff', rimColor: '#c06bff',
    },
  },
  {
    id: 'pikachu',
    name: { zh: '星穹皮卡丘', en: 'Astral Pikachu', ja: '星穹ピカチュウ' },
    tag: { zh: '星尘圆斑闪', en: 'Cosmos Orbs', ja: '星屑ホロ' },
    originBadge: {
      zh: 'Gemini Nano Banana 3 分层 G-Buffer',
      en: 'Gemini Nano Banana 3 Layered G-Buffer',
      ja: 'Gemini Nano Banana 3 分層 G-Buffer',
    },
    metaDesc: {
      zh: '复古宝可梦双层星尘圆斑全息 · 亮部护色零过曝',
      en: 'Vintage dual-plane cosmos starlight & holo orbs · Glare-guarded',
      ja: 'ヴィンテージ二層星屑＆円斑コスモスホロ・白飛び防止済',
    },
    src: '../assets/pikachu/gbuffer_2x2.png',
    defaults: {
      depth: 0.068, normalScale: 1.18, lightPower: 1.02, metallic: 0.56,
      shadowStr: 0.50, foil: 0.80, etch: 0.0, foilMode: 'cosmos', lightColor: '#fff5e0', rimColor: '#5cd6ff',
    },
  },
];

const BANANA_PROMPTS = {
  img2gb: `Using the uploaded reference card illustration, generate a single seamless 2x2 technical G-Buffer contact sheet (aspect ratio 2:3 portrait):

STRICT LAYOUT RULES:
- Exact 2x2 grid splitting the full image into 4 mathematically equal quadrants (each exactly 50% width x 50% height).
- EDGE-TO-EDGE seamless quadrants: ZERO white margins, ZERO outer borders, ZERO dividing lines or black gutters between quadrants, ZERO text labels or watermarks.
- PIXEL-PERFECT ALIGNMENT: All four quadrants must match the exact framing, camera angle, pose, scale, and silhouette of the reference image down to every pixel.

EXACT 4 QUADRANTS:
- TOP-LEFT (RGB Albedo): Faithful pixel-exact copy of the reference artwork.
- TOP-RIGHT (Metric Depth Map): Strictly PURE GRAYSCALE depth map (no color tint). Closest foreground elements = pure bright white (#FFFFFF); main character body/face/armor = bright light gray (#D0D0D0 to #A0A0A0); midground = dark gray (#454545); distant background sky = near black (#080808). Smooth volumetric shading.
- BOTTOM-LEFT (Tangent-Space 3D Normal Map): Classic OpenGL tangent-space RGB normal map (#8080FF flat background, vivid cyan/green/pink/purple directional bevels sculpting every armor ridge, scale, face contour, and weapon bevel). Pure RGB normal encoding only, no baked shadows or albedo color.
- BOTTOM-RIGHT (Subject & Foil Mask): Strictly PURE BLACK-AND-WHITE segmentation mask. Foreground hero & protruding props = crisp pure white (#FFFFFF); distant background = pure jet black (#000000).`,

  txt2gb: `Generate a single seamless 2x2 technical G-Buffer contact sheet (aspect ratio 2:3 portrait) of a collectible fantasy trading card character: [Replace with your character, e.g. Astral Valkyrie wearing heavily sculpted dark obsidian-titanium and engraved gold filigree plate armor, holding a crystalline greatsword angled forward toward the camera for dramatic 3D depth, glowing chest gem, dark celestial eclipse sky behind her].

STRICT LAYOUT RULES:
- Exact 2x2 grid splitting the canvas into 4 mathematically equal 50%x50% quadrants.
- EDGE-TO-EDGE seamless quadrants: ZERO margins, ZERO borders, ZERO dividing lines/gutters, ZERO text or labels anywhere.
- PIXEL-PERFECT ALIGNMENT: All 4 quadrants share the exact same camera viewpoint, framing, pose, and silhouette down to every pixel.

EXACT 4 QUADRANTS:
- TOP-LEFT (RGB Albedo): Full-color ultra-detailed collector trading card illustration with sculpted metallic armor plates, crisp bevels, and even studio base illumination.
- TOP-RIGHT (Metric Depth Map): Pure grayscale depth map (near foreground weapon/gauntlet = #FFFFFF, hero armor/face = #C8C8C8, midground = #505050, far sky = #080808). Smooth 3D depth shading, zero color tint.
- BOTTOM-LEFT (Tangent-Space 3D Normal Map): Standard OpenGL tangent-space RGB normal map (#8080FF flat background, crisp cyan/green/pink/violet directional relief on every armor plate, ornament, and facial plane). No albedo color or shadows.
- BOTTOM-RIGHT (Subject & Foil Mask): Crisp pure black-and-white mask (foreground character & weapon = #FFFFFF, distant background = #000000).`,
};

function detectInitialLang() {
  const q = new URLSearchParams(location.search).get('lang');
  if (q && q in I18N) return q;
  try {
    const saved = localStorage.getItem('relight-lang');
    if (saved && saved in I18N) return saved;
    const potebo = localStorage.getItem('potebo-lang');
    if (potebo === 'en') return 'en';
  } catch {}
  return 'zh';
}

let lang = detectInitialLang();
const t = (key) => I18N[lang]?.[key] ?? I18N.zh[key];

const cardEl = document.getElementById('heroCard');
const cardBar = document.getElementById('cardBar');
const statusPill = document.getElementById('statusPill');
const statusText = document.getElementById('statusText');
const gbufThumbImg = document.getElementById('gbufThumbImg');
const gbufThumbWrap = document.getElementById('gbufThumbWrap');
const cardOriginBadge = document.getElementById('cardOriginBadge');
const cardMetaDesc = document.getElementById('cardMetaDesc');
const ambientBg = document.getElementById('ambientBg');
const lightPad = document.getElementById('lightPad');
const lightOrb = document.getElementById('lightOrb');
const flipBackBtn = document.getElementById('flipBackBtn');
const quickFlipLink = document.getElementById('quickFlipLink');
const cycleBackBtn = document.getElementById('cycleBackBtn');
const dockBackDot = document.getElementById('dockBackDot');
const dockBackLabel = document.getElementById('dockBackLabel');

const sliders = {
  depth: { el: document.getElementById('slDepth'), out: document.getElementById('valDepth'), fmt: (v) => Number(v).toFixed(3) },
  normalScale: { el: document.getElementById('slNormal'), out: document.getElementById('valNormal'), fmt: (v) => Number(v).toFixed(2) },
  lightPower: { el: document.getElementById('slLight'), out: document.getElementById('valLight'), fmt: (v) => Number(v).toFixed(2) },
  metallic: { el: document.getElementById('slMetal'), out: document.getElementById('valMetal'), fmt: (v) => Number(v).toFixed(2) },
  foil: { el: document.getElementById('slFoil'), out: document.getElementById('valFoil'), fmt: (v) => Number(v).toFixed(2) },
  etch: { el: document.getElementById('slEtch'), out: document.getElementById('valEtch'), fmt: (v) => Number(v).toFixed(2) },
  shadowStr: { el: document.getElementById('slShadow'), out: document.getElementById('valShadow'), fmt: (v) => Number(v).toFixed(2) },
  tiltMax: { el: document.getElementById('slTilt'), out: document.getElementById('valTilt'), fmt: (v) => `${Math.round(Number(v))}°` },
  reveal: { el: document.getElementById('slReveal'), out: document.getElementById('valReveal'), fmt: (v) => `${Math.round(Number(v) * 100)}%` },
};

let activeCard = CARDS[0];
let customObjectUrl = null;
let customFileName = '';

function revokeCustomObjectUrl() {
  if (customObjectUrl) {
    URL.revokeObjectURL(customObjectUrl);
    customObjectUrl = null;
  }
}
let showingBackState = false;
let isSheetLoading = false;
let currentState = {
  ...CARDS[0].defaults,
  backStyle: 'gemini',
  renderStyle: 'dramatic',
  tiltMax: 28,
  reveal: 1.0,
  debugMode: 'final',
  loupe: false,
  lightMode: 'follow',
  spinMode: 'none',
};

function setSheetLoading(loading) {
  isSheetLoading = loading;
  cardEl.classList.toggle('is-loading', loading);
  updateStatusPill();
}

async function copyTextSafe(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {}
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    ta.style.pointerEvents = 'none';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

let toastTimer = 0;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
}

function updateStatusPill() {
  if (isSheetLoading) {
    statusText.textContent = t('stLoading');
    statusPill.classList.remove('flat-mode');
    return;
  }
  const labels = {
    final: currentState.reveal < 0.05 ? t('stFlat') : t('stFinal'),
    compare: t('stCompare'),
    albedo: 'Q1 · RGB ALBEDO (FLAT 2D)',
    clay: t('stClay'),
    quad: '2×2 G-BUFFER SHEET · RGB / DEPTH / NORMAL / MASK',
    depth: 'Q2 · ANTI-TEAR METRIC DEPTH MAP',
    normal: 'Q3 · OPENGL TANGENT-SPACE 3D NORMAL',
    mask: 'Q4 · SUBJECT & FOIL MATTE MASK',
  };
  statusText.textContent = labels[currentState.debugMode] || labels.final;
  statusPill.classList.toggle('flat-mode', currentState.debugMode === 'albedo' || currentState.reveal < 0.05);
}

function syncFlipButtons(showingBack) {
  showingBackState = showingBack;
  flipBackBtn.classList.toggle('active', showingBack);
  flipBackBtn.textContent = showingBack ? t('btnFlipFront') : t('btnFlipBack');
  if (quickFlipLink) quickFlipLink.textContent = showingBack ? t('linkFlipFront') : t('linkFlipBack');
}

function syncDockBackPill() {
  const meta = BACK_STYLES.find((b) => b.key === currentState.backStyle) || BACK_STYLES[0];
  dockBackDot.style.background = meta.dot;
  dockBackLabel.textContent = `${t('dockBackPrefix')}: ${t('backShort')[meta.key]}`;
}

function renderCardBar() {
  cardBar.innerHTML = '';
  for (const card of CARDS) {
    const btn = document.createElement('button');
    btn.className = `card-chip ${!customObjectUrl && card.id === activeCard.id ? 'active' : ''}`;
    btn.dataset.id = card.id;
    btn.innerHTML = `<span>${card.name[lang]}</span><span class="chip-tag">${card.tag[lang]}</span>`;
    btn.addEventListener('click', () => selectCard(card));
    cardBar.appendChild(btn);
  }
}

function syncCardMetaText() {
  if (customObjectUrl) {
    cardOriginBadge.textContent = t('tCustomBadge')(customFileName.slice(0, 18));
    cardMetaDesc.textContent = t('tCustomDesc');
  } else {
    cardOriginBadge.textContent = activeCard.originBadge[lang];
    cardMetaDesc.textContent = activeCard.metaDesc[lang];
  }
}

function applyLanguage(newLang) {
  lang = newLang in I18N ? newLang : 'zh';
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
  document.title = t('pageTitle');
  try { localStorage.setItem('relight-lang', lang); } catch {}

  document.querySelectorAll('#langSwitch .lang-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.lang === lang);
  });
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    const val = t(key);
    if (typeof val === 'string') el.textContent = val;
  });

  renderCardBar();
  syncCardMetaText();
  syncFlipButtons(showingBackState);
  syncDockBackPill();
  updateStatusPill();
  renderPromptTab();
}

function syncUIAndCard() {
  cardEl.setParams({
    depth: currentState.depth,
    normalScale: currentState.normalScale,
    lightPower: currentState.lightPower,
    metallic: currentState.metallic,
    shadowStr: currentState.shadowStr,
    foil: currentState.foil,
    foilMode: currentState.foilMode,
    etch: currentState.etch,
    renderStyle: currentState.renderStyle,
    backStyle: currentState.backStyle,
    lightColor: currentState.lightColor,
    rimColor: currentState.rimColor,
    tiltMax: currentState.tiltMax,
    reveal: currentState.reveal,
    debugMode: currentState.debugMode,
    loupe: currentState.loupe,
    spinMode: currentState.spinMode,
  });

  for (const [key, s] of Object.entries(sliders)) {
    s.el.value = currentState[key];
    s.out.textContent = s.fmt(currentState[key]);
  }

  document.querySelectorAll('#foilGrid .foil-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.foil === currentState.foilMode);
  });
  document.querySelectorAll('#renderStyleGroup .seg-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.rstyle === currentState.renderStyle);
  });
  document.querySelectorAll('#backGrid .back-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.back === currentState.backStyle);
  });
  document.querySelectorAll('#debugGroup .dock-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.debug === currentState.debugMode);
  });
  document.querySelectorAll('#lightSwatches .swatch').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.key === currentState.lightColor && btn.dataset.rim === currentState.rimColor);
  });
  document.getElementById('autoFloatBtn').classList.toggle('active', currentState.spinMode === 'float');
  document.getElementById('turntableBtn').classList.toggle('active', currentState.spinMode === 'turntable');
  document.getElementById('loupeBtn').classList.toggle('active', currentState.loupe);

  syncDockBackPill();

  ambientBg.style.background = `
    radial-gradient(circle at 46% 48%, ${currentState.rimColor}28, transparent 46%),
    radial-gradient(circle at 58% 36%, ${currentState.lightColor}1c, transparent 38%),
    radial-gradient(circle at 50% 100%, rgba(16, 22, 42, 0.92), #05070d 72%)
  `;
  updateStatusPill();
}

function selectCard(card) {
  activeCard = card;
  revokeCustomObjectUrl();
  customFileName = '';
  cardEl.stopAwakenReveal();
  cardEl.setParams({ autoSmooth: false });
  setSheetLoading(true);
  cardEl.loadSheet(card.src, { autoSmooth: false }).catch(() => {});
  gbufThumbImg.src = card.src;
  syncCardMetaText();

  currentState = {
    ...currentState,
    ...card.defaults,
    renderStyle: currentState.renderStyle,
    reveal: 1.0,
    debugMode: 'final',
  };
  document.querySelectorAll('.card-chip').forEach((c) => c.classList.toggle('active', c.dataset.id === card.id));
  syncUIAndCard();
}

// Language switcher buttons
document.querySelectorAll('#langSwitch .lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

// Wire sliders
for (const [key, s] of Object.entries(sliders)) {
  s.el.addEventListener('input', () => {
    cardEl.stopAwakenReveal();
    currentState[key] = Number(s.el.value);
    s.out.textContent = s.fmt(currentState[key]);
    cardEl.setParams({ [key]: currentState[key] });
    if (key === 'reveal') updateStatusPill();
  });
}

// Foil buttons
document.querySelectorAll('#foilGrid .foil-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const nextFoil = btn.dataset.foil;
    currentState.foilMode = nextFoil;
    if (nextFoil === 'etch' && currentState.etch < 0.05) {
      currentState.etch = 0.38;
    } else if (nextFoil !== 'etch' && activeCard.defaults.foilMode !== 'etch') {
      currentState.etch = 0.0;
    }
    syncUIAndCard();
  });
});

// Render style buttons (Dramatic TCG vs Fine-Art Portrait)
document.querySelectorAll('#renderStyleGroup .seg-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    currentState.renderStyle = btn.dataset.rstyle;
    syncUIAndCard();
  });
});

// Debug channel dock
document.querySelectorAll('#debugGroup .dock-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    cardEl.stopAwakenReveal();
    currentState.debugMode = btn.dataset.debug;
    if (currentState.debugMode !== 'albedo' && currentState.reveal < 0.05) {
      currentState.reveal = 1.0;
    }
    syncUIAndCard();
  });
});

gbufThumbWrap.addEventListener('click', () => {
  currentState.debugMode = currentState.debugMode === 'quad' ? 'final' : 'quad';
  syncUIAndCard();
});

// Flip & Card Back Switching (Right Panel + Prominent Bottom Dock Button)
function toggleFlipBack() {
  cardEl.stopAwakenReveal();
  currentState.spinMode = 'none';
  if (currentState.debugMode === 'albedo' || currentState.debugMode === 'quad' || currentState.debugMode === 'compare') {
    currentState.debugMode = 'final';
  }
  const showingBack = cardEl.flip();
  if (showingBack) currentState.loupe = false;
  syncFlipButtons(showingBack);
  syncUIAndCard();
}

function selectBackStyle(styleKey) {
  cardEl.stopAwakenReveal();
  currentState.spinMode = 'none';
  currentState.loupe = false;
  if (currentState.debugMode === 'albedo' || currentState.debugMode === 'quad' || currentState.debugMode === 'compare') {
    currentState.debugMode = 'final';
  }
  currentState.backStyle = styleKey;
  cardEl.setBackStyle(styleKey);
  cardEl.showBack();
  syncFlipButtons(true);
  syncUIAndCard();
  const meta = BACK_STYLES.find((b) => b.key === styleKey) || BACK_STYLES[0];
  showToast(t('tBackSwitched')(t(meta.i18nKey)));
}

flipBackBtn.addEventListener('click', toggleFlipBack);
quickFlipLink?.addEventListener('click', toggleFlipBack);

cycleBackBtn.addEventListener('click', () => {
  const idx = BACK_STYLES.findIndex((b) => b.key === currentState.backStyle);
  const next = BACK_STYLES[(idx + 1) % BACK_STYLES.length];
  selectBackStyle(next.key);
});

document.querySelectorAll('#backGrid .back-btn').forEach((btn) => {
  btn.addEventListener('click', () => selectBackStyle(btn.dataset.back));
});

document.getElementById('turntableBtn').addEventListener('click', () => {
  cardEl.stopAwakenReveal();
  currentState.spinMode = currentState.spinMode === 'turntable' ? 'none' : 'turntable';
  if (currentState.spinMode === 'turntable') syncFlipButtons(false);
  syncUIAndCard();
});

document.getElementById('autoFloatBtn').addEventListener('click', () => {
  cardEl.stopAwakenReveal();
  currentState.spinMode = currentState.spinMode === 'float' ? 'none' : 'float';
  syncUIAndCard();
});

function toggleStudioLoupe() {
  cardEl.stopAwakenReveal();
  currentState.loupe = !currentState.loupe;
  if (currentState.loupe) {
    if (showingBackState) {
      cardEl.showFront();
      syncFlipButtons(false);
    }
    if (currentState.debugMode === 'quad') currentState.debugMode = 'final';
  }
  syncUIAndCard();
  showToast(currentState.loupe ? t('tLoupeOn') : t('tLoupeOff'));
}

document.getElementById('loupeBtn').addEventListener('click', toggleStudioLoupe);

cardEl.addEventListener('viewreset', () => {
  syncFlipButtons(false);
  showToast(t('tResetView'));
});

cardEl.addEventListener('facechange', (e) => {
  syncFlipButtons(Boolean(e.detail?.showingBack));
});

cardEl.addEventListener('load', () => {
  setSheetLoading(false);
});

cardEl.addEventListener('error', () => {
  setSheetLoading(false);
  showToast(t('tLoadErr'));
});

// Viral 2D -> 3D Awakening Sequence
let viralStatusTimer = 0;
document.getElementById('playViralBtn').addEventListener('click', () => {
  currentState.debugMode = 'final';
  currentState.reveal = 1.0;
  syncFlipButtons(false);
  syncUIAndCard();
  statusText.textContent = t('stViralHold');
  statusPill.classList.add('flat-mode');
  cardEl.playAwakenReveal({ holdFlatMs: 1500, sweepMs: 1150, showcaseTilt: true });
  clearTimeout(viralStatusTimer);
  viralStatusTimer = setTimeout(() => {
    statusText.textContent = t('stViralAwake');
    statusPill.classList.remove('flat-mode');
  }, 1550);
});

// Spotlight Rig Modes & Interactive 2D Orb Pad
let orbitRaf = 0;
function updateOrbVisual(lx, ly) {
  const px = 50 + (lx / 1.8) * 42;
  const py = 50 - (ly / 1.8) * 42;
  lightOrb.style.left = `${Math.max(8, Math.min(92, px))}%`;
  lightOrb.style.top = `${Math.max(8, Math.min(92, py))}%`;
}

function setLightMode(mode) {
  currentState.lightMode = mode;
  document.querySelectorAll('#lightModeGroup .seg-btn').forEach((b) => b.classList.toggle('active', b.dataset.lmode === mode));
  cancelAnimationFrame(orbitRaf);

  if (mode === 'follow') {
    cardEl.setLightPosition(0.45, 0.55, 1.25, false);
  } else if (mode === 'orbit') {
    const start = performance.now();
    const spin = (now) => {
      if (currentState.lightMode !== 'orbit') return;
      const a = (now - start) * 0.0018;
      const lx = Math.cos(a) * 1.45;
      const ly = Math.sin(a * 0.85) * 1.25;
      cardEl.setLightPosition(lx, ly, 1.18, true);
      updateOrbVisual(lx, ly);
      orbitRaf = requestAnimationFrame(spin);
    };
    orbitRaf = requestAnimationFrame(spin);
  }
}

document.querySelectorAll('#lightModeGroup .seg-btn').forEach((b) => {
  b.addEventListener('click', () => setLightMode(b.dataset.lmode));
});

let draggingPad = false;
function handlePadPointer(e) {
  const r = lightPad.getBoundingClientRect();
  const nx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
  const ny = Math.max(-1, Math.min(1, -(((e.clientY - r.top) / r.height) * 2 - 1)));
  if (currentState.lightMode !== 'manual') setLightMode('manual');
  cardEl.setLightPosition(nx * 1.75, ny * 1.75, 1.18, true);
  updateOrbVisual(nx * 1.75, ny * 1.75);
}

lightPad.addEventListener('pointerdown', (e) => {
  draggingPad = true;
  lightPad.setPointerCapture(e.pointerId);
  handlePadPointer(e);
});
lightPad.addEventListener('pointermove', (e) => { if (draggingPad) handlePadPointer(e); });
lightPad.addEventListener('pointerup', () => { draggingPad = false; });

document.querySelectorAll('#lightSwatches .swatch').forEach((btn) => {
  btn.addEventListener('click', () => {
    currentState.lightColor = btn.dataset.key;
    currentState.rimColor = btn.dataset.rim;
    syncUIAndCard();
  });
});

document.getElementById('toggleInspector').addEventListener('click', (e) => {
  const ins = document.getElementById('inspector');
  ins.classList.toggle('collapsed');
  e.currentTarget.textContent = ins.classList.contains('collapsed') ? '▸' : '▾';
});

document.getElementById('gyroBtn').addEventListener('click', async () => {
  try {
    const ok = await cardEl.requestGyro();
    showToast(ok ? t('tGyroOk') : t('tGyroDeny'));
  } catch {
    showToast(t('tGyroUnsupported'));
  }
});

document.getElementById('resetBtn').addEventListener('click', () => {
  currentState = {
    ...currentState,
    ...activeCard.defaults,
    backStyle: 'gemini',
    renderStyle: 'dramatic',
    tiltMax: 28,
    reveal: 1.0,
    debugMode: 'final',
    loupe: false,
    spinMode: 'none',
  };
  cardEl.resetView();
  syncFlipButtons(false);
  setLightMode('follow');
  syncUIAndCard();
  showToast(t('tResetAll'));
});

async function handleUploadedSheet(file) {
  if (!file || !file.type.startsWith('image/')) {
    showToast(t('tUploadBad'));
    return;
  }
  const nextUrl = URL.createObjectURL(file);
  setSheetLoading(true);
  try {
    const applied = await cardEl.loadSheet(nextUrl, { autoSmooth: true });
    if (!applied) {
      URL.revokeObjectURL(nextUrl);
      return;
    }
  } catch {
    URL.revokeObjectURL(nextUrl);
    return;
  }
  revokeCustomObjectUrl();
  customObjectUrl = nextUrl;
  customFileName = file.name;
  gbufThumbImg.src = nextUrl;
  syncCardMetaText();
  document.querySelectorAll('.card-chip').forEach((c) => c.classList.remove('active'));
  currentState.debugMode = 'final';
  currentState.reveal = 1.0;
  syncUIAndCard();
  showToast(t('tUploadOk'));
}

document.getElementById('fileInput').addEventListener('change', (e) => {
  if (e.target.files?.[0]) handleUploadedSheet(e.target.files[0]);
});

const dropOverlay = document.getElementById('dropOverlay');
let dragCounter = 0;
window.addEventListener('dragenter', (e) => {
  e.preventDefault();
  dragCounter++;
  dropOverlay.classList.remove('hidden');
});
window.addEventListener('dragover', (e) => e.preventDefault());
window.addEventListener('dragleave', (e) => {
  e.preventDefault();
  dragCounter = Math.max(0, dragCounter - 1);
  if (dragCounter === 0) dropOverlay.classList.add('hidden');
});
window.addEventListener('drop', (e) => {
  e.preventDefault();
  dragCounter = 0;
  dropOverlay.classList.add('hidden');
  const file = e.dataTransfer?.files?.[0];
  if (file) handleUploadedSheet(file);
});

document.querySelectorAll('[data-close]').forEach((btn) => {
  btn.addEventListener('click', () => document.getElementById(btn.dataset.close).classList.add('hidden'));
});
document.querySelectorAll('.modal-backdrop').forEach((bg) => {
  bg.addEventListener('click', (e) => { if (e.target === bg) bg.classList.add('hidden'); });
});

let activePromptTab = 'img2gb';
function renderPromptTab() {
  document.getElementById('promptText').textContent = BANANA_PROMPTS[activePromptTab];
  document.getElementById('promptLabel').textContent = activePromptTab === 'img2gb' ? t('prLblImg') : t('prLblTxt');
  document.querySelectorAll('#promptTabs .tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.ptab === activePromptTab));
}

document.getElementById('openPromptBtn').addEventListener('click', () => {
  renderPromptTab();
  document.getElementById('promptModal').classList.remove('hidden');
});
document.querySelectorAll('#promptTabs .tab-btn').forEach((b) => {
  b.addEventListener('click', () => {
    activePromptTab = b.dataset.ptab;
    renderPromptTab();
  });
});
document.getElementById('copyPromptBtn').addEventListener('click', async () => {
  const ok = await copyTextSafe(BANANA_PROMPTS[activePromptTab]);
  showToast(ok ? t('tCopiedPrompt') : t('tCopyFail'));
});

function buildSnippet(srcUrl) {
  const extraAttrs = [];
  if (currentState.renderStyle === 'fineart') extraAttrs.push('  render-style="fineart"');
  if (customObjectUrl) extraAttrs.push('  auto-smooth');
  const extraBlock = extraAttrs.length ? `\n${extraAttrs.join('\n')}` : '';
  return `${t('expComment1')}
<script type="module" src="./relight-card.js"></script>

${t('expComment2')}
<relight-card
  src="${srcUrl}"
  depth="${currentState.depth.toFixed(3)}"
  normal-scale="${currentState.normalScale.toFixed(2)}"
  light-intensity="${currentState.lightPower.toFixed(2)}"
  light-color="${currentState.lightColor}"
  rim-color="${currentState.rimColor}"
  metallic="${currentState.metallic.toFixed(2)}"
  shadow="${currentState.shadowStr.toFixed(2)}"
  foil="${currentState.foil.toFixed(2)}"
  etch="${currentState.etch.toFixed(2)}"
  foil-mode="${currentState.foilMode}"
  back-style="${currentState.backStyle}"${extraBlock}
  tilt-max="${Math.round(currentState.tiltMax)}"
  gyro
  style="width: 360px;"
></relight-card>`;
}

document.getElementById('exportBtn').addEventListener('click', () => {
  const displaySrc = customObjectUrl ? './your_gbuffer_2x2.png' : `./assets/${activeCard.id}/gbuffer_2x2.png`;
  document.getElementById('exportSnippet').textContent = buildSnippet(displaySrc);
  document.getElementById('exportModal').classList.remove('hidden');
});

document.getElementById('copySnippetBtn').addEventListener('click', async () => {
  const ok = await copyTextSafe(document.getElementById('exportSnippet').textContent);
  showToast(ok ? t('tCopiedCode') : t('tCopyFail'));
});

function triggerDownload(filename, content, mime = 'text/html;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function imageUrlToDataUrl(url) {
  if (url.startsWith('data:')) return url;
  const resp = await fetch(url);
  const blob = await resp.blob();
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = reject;
    r.readAsDataURL(blob);
  });
}

document.getElementById('downloadComponentBtn').addEventListener('click', async () => {
  const jsSource = await (await fetch('../src/relight-card.js?v=20261211h')).text();
  triggerDownload('relight-card.js', jsSource, 'text/javascript;charset=utf-8');
  showToast(t('tDlJs'));
});

document.getElementById('downloadStandaloneBtn').addEventListener('click', async () => {
  showToast(t('tDlHtmlStart'));
  const [jsSource, sheetDataUrl] = await Promise.all([
    fetch('../src/relight-card.js?v=20261211h').then((r) => r.text()),
    imageUrlToDataUrl(customObjectUrl || activeCard.src),
  ]);
  const safeJs = jsSource.replace(/<\/script>/gi, '<\\/script>');
  const customBase = customFileName.replace(/\.[^.]+$/, '').trim();
  const customSlug = customBase.toLowerCase().replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '') || 'custom';
  const cardTitle = customObjectUrl ? (customBase || 'Custom 2×2 Card') : activeCard.name[lang];
  const cardSlug = customObjectUrl ? customSlug : activeCard.id;
  const extraAttrs = [];
  if (currentState.renderStyle === 'fineart') extraAttrs.push('      render-style="fineart"');
  if (customObjectUrl) extraAttrs.push('      auto-smooth');
  const extraBlock = extraAttrs.length ? `\n${extraAttrs.join('\n')}` : '';

  const standaloneHtml = `<!DOCTYPE html>
<html lang="${lang === 'zh' ? 'zh-CN' : lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${cardTitle} · Relight 3D Holo Card</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: radial-gradient(circle at 50% 45%, ${currentState.rimColor}22, #05070e 65%);
      font-family: -apple-system, BlinkMacSystemFont, sans-serif;
      color: #e6f0ff;
      padding: 24px;
    }
    .wrap { display: flex; flex-direction: column; align-items: center; gap: 18px; }
    relight-card { width: min(380px, 88vw); }
    .bar { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; }
    button {
      padding: 8px 16px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.16);
      background: rgba(255,255,255,0.08); color: #fff; font-size: 12.5px; cursor: pointer;
    }
    button:hover { background: rgba(99,216,255,0.22); }
  </style>
</head>
<body>
  <div class="wrap">
    <relight-card
      id="card"
      src="${sheetDataUrl}"
      depth="${currentState.depth.toFixed(3)}"
      normal-scale="${currentState.normalScale.toFixed(2)}"
      light-intensity="${currentState.lightPower.toFixed(2)}"
      light-color="${currentState.lightColor}"
      rim-color="${currentState.rimColor}"
      metallic="${currentState.metallic.toFixed(2)}"
      shadow="${currentState.shadowStr.toFixed(2)}"
      foil="${currentState.foil.toFixed(2)}"
      etch="${currentState.etch.toFixed(2)}"
      foil-mode="${currentState.foilMode}"
      back-style="${currentState.backStyle}"${extraBlock}
      tilt-max="${Math.round(currentState.tiltMax)}"
      gyro
    ></relight-card>
    <div class="bar">
      <button onclick="document.getElementById('card').playAwakenReveal()">${t('btnViral')}</button>
      <button onclick="document.getElementById('card').toggleLoupe()">${t('btnLoupe')}</button>
      <button onclick="document.getElementById('card').flip()">↻ ${t('btnFlipBack')}</button>
      <button onclick="const c=document.getElementById('card'); c.cycleBackStyle(); c.showBack();">❖ ${t('dockBackPrefix')}</button>
      <button onclick="const c=document.getElementById('card'); c.setParams({spinMode: c.getAttribute('data-spin')==='1'?'none':'turntable'}); c.setAttribute('data-spin', c.getAttribute('data-spin')==='1'?'0':'1');">${t('btnTurntable')}</button>
      <button onclick="document.getElementById('card').requestGyro()">${t('btnGyro')}</button>
    </div>
  </div>
  <script type="module">
${safeJs}
  </script>
</body>
</html>`;
  const fname = `relight-card-${cardSlug}.html`;
  triggerDownload(fname, standaloneHtml);
  showToast(t('tDlHtmlDone')(fname));
});

// Keyboard shortcuts: Escape closes modals; Space/F/R/1-4 control the stage
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-backdrop:not(.hidden)').forEach((m) => m.classList.add('hidden'));
    return;
  }
  const modalOpen = Boolean(document.querySelector('.modal-backdrop:not(.hidden)'));
  const tag = document.activeElement?.tagName;
  if (modalOpen || e.metaKey || e.ctrlKey || e.altKey || tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
    return;
  }
  const onCard = e.target === cardEl;
  if (e.code === 'Space') {
    e.preventDefault();
    document.getElementById('playViralBtn').click();
  } else if ((e.key === 'f' || e.key === 'F') && !onCard) {
    e.preventDefault();
    toggleFlipBack();
  } else if ((e.key === 'l' || e.key === 'L') && !onCard) {
    e.preventDefault();
    toggleStudioLoupe();
  } else if ((e.key === 'r' || e.key === 'R') && !onCard) {
    e.preventDefault();
    cardEl.resetView();
    syncFlipButtons(false);
    showToast(t('tResetView'));
  } else if (e.key >= '1' && e.key <= '4') {
    const idx = Number(e.key) - 1;
    if (CARDS[idx]) selectCard(CARDS[idx]);
  }
});

// Auto-collapse inspector on compact mobile screens so the 3D card has full stage space
if (window.innerWidth <= 960) {
  const ins = document.getElementById('inspector');
  const toggleBtn = document.getElementById('toggleInspector');
  ins.classList.add('collapsed');
  toggleBtn.textContent = '▸';
}

// Initialize language & studio UI
applyLanguage(lang);
syncUIAndCard();
