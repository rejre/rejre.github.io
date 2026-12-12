# 风物志 · DESIGN.md

节气风物志（cnre.ccwu.cc）的设计令牌单一事实源。格式采用 Google Labs `design.md` alpha 规范
（github.com/google-labs-code/design.md，docs/spec.md）；因本站为 Jekyll/GitHub Pages，
令牌用规范允许的交错 YAML 块承载、不写 YAML front matter，以免被 Jekyll 当页面渲染，
保证本文件在 https://cnre.ccwu.cc/DESIGN.md 原样发布。

令牌真值以线上仓库 `rejre/rejre.github.io` 现行 `index.html` 内嵌 CSS 为准
（2026-12-12 逐项对账）。改站前先读本文件；令牌变更须同步改线上 CSS 与本文件，
两边不一致时以线上 CSS 为准并回补本文件。

```yaml
version: alpha
name: 风物志 Fengwuzhi
description: 随二十四节气换肤的生活方式手记站；纸感、暖中性、留白，商标原图常驻。
```

## Overview

- 定位：生活方式手记——治愈美食、居家质感、远方风光；非财经/AI 线。
- 气质：侘寂 / 有机现代主义 / Japandi。暖中性（米白、原木、石材灰、陶土）、
  明亮自然光、极简构图与负空间、可见材质纹理（木/石/亚麻），图片上不加装饰文字。
- 节气引擎：页面气质随二十四节气切换——四季 accent 与纸纹颗粒（grain）由 JS 按季注入
  `--season-accent` / `--grain`，首屏图随节气更换。
- 商标铁律（站长定版）：商标永远留下。首屏商标牌与页脚常驻商标原图
  （`assets/logo-trim.png`），任何改版不得撤下、替换、改绘或给商标加框；
  页眉图标为站长供图去底版 `assets/header-icon-v5.png`，54×54px 全幅不裁切。
- 比例焊点：全站像素值已于 2026-11-30 按站长屏幕实际比例焊成 ×0.75
  （内容宽 1560→1170px）；1px 发丝线与媒体查询条件豁免。新写数值直接按焊后刻度，
  不要再乘 0.75，也不要按未焊的设计稿数值写。
- 裁决层级：本文件令牌（L0）> better-* 技能家族（L1）> taste_design_award（L2）
  > modern-web-guidance 等外部参考（L3）。冲突时上层优先。

## Colors

线上 `:root` 令牌（index.html 内嵌 CSS，2026-12-12 对账）：

