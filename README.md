# founders-playbook-quest

> 把 Anthropic 的 36 页《Founder's Playbook》拆成一个能玩起来的网页 —— 滚动即剧情,章节即关卡,金句即奖励。中英双语一键切换。

An interactive, game-like read-through of Anthropic's *Founder's Playbook: Building an AI-Native Startup* (May 2026, 36pp). The whole manual is reorganized into a scroll-driven journey with a time-compression hero, four playable stages, and unlockable insight cards.

**Live PDF source**: [The Founder's Playbook (PDF)](https://cdn.prod.website-files.com/6889473510b50328dbb70ae6/69fe2a55b93bb0732b1fe33c_The-Founders-Playbook-05062026_v3%20(1).pdf) · Anthropic.

---

## 特性 · Features

- **时间压缩动画** — Chapter 1 的双轨时间线:Pre-2026 (186 周 ~3.5 年) → AI-native 2026 (39 周 ~9 个月),4.8× 压缩比可视化,带 Re-run 按钮
- **创始人编排者图** — Chapter 2 的 hub-and-spoke 图:创始人 + Claude / Cowork / Code 三节点,带脉冲动画与"该用哪个工具"决策表
- **四个游戏化关卡** — Idea / MVP / Launch / Scale,每关配独立色:
  - Stage Goal + 通关条件(Exit Criteria)勾选
  - 4 张可展开的 **Trap 卡片**(陷阱清单)
  - 5 道 **Exercise 练习**,按 Chat / Cowork / Code 工具切换过滤
  - 章末 **Wisdom Unlocked** 金句解锁卡
- **进度 HUD** — 顶部 scroll 进度条 + 9 段章节跳转点 + 实时 Insights 计数(0→11)
- **中英双语** — 全站 ~340 段文案双语,右上角一键 `EN ⇄ 中` 切换,自动适配中文字体与排版
- **Quest Complete 结尾** — Chapter 7 收束金句大卡:"瓶颈不再是你能造什么,而是你选择造什么。"

---

## 技术栈 · Stack

- [Vite](https://vitejs.dev/) 5 + React 18 + TypeScript
- [Framer Motion](https://www.framer.com/motion/) — scroll-driven 动画 + SVG 光束
- Fraunces (英文衬线) + Inter (英文无衬线) + Noto Serif SC / Noto Sans SC (中文)
- JetBrains Mono — HUD / 标签 / 数据

无 Tailwind,无 UI 库,~330KB JS / ~111KB gzipped。

---

## 快速开始 · Quickstart

```bash
git clone https://github.com/MindDock/founders-playbook-quest.git
cd founders-playbook-quest
npm install
npm run dev
```

打开 [http://localhost:5182](http://localhost:5182)。

生产构建:

```bash
npm run build
npm run preview
```

---

## 项目结构 · Structure

```
src/
├── App.tsx                       # 总装:HUD + 7 章 + LangProvider
├── main.tsx
├── components/
│   ├── BootScreen.tsx            # 标题屏 / 开始旅程
│   ├── TimeCompression.tsx       # Ch1 · 双轨时间线压缩动画
│   ├── Orchestrator.tsx          # Ch2 · 编排者图 + 工具决策表
│   ├── StageChapter.tsx          # Idea / MVP / Launch / Scale 通用模板
│   ├── Closing.tsx               # Ch7 · 收尾金句
│   ├── Resources.tsx             # 资源 + 创始人故事 + 项目链接
│   └── ProgressHUD.tsx           # 固定顶部 HUD + 语言切换
├── data/
│   └── playbook.ts               # 双语 stage 内容(goal / criteria / traps / exercises / quote)
├── i18n/
│   ├── LangContext.tsx           # Lang context + localStorage 持久化
│   └── ui.ts                     # 所有 UI 标签的 EN/ZH 词条
└── styles/
    └── global.css                # 设计 token + 章节布局 + CJK 调优
```

---

## 内容来源 · Content credit

所有 stage 内容、Exit Criteria、Trap 描述、Exercise 提示词、金句均改写自 Anthropic 原版《Founder's Playbook》(2026 年 5 月)。中文翻译为本项目所做,英文部分基本沿用原文表述。

> All stage content, exit criteria, trap descriptions, exercise prompts, and quoted insights are adapted from Anthropic's original *Founder's Playbook* (May 2026). Chinese translations are produced by this project; English text largely follows the original phrasing.

本项目与 Anthropic 无关联,仅作为衍生学习/导览内容发布。原版 PDF 版权归 Anthropic 所有。

---

## 适用场景 · Use cases

- AI 原生创业方法论的可视化导读
- 录屏短视频素材(中英双语版本可一次拍俩)
- Founder onboarding 内部分享 / workshop 引导材料
- 给非技术合伙人/投资人讲清楚"为什么现在是创业最好的时候"

---

## License

MIT © 2026 MindDock
