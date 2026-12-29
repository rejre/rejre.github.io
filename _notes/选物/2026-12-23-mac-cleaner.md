---
title: Mac Cleaner：给 Mac 做一次有分寸的打扫
date: 2026-12-23 18:45:00 +0800
column: picks
cover: /assets/uploads/mac-cleaner-cover-20261223b.jpg
cover_alt: Mac Cleaner 液态玻璃主界面：左侧磁盘可用空间圆环与空间进度条，右侧一键扫描、勾选清理
description: Mac Cleaner 是 Mac 上的清理工具：液态玻璃界面，一键扫描出应用残留、缓存与大文件，逐项勾选确认后才删；空间占比一目了然。免费下载。
permalink: /notes/2026-12-23-mac-cleaner/
place_season: 冬至
---

**免费下载：[下载 Mac Cleaner](https://github.com/rejre/-MacCleaner/releases/latest)**，纯净、无广告、装上就能用。

Mac 用久了，空间总是悄悄被吃掉：卸掉的应用留下一堆残留，缓存越攒越多，下载文件夹里躺着几个月前的安装包。Mac Cleaner 是为 Mac 做的一款清理工具，思路很克制——先扫描出清单和大小，逐项勾选确认了才删，不搞一键全删的惊吓。

## 残留，按应用分组看清

它最用心的是应用残留清理。卸载软件时，支持文件、偏好设置、缓存、容器、启动项、日志常常还留在系统里。Mac Cleaner 会把这些残留按已卸载的应用分组列出来：哪个应用、几处残留、占多少空间，一眼看清。还在使用的应用一律跳过，默认不勾选，确认过再删，不怕误删。

扫描一共十一类：应用缓存、浏览器缓存、开发缓存、日志与报告、旧安装包、应用残留、备份与大块占用、废纸篓、大文件清单等。每类都标着风险等级——安全、谨慎、手动确认——安全项默认勾选，谨慎项要你自己点头。删除默认进废纸篓，可恢复；只有清空废纸篓是永久删除，确认框里会再提醒一次。

![扫描结果：应用残留按应用分组，应用缓存、废纸篓、系统级空间分类勾选](/assets/uploads/mac-cleaner-scan-20261223.jpg)

![空间占比：系统与其它、应用、文稿与下载、缓存与残留、可用空间，各占多少一目了然](/assets/uploads/mac-cleaner-space-20261223b.jpg)

## 空间花在哪，一张图说清

「空间占比」栏目把整块磁盘摊开看：系统、应用、文稿、缓存与残留、可用空间，各占多少百分比，堆叠条和进度条一起显示。侧栏还有一条空间进度条，清理前可用多少、清理后多少、释放了多少，三种颜色标注，扫完一轮心里有数。

界面是液态玻璃质感，磨砂浓度可以在设置里自己调，从真透明到最实。基本清理不用任何设置，打开扫描就能清；只有清系统级空间这类深层清理，才需要按引导开一次权限，软件里一页说清，也可以跳过。

## 视频实测

<iframe src="https://www.youtube.com/embed/8M0iS0jrfsk" title="Mac 空间不够？先清软件残留｜Mac Cleaner 液态玻璃版实测" style="width:100%;aspect-ratio:16/9;border:0;border-radius:12px" allowfullscreen loading="lazy"></iframe>

## 下载

现行版本 v3.0.2，Mac 版免费下载：[GitHub 下载最新版](https://github.com/rejre/-MacCleaner/releases/latest)，也可以在 [Uptodown 下载 Mac Cleaner](https://mac-cleaner.en.uptodown.com/mac)。下载 DMG 后按提示拖进「应用程序」即可；首次打开若被系统拦截，右键点 MacCleaner 选「打开」。

GitHub 项目地址：[https://github.com/rejre/-MacCleaner](https://github.com/rejre/-MacCleaner)，点开即可查看项目与最新发布。

最后提醒一句：清理前请看清勾选项，重要文件请先备份；大文件只列清单不自动删，删不删由你决定。

## 纯净软件家族

**纯净、无广告、装上就能用。** 同一家族的另外几款软件也一样：不靠广告赚钱，核心功能不强制注册，下载直达，不玩假按钮。

- [KlineGo 安卓版：把看盘装进口袋](/notes/2026-12-17-asharechart-android/) — A 股看盘技术分析工具，[免费下载](https://github.com/rejre/KlineGo-Releases)。
- [KlineGo Mac 版：把大盘的晴雨摊在桌面上](/notes/2026-12-22-klinego-mac/) — 大屏看盘，自选与手机云同步；[免费下载](https://github.com/rejre/KlineGo-Mac)。
- [OxFlow：把下载收进一块玻璃里](/notes/2026-12-22-oxflow-mac-downloader/) — Mac 悬浮玻璃下载面板，粘贴链接选画质，视频与直链文件都能下；[免费下载](https://github.com/rejre/OxFlow/releases/latest)。

- [风物志影音：把一支视频的五步，收进一个软件里](/notes/2026-12-27-fengwuzhi-studio/) — Mac 视频制作，五步出片，本地克隆配音；[免费下载](https://github.com/rejre/FengwuzhiStudio/releases/latest)。

更多软件与好物见[选物栏目](/picks/)。

v3.0.2 新增中英双语与外观切换（跟随系统 / 浅色 / 深色），扫描与统计状态更明确，确认弹窗可滚动，清空历史二次确认。
