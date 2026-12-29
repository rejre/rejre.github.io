---
title: OxFlow 安卓版 v1.1.6：粘贴链接，首页选画质就能下
date: 2026-12-28 06:08:00 +0800
column: picks
cover: /assets/uploads/oxflow-android-cover-20261228.jpg
cover_alt: OxFlow 安卓版真机首页：顶部牛图标与名称，链接框下方最高、1080p、720p、480p、声音 MP3 五档格式
description: OxFlow 安卓版 v1.1.6 发布：粘贴链接，首页先选最高、1080、720、480 或只下声音 MP3；下载目录自由选，默认存系统下载目录；队列可暂停续传，记录左划删除。Mac 版也在本文。免费下载。
permalink: /notes/2026-12-22-oxflow-mac-downloader/
place_season: 冬至
---

**安卓版 v1.1.6 免费下载：[下载 OxFlow 安卓版](https://github.com/rejre/OxFlow-Android/releases/latest)**；Mac 版：[下载 OxFlow Mac 版](https://github.com/rejre/OxFlow/releases/latest)。纯净、无广告、装上就能用。

下载这件事，常常毁在「等」上：链接复制好了，软件还没打开；下到一半关了机，回来又要从头来。OxFlow 是为 Mac 做的一款下载工具，思路很简单——把下载收进一块随时能唤出的玻璃面板里，粘贴、选好、放进队列，剩下的交给它慢慢下。

## 一块浮在桌面上的玻璃

OxFlow 的主界面是一块液态玻璃悬浮面板，按 ⌘⇧O 唤出，用完收起，不占桌面。面板顶部是链接输入框：把视频或文件的链接粘贴进来（分享文案也可以），点「解析链接」，它会把可选的画质排成一排——从 2160p 到 360p，或者只要音频。选好画质，加入队列，就不用再盯着它了。

支持 YouTube 等众多站点；有些站点需要先在浏览器里登录，面板里会有引导，跟着走即可，不用自己折腾配置。

![粘贴链接解析后：视频封面与标题、画质选择与「立即下载」按钮，队列里已有暂停中的任务](/assets/uploads/oxflow-parse-quality-20261222.jpg)

## 队列：下到哪了，一眼看清

下载队列最多 3 个任务同时进行。每一行都有自己的进度条，百分比、速度、剩余时间实时更新，看一眼就知道还要等多久。临时有事可以暂停，回来点继续，断点续传，不用从头下；就算退出软件，重新打开也会自动接上没下完的任务。不想下的，取消立刻生效，不拖泥带水。

![下载队列：一条已完成、一条已暂停在 16.1%、一条下载到 99.9%，每行都有进度条、速度与剩余时间](/assets/uploads/oxflow-queue-20261222.jpg)

## 不只是视频：直链文件也能下

安装包、压缩包、PDF 这类直链文件，同样可以粘贴进来。解析后面板会显示文件信息行——类型、文件名、大小都写清楚，按钮变成「下载文件」，点下去就进队列。下载过程带完整性校验：文件被截断不会被标记成完成，而是自动续传补齐，免得下完才发现是个坏文件。

设置里可以选界面语言、深浅主题；浏览器登录状态默认自动处理，免设置。下载目录、默认画质这些，一次设好，之后每次唤出面板就能直接下。


## 下载

现行版本 v2.3.5，Mac 版免费下载，两个渠道都可以：[GitHub 下载最新版](https://github.com/rejre/OxFlow/releases/latest)，或 [Uptodown 下载](https://oxflow.en.uptodown.com/mac)。下载 DMG 后按提示拖进「应用程序」即可；首次打开若被系统拦截，右键点 OxFlow 选「打开」。

GitHub 项目地址：[https://github.com/rejre/OxFlow](https://github.com/rejre/OxFlow)，点开即可查看项目与最新发布。

## 安卓版 v1.1.6 发布

手机上也能下了。OxFlow 安卓版 v1.1.6 的用法还是简单：复制视频链接粘贴进来，首页先选格式——最高、1080p、720p、480p，或者只要声音 MP3——解析完点下载就行，不用进设置里找。环境光玻璃界面，下载百分比滚动、队列可拖拽排序，动效可在设置里关。这一版把每个页面逐页检查了一遍：状态栏和弹窗跟随深浅主题，下载完成和失败的原因完整显示，窄屏上格式按钮也不再截断。

顺手的地方都在明处：下载目录可以自己选，默认存系统下载目录；队列里进度、速度看得见，可以暂停再接着下；下载记录向左划就能删，也能一键清空，只删记录不删文件。被站点验证拦住时，在应用里登录一次，之后记住，不用反复登。支持 YouTube/X/Instagram/TikTok/B站/小红书等主流站点，小红书分享短链直接粘贴就能下。
- 后台下载：切走或锁屏继续下，通知栏显进度，可暂停、继续、取消

![OxFlow 安卓版真机完成页：1920p 视频与 MP3 两条任务完成，已存下载目录](/assets/uploads/oxflow-android-done-20261228.jpg)

安卓版安装包在 GitHub 发布页，始终取最新版：**[下载 OxFlow 安卓版 v1.1.6](https://github.com/rejre/OxFlow-Android/releases/latest)**。下载 APK 后按系统提示安装即可，系统提示允许安装未知应用时允许一次就好。安卓版以 GPL-3.0 开源；Mac 版为专有软件，免费下载。

GitHub 项目地址：[https://github.com/rejre/OxFlow-Android](https://github.com/rejre/OxFlow-Android)，点开即可查看源码与最新发布。

最后提醒一句：请只下载你有权保存的内容，下载内容仅供个人学习使用，尊重原作者的版权。

## 纯净软件家族

**纯净、无广告、装上就能用。** 同一家族的另外几款软件也一样：不靠广告赚钱，核心功能不强制注册，下载直达，不玩假按钮。

- [KlineGo 安卓版：把看盘装进口袋](/notes/2026-12-17-asharechart-android/) — A 股看盘技术分析工具，[免费下载](https://github.com/rejre/KlineGo-Releases)。
- [KlineGo Mac 版：把大盘的晴雨摊在桌面上](/notes/2026-12-22-klinego-mac/) — 大屏看盘，自选与手机云同步；[免费下载](https://github.com/rejre/KlineGo-Mac)。
- [Mac Cleaner：给 Mac 做一次有分寸的打扫](/notes/2026-12-23-mac-cleaner/) — 应用残留、缓存与大文件逐项确认再删；[免费下载](https://github.com/rejre/-MacCleaner/releases/latest)。

- [风物志影音：把一支视频的五步，收进一个软件里](/notes/2026-12-27-fengwuzhi-studio/) — Mac 视频制作，五步出片，本地克隆配音；[免费下载](https://github.com/rejre/FengwuzhiStudio/releases/latest)。

更多软件与好物见[选物栏目](/picks/)。
