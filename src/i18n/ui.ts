// All UI labels (chrome / buttons / section headers).
// Keys are short ASCII identifiers. Values are { en, zh }.

import type { Lang, L } from './LangContext';

export const UI = {
  // HUD
  brand: { en: "FOUNDER'S QUEST", zh: '创始人之旅' },
  insights: { en: 'INSIGHTS', zh: '洞察' },
  langLabel: { en: 'EN', zh: '中' },

  // Section labels in HUD dots
  hud_boot: { en: 'BEGIN', zh: '开始' },
  hud_reboot: { en: 'THE REBOOT', zh: '重启' },
  hud_orch: { en: 'ORCHESTRATOR', zh: '编排' },
  hud_idea: { en: 'IDEA', zh: '构想' },
  hud_mvp: { en: 'MVP', zh: 'MVP' },
  hud_launch: { en: 'LAUNCH', zh: '发布' },
  hud_scale: { en: 'SCALE', zh: '规模化' },
  hud_rules: { en: 'NEW RULES', zh: '新规则' },
  hud_resources: { en: 'RESOURCES', zh: '资源' },

  // Boot
  boot_eyebrow: {
    en: "Anthropic · The Founder's Playbook · 2026",
    zh: 'Anthropic · 创始人手册 · 2026',
  },
  boot_eyebrow_tag: { en: 'Interactive edition', zh: '互动版' },
  boot_titleA: { en: "Founder's", zh: '创始人' },
  boot_titleB: { en: 'Quest', zh: '之旅' },
  boot_subtitle_prefix: { en: 'A game-like read-through of', zh: '一场关于' },
  boot_subtitle_book: { en: 'Building an AI-Native Startup', zh: '《构建 AI 原生创业公司》' },
  boot_subtitle_suffix: { en: '', zh: '的游戏化阅读' },
  boot_begin: { en: 'Begin the quest', zh: '开始旅程' },
  boot_meta: {
    en: '7 chapters · 4 stages · 18 exercises · scroll to play',
    zh: '7 章 · 4 阶段 · 18 个练习 · 滚动开始',
  },
  boot_thesis_tag: { en: '◆ The thesis', zh: '◆ 核心论点' },
  scroll: { en: 'scroll', zh: '向下滚动' },

  // Ch1
  ch1_eyebrow: { en: 'The startup lifecycle, rebooted for 2026', zh: '为 2026 年重启的创业生命周期' },
  ch1_titleA: { en: 'AI compresses', zh: 'AI 把' },
  ch1_titleB: { en: 'quarters into weeks.', zh: '季度压缩成周。' },
  ch1_lede: {
    en: 'The traditional path was validate → raise → hire → build → raise again → grow → hire more → repeat. AI has erased the expectation that each phase requires a bigger team, a different skill set, and a fresh funding round.',
    zh: '传统路径是:验证 → 融资 → 招人 → 开发 → 再融资 → 增长 → 再招人 → 循环。AI 抹掉了"每个阶段都需要更大的团队、不同的技能、新一轮融资"的预设。',
  },
  ch1_track_old: { en: 'Pre-2026 · the long arc', zh: '2026 之前 · 漫长的弧线' },
  ch1_track_new: { en: 'AI-native 2026 · same milestones, compressed', zh: 'AI 原生 2026 · 同样的里程碑,被压缩' },
  ch1_total_old: { en: '186 weeks · ~3.5 years', zh: '186 周 · 约 3.5 年' },
  ch1_total_new: { en: '39 weeks · ~9 months', zh: '39 周 · 约 9 个月' },
  ch1_stat_ratio: { en: 'compression ratio', zh: '压缩比' },
  ch1_stat_reclaimed: { en: 'weeks reclaimed', zh: '节省周数' },
  ch1_stat_unicorn: { en: 'the new unicorn team', zh: '新独角兽团队规模' },
  ch1_replay: { en: '↻ Re-run compression', zh: '↻ 重播压缩' },
  ch1_beam_active: { en: '◆ AI compression engaged', zh: '◆ AI 压缩已启动' },
  ch1_beam_standby: { en: '○ standby', zh: '○ 待命' },
  ch1_insight_label: { en: 'Insight unlocked', zh: '解锁洞察' },
  ch1_insight_quote: {
    en: 'In 2026, a good idea gets founders further than ever. Agentic coding compresses what used to take a team of engineers into work a founder can ship themselves.',
    zh: '2026 年,一个好想法能把创始人带得比以往任何时候都远。智能体编程把过去需要整个工程团队完成的工作,压缩成创始人一人就能交付的活儿。',
  },

  // Ch2
  ch2_eyebrow: { en: 'What it means to be a founder is changing', zh: '"创始人"这个身份正在改变' },
  ch2_titleA: { en: 'The new founder is an', zh: '新一代创始人,是' },
  ch2_titleB: { en: 'orchestrator of agents.', zh: '智能体的编排者。' },
  ch2_lede: {
    en: 'Founders used to be defined by what they could do. The wall between "people who can build" and "people with ideas worth building" has dissolved. The founder role becomes much less individual contributor and much more orchestrator of agents — the founder\'s attention shifts up the stack toward generating ideas and directing the systems that carry those ideas out.',
    zh: '过去,创始人由他们能做什么定义。"会动手做的人"和"有想法的人"之间的墙已经消失。创始人的角色越来越少是单兵执行者,越来越多是智能体的编排者 —— 注意力上移到产生想法、指挥系统把想法落地。',
  },
  ch2_founder: { en: '◆ FOUNDER', zh: '◆ 创始人' },
  ch2_founder_role: { en: 'Orchestrator', zh: '编排者' },
  ch2_founder_sub: { en: 'generate ideas · direct systems', zh: '产生想法 · 指挥系统' },
  ch2_table_intro: { en: '◆ Which surface fits the task', zh: '◆ 哪个产品适合哪种任务' },
  ch2_col_reach: { en: 'Reach for', zh: '使用' },
  ch2_col_task: { en: 'If the task is…', zh: '当任务是…' },
  ch2_col_why: { en: 'Why', zh: '为什么' },
  ch2_quote_label: { en: 'The quote', zh: '本章金句' },
  ch2_quote: {
    en: "In 2026, a good idea gets founders further than ever. Agentic coding compresses what used to take a team of engineers into work a founder can ship themselves.",
    zh: '2026 年,一个好想法能把创始人带得比以往任何时候都远。智能体编程把过去需要整个工程团队完成的工作,压缩成创始人一人就能交付的活儿。',
  },

  // Surface descriptions
  surface_chat_role: {
    en: "On-call expert. Quick exchanges, devil's-advocate thinking, sanity checks.",
    zh: '随时在线的专家。快速对话、唱反调、做合理性检查。',
  },
  surface_cowork_role: {
    en: 'Knowledge work that produces something finished — docs, decks, weekly briefs. Runs the ops layer.',
    zh: '产出成品的知识工作 —— 文档、PPT、周报。运行运营层。',
  },
  surface_code_role: {
    en: "Agentic coding environment. Plan Mode, git, codebase access, the engineer that's always available.",
    zh: '智能体编程环境。Plan Mode、git、代码库访问 —— 永不下班的工程师。',
  },
  surface_chat_when: { en: 'A question, a rewrite, a quick brainstorm', zh: '一个问题、一次改写、快速头脑风暴' },
  surface_cowork_when: {
    en: 'Research, analysis, or a finished document built from your files and systems',
    zh: '研究、分析,或基于你的文件和系统产出的成品文档',
  },
  surface_code_when: { en: 'Writing, testing, or shipping software', zh: '写代码、测试、或者发布软件' },
  surface_chat_why: { en: 'Fast, conversational, no setup', zh: '快速、对话式、零配置' },
  surface_cowork_why: { en: 'Folder access, connectors, skills, scheduled runs', zh: '文件夹访问、连接器、Skills、定时任务' },
  surface_code_why: { en: 'Codebase access, diffs, git, dev environments', zh: '代码库、diff、git、开发环境' },

  // Stage chapter common labels
  stage_label_prefix: { en: 'Stage', zh: '阶段' },
  stage_label_of: { en: 'of', zh: '/' },
  stage_goal: { en: '◆ STAGE GOAL', zh: '◆ 阶段目标' },
  stage_exit: { en: '◆ EXIT CRITERIA · LEVEL UP WHEN', zh: '◆ 通关条件 · 达成即升级' },
  stage_traps: { en: 'Traps · what kills founders here', zh: '陷阱 · 创始人在这里折戟的原因' },
  stage_exercises: { en: 'How Claude helps · exercises', zh: 'Claude 怎么帮你 · 练习' },
  stage_duration: { en: 'DURATION', zh: '所需时间' },
  stage_guiding: { en: 'GUIDING QUESTION', zh: '核心问题' },
  stage_wisdom_label: { en: 'Wisdom unlocked · Stage', zh: '解锁智慧 · 阶段' },
  stage_exercise: { en: 'EXERCISE', zh: '练习' },
  stage_trap: { en: 'T', zh: '陷阱' },
  surface_filter_all: { en: 'All', zh: '全部' },
  surface_filter_chat: { en: 'Chat', zh: 'Chat' },
  surface_filter_cowork: { en: 'Cowork', zh: 'Cowork' },
  surface_filter_code: { en: 'Code', zh: 'Code' },

  // Time units (used in stage duration)
  unit_months: { en: 'months', zh: '个月' },
  unit_weeks: { en: 'weeks', zh: '周' },
  unit_days: { en: 'days', zh: '天' },
  unit_afternoons: { en: 'afternoons', zh: '个下午' },

  // Ch7 closing
  ch7_eyebrow: { en: 'Same job, new rules', zh: '同样的工作,新的规则' },
  ch7_titleA: { en: "The founder's job hasn't changed.", zh: '创始人的工作没变。' },
  ch7_titleB: { en: 'The path has.', zh: '变的是路径。' },
  ch7_body: {
    en: "The founder's job hasn't changed: find a real problem, build something that solves it, and scale it into a company that matters. What's changed is the path to get there. Across the four stages, AI compresses quarters into weeks.",
    zh: '创始人的工作没变:找到一个真问题,做出解决它的东西,把它放大成一家有分量的公司。变的是抵达那里的路径。在四个阶段中,AI 把季度压缩成周。',
  },
  ch7_final_label: { en: '◆ QUEST COMPLETE · THE NEW BOTTLENECK', zh: '◆ 旅程完成 · 新的瓶颈' },
  ch7_final_quote: {
    en: 'The bottlenecks are no longer what you can build, but what you choose to build.',
    zh: '瓶颈不再是你能造什么,而是你选择造什么。',
  },
  recap_stage: { en: 'STAGE', zh: '阶段' },

  // Resources
  res_eyebrow: { en: 'Resources · founder stories', zh: '资源 · 创始人故事' },
  res_title: { en: 'Built with Claude.', zh: '用 Claude 构建。' },
  res_read: { en: '◆ READ', zh: '◆ 必读' },
  res_stories: { en: '◆ Founder stories — startups already shipping', zh: '◆ 创始人故事 —— 已经在交付的初创公司' },
  res_program_label: { en: '◆ ANTHROPIC STARTUPS PROGRAM', zh: '◆ Anthropic 创业项目' },
  res_program_title: {
    en: "For startups working with Anthropic's VC partners.",
    zh: '面向与 Anthropic VC 合作伙伴合作的初创公司。',
  },
  res_program_body: {
    en: 'Free API credits · the highest tier of publicly available rate limits · invitations to exclusive founder events and workshops.',
    zh: '免费 API 额度 · 公开可用的最高速率限制 · 受邀参加创始人专属活动和工作坊。',
  },
  res_visit: { en: 'Visit anthropic.com', zh: '访问 anthropic.com' },
  res_footer_l: {
    en: "Interactive edition · Founder's Playbook · derivative content",
    zh: '互动版 · 创始人手册 · 衍生内容',
  },
  res_footer_r: { en: 'Source: Anthropic, May 2026 · 36pp', zh: '来源:Anthropic,2026 年 5 月 · 36 页' },

  // Opening lines used in Boot
  opener_1: {
    en: 'AI is reshaping how startups are built.',
    zh: 'AI 正在重塑创业公司的构建方式。',
  },
  opener_2: {
    en: "Founders who've never written a line of code are shipping production applications today.",
    zh: '从未写过一行代码的创始人,今天正在交付生产级应用。',
  },
  opener_3: {
    en: 'The lean 10-person unicorn has gone from scrappy underdog story to deliberate plan of action.',
    zh: '"十人独角兽"从草根励志故事,变成了一个深思熟虑的可执行方案。',
  },

  hero_quote: {
    en: 'The bottlenecks are no longer what you can build, but what you choose to build.',
    zh: '瓶颈不再是你能造什么,而是你选择造什么。',
  },
} as const satisfies Record<string, L>;

export type UIKey = keyof typeof UI;

export function t(key: UIKey, lang: Lang): string {
  return UI[key][lang];
}
