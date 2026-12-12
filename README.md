# Relight Card Studio — Antigravity Plugin

将 `banana-relight-card`（零依赖 WebGL 裸眼 3D 全息闪卡引擎）与 `relight-card-studio-workflow`（端到端制卡、超清原画嫁接、专属双面卡背与单文件离线打包工作流）整合为一个即装即用的 **Antigravity Plugin**，支持 Windows / macOS / Linux 跨平台复用。

## 包含内容

- **`skills/banana-relight-card`**：单图 `2×2` G-Buffer 提示词手册、`process-gbuffer.mjs` 自动对齐与边缘防撕裂校准工具、零依赖 `<relight-card>` Web 组件及官方 3D 物理打光台 Demo。
- **`skills/relight-card-studio-workflow`**：一键端到端制卡 SOP、跨平台 Node 静态预览服 `serve-dir.mjs`、专属双面打光台与单文件离线 HTML 打包器 `build-card-project.mjs`。

## 在其他电脑上的 Antigravity 安装方法

### 方式 A：通过 Git 一键克隆安装（推荐，支持随时 `git pull` 更新）
- **Windows (PowerShell)**：
  ```powershell
  git clone https://github.com/fourlinkgit/relight-card-studio.git "$env:USERPROFILE\.gemini\config\plugins\relight-card-studio"
  cd "$env:USERPROFILE\.gemini\config\plugins\relight-card-studio\skills\banana-relight-card"
  npm.cmd install
  ```
- **macOS / Linux**：
  ```bash
  git clone https://github.com/fourlinkgit/relight-card-studio.git ~/.gemini/config/plugins/relight-card-studio
  cd ~/.gemini/config/plugins/relight-card-studio/skills/banana-relight-card
  npm install
  ```

### 方式 B：直接下载 ZIP 解压
将整个 `relight-card-studio/` 文件夹解压（或拷贝）到目标电脑的 Antigravity 全局插件目录：

- **Windows**：`C:\Users\<用户名>\.gemini\config\plugins\relight-card-studio\`
- **macOS / Linux**：`~/.gemini/config/plugins/relight-card-studio/`

> 也可直接放到某个项目的 `<项目根目录>/.agents/plugins/relight-card-studio/` 供项目内团队共享。

### 使用方式
安装完成后重启或新建 Antigravity 对话即可自动加载本插件（可在设置 → Customizations / Plugins 中随时一键启停）。上传 1 张正面卡牌图（或正面 + 卡背 2 张图），发送：

> **「用这两张图片为我制作一张裸眼 3D 全息闪卡并在浏览器打开预览」**

## 开源致谢
本插件内置的 `skills/banana-relight-card` 基于开源项目 [BlacksoilShi/banana-relight-card](https://github.com/BlacksoilShi/banana-relight-card)（MIT License），完整保留其原始 `LICENSE` 与版权声明。