- **paper (#FFFFFF)**：页面底色。注意：早期设计稿记 #F4EFE6，线上现行值为 #FFFFFF，
  四季注入的 paper 亦均为 #FFFFFF，以线上为准。
- **ink (#2B2A28)**：正文与标题墨色。
- **clay (#B5704F)**：陶土，栏目色之一；同时是秋季 accent。
- **wood (#A08462)**：原木，栏目色之一。
- **moss (#6F7D5C)**：苔绿，栏目色之一。
- **mist (#E6DFD2)**：雾米，页脚底色与浅色块面。
- **season-accent**：随季注入——春 #8FA07A、夏 #7A9A8C、秋 #B5704F、冬 #7C766E
  （CSS 默认值即冬值 #7C766E）。用于选区、焦点环、标签、链接 hover 等强调位。
- **seal (#B8432F)**：朱砂印章色，首屏商标牌印章块专用。
- 辅助实测值：页脚内 paper 变体 #EFEAE2、图注奶油字 #F7F2E7、
  滚动条滑块 #C9BFA9、次级焦点环 #9C6B4E。

```yaml
colors:
  paper: "#FFFFFF"
  ink: "#2B2A28"
  clay: "#B5704F"
  wood: "#A08462"
  moss: "#6F7D5C"
  mist: "#E6DFD2"
  seal: "#B8432F"
  footer-paper: "#EFEAE2"
  caption-cream: "#F7F2E7"
  scrollbar-thumb: "#C9BFA9"
  focus-brown: "#9C6B4E"
  season:
    spring-accent: "#8FA07A"
    summer-accent: "#7A9A8C"
    autumn-accent: "#B5704F"
    winter-accent: "#7C766E"
```

栏目色使用约束：首页配图不用陶器/陶土物品，改现代高级物品或宫廷级瓷器盛食物；
玻璃拟态、AI 蓝紫渐变与纸感路线冲突，不采。

## Typography

- 衬线 `--serif`："Noto Serif SC","Songti SC","STSong",serif——标题、竖排字、印章字。
  自托管子集 `assets/fonts/fengwuzhi-serif-700.woff2`（700）。
- 无衬线 `--sans`："Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif——正文。
  自托管子集 `assets/fonts/fengwuzhi-sans-400.woff2`（400）。
- 正文：12px / 行高 1.85（焊后刻度，勿按常规 16px 改）。
- 首屏竖排标题：衬线 700，clamp(18px,4.4vh,27px)，行高 1.14，字距 .18em，writing-mode:vertical-rl。
- 章节标题 h2：衬线，clamp 约 16.5px–27px（各区略有差异，以线上 CSS 为准）。
- 眉题/标签：9.8px，字距 .2em–.3em，season-accent 色。

```yaml
typography:
  body:
    fontFamily: '"Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif'
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.85
  hero-title-vertical:
    fontFamily: '"Noto Serif SC","Songti SC","STSong",serif'
    fontSize: 27px
    fontWeight: 700
    lineHeight: 1.14
    letterSpacing: 0.18em
  headline:
    fontFamily: '"Noto Serif SC","Songti SC","STSong",serif'
    fontSize: 27px
    fontWeight: 700
  label:
    fontFamily: '"Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif'
    fontSize: 9.8px
    fontWeight: 400
    letterSpacing: 0.24em
  seal:
    fontFamily: '"Noto Serif SC","Songti SC","STSong",serif'
    fontSize: 11.2px
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: 0.05em
```

注：hero-title 与 headline 线上为 clamp 流体字号，令牌记上限值，流体公式见正文与线上 CSS。

## Layout

- 版心：max-width 1170px，左右 padding clamp(13.5px,5vw,54px)，居中。
- 首屏定版（不得擅改）：高度 `calc((100svh - 48px)*.4)`；
  ≤1200px 时 `calc((100svh - 48px)*.3)`；首屏图 object-position: center 26%。
  商标牌横排构图：商标原图在左、竖排「风物志」、英文行、朱砂印章列。
  首屏含节气起止日期硬事实行。
- 断点（线上实测）：1200px、1080px、860px、640px，另 max-height:450px 与 print。
  同站响应式，不做独立移动站。
- 首页定版：本季精选左一右二对称、左文下不留空白；栏目入口行不横滑、居中一眼看全；
  栏目卡封面按北京时间 0 点/12 点半天轮换（index.html 与 en/index.html 的 POOLS，
  新文章封面须手动加入两处池子）；本季精选由 Liquid 按日期倒序自动取最新三篇，
  新文自动居首。
- 旧路径 /posts/*.html 全保留，不产生 404。

```yaml
spacing:
  container-max: 1170px
  page-padding-x: 54px
  page-padding-x-min: 13.5px
  hero-height-ratio: 0.4
  hero-height-ratio-narrow: 0.3
  header-icon: 54px
```

## Elevation & Depth

- 深度靠色面分层与纸纹，不靠重阴影。唯一阴影令牌：
  `--shadow: 0 15px 45px rgba(43,42,40,.08)`。
- 纸纹颗粒：SVG feTurbulence 噪点层，mix-blend-mode:multiply，
  opacity = `--grain`（春 .03 / 夏 .02 / 秋 .04 / 冬 .05，CSS 默认 .05），
  切换时 opacity .8s ease 过渡。
- 页脚：mist 底色，内层 paper 变体 #EFEAE2。

## Shapes

- 圆角刻度极克制：全站主圆角 1.5px（线上出现 22 处）；圆形元素 50%；
  胶囊 chip 为大圆角（线上 749.2px，历史焊值，等效 full）。
- 焦点环：1.5px solid season-accent，offset 2.2px（次级 2px #9C6B4E）。

```yaml
rounded:
  sm: 1.5px
  md: 1.5px
  full: 749.2px
```

## Motion & Micro-interaction

- 缓动令牌 `--ease: cubic-bezier(.77,0,.18,1)`，用于墨晕转场（clip-path .7s）
  与入场 transform .65s。
- 节气切换：background-color .8s ease、纸纹 opacity .8s ease。
- 导航：background-color/box-shadow .4s；链接下划线 transform .35s ease。
- 微交互：background-color/color/border-color .25s。
- 尊重 prefers-reduced-motion（线上已有媒体查询压动画时长）；
  页面切换过渡与墨晕转场二选一裁决，不叠加两套转场。

```yaml
motion:
  state-change:
    duration: 250ms
    delay: 0ms
    timingFunction: ease
  nav:
    duration: 400ms
    delay: 0ms
    timingFunction: ease
  ink-transition:
    duration: 700ms
    delay: 0ms
    timingFunction: cubic-bezier(.77,0,.18,1)
  season-shift:
    duration: 800ms
    delay: 0ms
    timingFunction: ease
```

## Voice & Content Strategy

- 文案铁律：不得代站长编造个人经历、地点、日期、感受；第一人称位置留「待站长补写」
  （站长点名代写为例外）。文章与标题由 Muse 写并发布，标题避大白话。
- 文章页不套 better-ui 打磨，除非站长点名。
- 选物栏目只写选品眼光与图上信息，不编使用体验；无购买链接时页底明示，
  合作按《合作与披露》标注。
- 素材只用 Unsplash/Pexels/Pixabay 或站长自有照片/频道帧，逐张记 assets/CREDITS.md，
  统一暖调低饱和；AI 图不冒充实拍。
- 正文图片用绝对路径 /assets/...；封面不重复进正文（版式自动渲染）；
  图片换版必须换新文件名（同路径有 7 天缓存）。

## Components

- **nav**：fixed 顶栏，padding 7.5px clamp(13.5px,4vw,40.5px)，
  滚动后 color-mix(in srgb, paper 88%, transparent) 底。
- **brand**：页眉图标 54×54px（header-icon-v5.png，透明底、全幅不裁切）
  + 两行「风物志 / FENGWUZHI」字块，brand 区 min-height 54px、gap 12px。
- **hero-plaque**：横排商标牌，商标原图 logo-trim.png + 竖排标题 + 英文行
  + 朱砂印章（21×21px，#B8432F，圆角 1.5px，内字竖排衬线 700 白字）。
- **footer**：mist 底，商标原图常驻，含 YouTube「最新一集」卡
  （cron 每 3 小时跟最新公开视频自动换卡，中英文首页同步）。
- **chip**：胶囊标签，大圆角，season-accent 描边/底。

```yaml
components:
  nav:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: 7.5px
  hero-seal:
    backgroundColor: "{colors.seal}"
    textColor: "#FFFFFF"
    rounded: "{rounded.sm}"
    width: 21px
    height: 21px
  header-icon:
    width: 54px
    height: 54px
  footer:
    backgroundColor: "{colors.mist}"
    textColor: "{colors.ink}"
```

## Do's and Don'ts

- Do 改站前先读本文件，数值从令牌取；交付前 curl 线上核验，不凭本地文件判断。
- Do 新文章封面加入中英文首页 POOLS 轮换池；正文图逐张 curl 验 src。
- Do 新栏目页从模板建时，语言切换链与三条 hreflang 改指新栏目自身路径。
- Don't 撤下、替换、改绘或框住商标原图（首屏牌与页脚）。
- Don't 玻璃拟态、AI 蓝紫渐变、装饰性图片文字。
- Don't 同路径覆盖换图；Don't 相对路径写正文图；Don't 封面重复进正文。
- Don't 编造站长经历/选物体验/品牌产地；图上没有的信息不写。
- Don't 未经站长点名给文章页套 better-ui 打磨，或改首屏定版高度与商标牌构图。
