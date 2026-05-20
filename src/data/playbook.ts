// Bilingual playbook content. Source: Anthropic's "Founder's Playbook" (May 2026, 36pp).
// English is from the original; Chinese is a translation tuned for natural delivery.

import type { L } from '../i18n/LangContext';

export type ClaudeSurface = 'chat' | 'cowork' | 'code';

export type Stage = {
  id: string;
  chapter: number;
  label: L;
  tagline: L;
  guidingQuestion: L;
  durationOld: string;
  durationNew: string;
  oldUnit: 'years' | 'months' | 'weeks';
  newUnit: 'months' | 'weeks' | 'days' | 'afternoons';
  goal: L;
  exitCriteria: { en: string; zh: string }[];
  challenges: Challenge[];
  exercises: Exercise[];
  surfaces: ClaudeSurface[];
  signatureQuote: L;
  color: string;
};

export type Challenge = {
  title: L;
  hook: L;
  body: L;
};

export type Exercise = {
  surface: ClaudeSurface;
  prompt: L;
};

export const SURFACE_META: Record<ClaudeSurface, { name: string; tag: string; color: string }> = {
  chat: { name: 'Claude', tag: 'Chat', color: '#d97757' },
  cowork: { name: 'Claude Cowork', tag: 'Cowork', color: '#e4a04a' },
  code: { name: 'Claude Code', tag: 'Code', color: '#7ec4f0' },
};

export const STAGES: Stage[] = [
  {
    id: 'idea',
    chapter: 3,
    label: { en: 'Idea', zh: '构想' },
    tagline: { en: 'Validate before you build.', zh: '先验证,再开工。' },
    guidingQuestion: { en: 'Is this worth building?', zh: '这件事值得做吗?' },
    durationOld: '6–12',
    durationNew: '2–4',
    oldUnit: 'months',
    newUnit: 'weeks',
    goal: {
      en: 'Research-oriented validation: assembling solid evidence that a real problem exists, and that your proposed solution effectively addresses it, before committing resources to building.',
      zh: '以研究为导向的验证:在投入资源去做之前,拿到扎实的证据,证明问题真实存在、你提出的方案能切实解决它。',
    },
    exitCriteria: [
      {
        en: 'You can name exactly who experiences the problem, how often, how severely, and what they currently do about it.',
        zh: '你能精确说出谁有这个问题、多频繁、多严重、他们现在如何应对。',
      },
      {
        en: 'Your solution addresses the actual problem the validation revealed — not the one you originally assumed.',
        zh: '你的方案解决的是验证过程中暴露出的真实问题 —— 而不是你最初以为的那个。',
      },
      {
        en: 'You have enough qualitative signal that committing to an MVP is a reasoned decision, not an act of faith.',
        zh: '你拿到了足够的定性信号,投入做 MVP 是经过推理的决定,而不是一次信仰之跃。',
      },
    ],
    challenges: [
      {
        title: { en: 'Mistaking building for validating', zh: '把"做出原型"误当成"验证完成"' },
        hook: { en: 'A working prototype is not evidence.', zh: '一个能跑的原型,不是证据。' },
        body: {
          en: '42% of pre-AI startups failed because they built something nobody wanted. Now the prototype-as-validation trap is dramatically easier to fall into. The prototype is a pressure-testing prop for conversations. The conversations are the evidence.',
          zh: 'AI 之前,42% 的创业公司因为"做了没人要的东西"而失败。现在这个"原型即验证"的陷阱,掉进去更容易了。原型是用来跟潜在用户对话的压力测试道具。对话本身才是证据。',
        },
      },
      {
        title: { en: 'Premature scaling', zh: '过早规模化' },
        hook: { en: 'Speed without sense-making.', zh: '只有速度,没有判断。' },
        body: {
          en: 'AI will generate, test, debug, and refactor a codebase around a fundamentally flawed premise with exactly the same enthusiasm it brings to a great idea. The intelligence in the system is yours.',
          zh: 'AI 会以同样的热情,围绕一个根本错误的前提去生成代码、测试、调试、重构 —— 跟它对一个好想法时的态度一模一样。系统里的判断力是你的,不是它的。',
        },
      },
      {
        title: { en: 'Loss of objectivity', zh: '客观性的丧失' },
        hook: { en: 'Confirmation bias now comes with a research engine.', zh: '现在,确认偏误自带了一个研究引擎。' },
        body: {
          en: 'Ask AI to validate your idea — it will. Ask it to size your TAM — it will return a fundable number. The antidote is the same tool pointed in the opposite direction: ask Claude to argue against your idea.',
          zh: '让 AI 验证你的想法,它会。让它估算 TAM,它会给一个能拿到融资的数字。解药是同样的工具反过来用:让 Claude 来反驳你的想法。',
        },
      },
    ],
    exercises: [
      {
        surface: 'chat',
        prompt: {
          en: 'Sharpen your problem statement with Claude until it\'s a testable hypothesis. "Contract review takes too long" → "In-house legal teams at mid-market companies spend 3+ days per cycle because redlines live across email threads."',
          zh: '和 Claude 一起把问题陈述磨到可被验证。"合同审查太慢"→"中型公司内部法务团队每个合同审查周期要花 3 天以上,因为修订意见散落在邮件里"。',
        },
      },
      {
        surface: 'chat',
        prompt: {
          en: 'Ask Claude to argue against your idea and find disconfirming evidence — failed competitors, customer behaviors, structural obstacles a supportive synthesis would have quietly deprioritized.',
          zh: '让 Claude 来反驳你的想法,找反证 —— 失败的竞品、用户行为、结构性障碍,这些是一份"支持性综述"会悄悄忽略的。',
        },
      },
      {
        surface: 'cowork',
        prompt: {
          en: "Synthesize competitor reviews across your key sources. Identify the top complaints existing solutions haven't resolved. If your hypothesis addresses them, that's strong PSF signal.",
          zh: '综合主要渠道上对竞品的评论。找出现有方案没能解决的核心抱怨。如果你的假设正好对上,这是强烈的"问题-方案契合"信号。',
        },
      },
      {
        surface: 'cowork',
        prompt: {
          en: 'Build a prospect list from your validated target profile, draft personalized outreach, run scheduling via Gmail + Calendar MCP. You focus on the conversations.',
          zh: '基于已验证的目标画像构建潜在用户列表,起草个性化外联文案,通过 Gmail + Calendar 的 MCP 安排会议。你专注于对话本身。',
        },
      },
      {
        surface: 'code',
        prompt: {
          en: 'Define the single core interaction your solution depends on. Direct Claude Code to build only that. Put it in front of five real targets.',
          zh: '定义你方案赖以成立的那个唯一核心交互。让 Claude Code 只做这一件事。把它放到 5 个真实目标用户面前。',
        },
      },
    ],
    surfaces: ['chat', 'cowork', 'code'],
    signatureQuote: {
      en: "A working prototype is easy to mistake as concrete evidence that you're solving a real problem, but it's not. The conversations themselves are the real evidence.",
      zh: '一个能跑的原型,很容易让人误以为"你在解决真问题"是被证实的事实 —— 但它不是。对话本身,才是真正的证据。',
    },
    color: '#e4a04a',
  },
  {
    id: 'mvp',
    chapter: 4,
    label: { en: 'MVP', zh: 'MVP' },
    tagline: { en: 'Evidence-gathering, not construction.', zh: '是在收集证据,不是在搞建设。' },
    guidingQuestion: { en: 'What exactly should we build first?', zh: '到底先做什么?' },
    durationOld: '6–9',
    durationNew: '3–6',
    oldUnit: 'months',
    newUnit: 'weeks',
    goal: {
      en: 'Translate a validated problem into the smallest, most focused iteration that puts a real solution in front of real users and generates real evidence of product-market fit — without accruing the kind of technical debt that compounds.',
      zh: '把验证过的问题,翻译成最小、最聚焦的一次迭代:把真实的解决方案推到真实用户面前,产出真实的产品市场契合证据 —— 同时不积累那种会复利滚雪球的技术债。',
    },
    exitCriteria: [
      {
        en: 'Genuine PMF evidence: a specific group finds the product valuable enough to return (retention), pay (revenue), or refer (referral).',
        zh: '真正的 PMF 证据:某个特定群体觉得产品价值大到愿意回来用(留存)、付费(收入)、或推荐(口碑)。',
      },
      {
        en: 'The Sean Ellis test: >40% of active users would be "very disappointed" if they could no longer use it.',
        zh: 'Sean Ellis 测试:超过 40% 的活跃用户在产品消失时会"非常失望"。',
      },
      {
        en: 'The effort test: the product starts pulling instead of being pushed — retention stops requiring heroic founder energy.',
        zh: '"努力测试":产品开始"被拉着走"而不是"被推着走"—— 留存不再需要创始人英雄式地投入精力。',
      },
    ],
    challenges: [
      {
        title: { en: 'Agentic technical debt', zh: '智能体技术债' },
        hook: {
          en: 'Without specs, every session re-derives foundational decisions from scratch.',
          zh: '没有规范,每个会话都在重新推导基础决策。',
        },
        body: {
          en: 'AI tech debt compounds. Without specs and architectural constraints written down somewhere the AI can read, decisions drift. You end up with a codebase that has no coherent mental model — not because any single piece is bad, but because the pieces were never designed to fit together.',
          zh: 'AI 技术债会复利。如果没有规范和架构约束写在 AI 能读到的地方,决策会漂移。最后你得到的是一份没有连贯心智模型的代码库 —— 不是因为某一块写得差,而是这些块从来没被设计成能拼在一起。',
        },
      },
      {
        title: { en: 'Falling for false product-market fit', zh: '错把开局火爆当 PMF' },
        hook: { en: 'Launch energy ≠ retention.', zh: '发布热度 ≠ 留存。' },
        body: {
          en: "Founder's friends, your investor's other portfolio prospects, a Hacker News spike — none of these reliably predicts what happens at week six or week twelve.",
          zh: '创始人的朋友、投资人其他被投公司的潜在客户、Hacker News 上一波尖峰 —— 这些都不可靠地预测第 6 周或第 12 周会发生什么。',
        },
      },
      {
        title: { en: 'Zero-friction scope creep', zh: '零摩擦的范围蔓延' },
        hook: { en: 'Each addition is defensible. Together they sprawl.', zh: '每一个新加项都说得通。加起来就成了一团乱。' },
        body: {
          en: 'Adding a feature now takes an afternoon instead of a sprint. The forcing function against scope creep — the cost of engineering time — no longer exists in the same way. Antidote: a written scope doc with feature-amendment criteria created before building begins.',
          zh: '加一个功能现在只要一个下午,不再是一个 sprint。原本对抗范围蔓延的强制力 —— 工程时间的成本 —— 不再以原来的方式存在。解药:在开工之前写一份范围文档,明确"什么证据才足以新增功能"。',
        },
      },
      {
        title: { en: 'Insecure by inexperience', zh: '因为没经验而不安全' },
        hook: {
          en: 'Agentic tools generate code that works, not code that is inherently secure.',
          zh: '智能体工具生成的是"能跑的代码",不是"天然安全的代码"。',
        },
        body: {
          en: "Functional code is easy because the feature either works or doesn't. Security vulnerabilities are invisible until exploited. A security review before any user touches your app is the minimum responsible threshold for releasing an MVP.",
          zh: '功能能否实现很容易判断 —— 它要么工作要么不工作。安全漏洞在被利用之前是隐形的。在任何用户接触你的产品之前做一次安全审查,是发布 MVP 的最低责任门槛。',
        },
      },
    ],
    exercises: [
      {
        surface: 'chat',
        prompt: {
          en: "Describe what you're building, who it serves, and the scale you expect in 6 months. Ask Claude to define the architectural principles, dependencies to avoid, and tradeoffs you're consciously accepting. Save the output as CLAUDE.md.",
          zh: '描述你在构建什么、服务谁、6 个月后预期的规模。让 Claude 定义架构原则、要回避的依赖、你有意识接受的取舍。把输出保存为 CLAUDE.md。',
        },
      },
      {
        surface: 'code',
        prompt: {
          en: 'Start each Claude Code session by revisiting your scope doc and providing CLAUDE.md. End each session by logging what was built, what decisions were made, what assumptions were introduced.',
          zh: '每次 Claude Code 会话开始时,先复习范围文档、把 CLAUDE.md 喂进去。会话结束时,记录:做了什么、做了什么决定、引入了什么假设。',
        },
      },
      {
        surface: 'code',
        prompt: {
          en: 'Before deploying to real users, run core application code through Claude Code Security: auth & session handling, data exposure in API responses, input validation & injection risks, dependencies with known CVEs.',
          zh: '上线给真实用户之前,用 Claude Code Security 跑一遍核心代码:鉴权和会话处理、API 响应里的数据暴露、输入校验和注入风险、有已知 CVE 的依赖。',
        },
      },
      {
        surface: 'chat',
        prompt: {
          en: 'Define metrics that matter for YOUR product before launch — retention benchmarks, activation criteria, Day 7 / Day 30 targets. Then ask Claude what a "false positive" looks like: signups without activation, revenue without retention.',
          zh: '在发布之前,定义对"你的"产品真正重要的指标 —— 留存基线、激活标准、Day 7 / Day 30 目标。然后问 Claude:什么样子叫"假阳性"?注册但未激活、有收入但没留存。',
        },
      },
      {
        surface: 'cowork',
        prompt: {
          en: 'Configure Claude Cowork to run the MVP feedback loop: outreach drafts, scheduled sessions, structured bug intake, weekly synthesis. Review the synthesis yourself first.',
          zh: '配置 Claude Cowork 跑 MVP 反馈循环:外联草稿、会议排期、结构化 bug 录入、每周综述。综述自己先看一遍。',
        },
      },
    ],
    surfaces: ['chat', 'cowork', 'code'],
    signatureQuote: {
      en: "How you build now determines what's possible later. Iterate toward evidence, not toward completeness.",
      zh: '你现在怎么造,决定了之后还能造什么。朝"证据"迭代,而不是朝"做完"迭代。',
    },
    color: '#d97757',
  },
  {
    id: 'launch',
    chapter: 5,
    label: { en: 'Launch', zh: '发布' },
    tagline: {
      en: 'Repeatable growth, hardened infra, founder unblocked.',
      zh: '可重复的增长,加固的基建,创始人解绑。',
    },
    guidingQuestion: { en: 'Does the business deserve to grow?', zh: '这门生意值得做大吗?' },
    durationOld: '6–12',
    durationNew: '4–8',
    oldUnit: 'months',
    newUnit: 'weeks',
    goal: {
      en: 'Turn early traction into a repeatable, sustainable growth engine. Harden infrastructure underneath the product while building an actual company around it.',
      zh: '把早期势头变成可复制、可持续的增长引擎。在加固产品底层基建的同时,真正地在它周围"造一家公司"。',
    },
    exitCriteria: [
      {
        en: 'Growth is repeatable and channel-driven. CAC, LTV, and payback are numbers you know and can defend.',
        zh: '增长是可重复的、由渠道驱动的。CAC、LTV、回本周期是你说得出、扛得住的具体数字。',
      },
      {
        en: 'The product handles production workloads: infrastructure hardened, security & compliance in order, reliability holds in real conditions.',
        zh: '产品能扛住生产负载:基建加固、安全合规到位、在真实条件下可靠性稳定。',
      },
      {
        en: 'Operations run without founder bottlenecks. You are no longer personally handling support, triage, sprint planning, or reporting.',
        zh: '运营不再以创始人为瓶颈。你不再亲自处理支持、分拣、迭代规划、报表。',
      },
    ],
    challenges: [
      {
        title: { en: 'Technical debt comes due', zh: '技术债到期' },
        hook: { en: 'MVP shortcuts start accruing interest.', zh: 'MVP 阶段抄的近路开始计息。' },
        body: {
          en: 'Production traffic, new features, and growing complexity expose the shortcuts. The longer it goes unaddressed, the more expensive it is to fix. Audit → refactor → expand test coverage.',
          zh: '生产流量、新功能、不断增长的复杂度,把过去抄的近路全都暴露出来。拖得越久,修起来越贵。审计 → 重构 → 扩大测试覆盖。',
        },
      },
      {
        title: { en: 'The founder becomes the bottleneck', zh: '创始人变成了瓶颈' },
        hook: {
          en: 'The instinct that built the company now constrains it.',
          zh: '当初建公司的那种本能,现在反过来卡住了公司。',
        },
        body: {
          en: 'Decisions that should take an hour take a week. Support requests pile up because only you know the answer. Operational tasks happen only when you personally remember them.',
          zh: '本来一小时能定的事拖一周。支持请求堆积,因为只有你知道答案。运营任务只在你"想起来"的时候才会发生。',
        },
      },
      {
        title: { en: 'Security & compliance are no longer deferrable', zh: '安全和合规不能再拖' },
        hook: { en: 'Hypothetical risk becomes real exposure.', zh: '假设性的风险变成真实的暴露。' },
        body: {
          en: "Compliance requirements that didn't apply to a prototype absolutely apply the moment you handle customer data, process payments, or sell into regulated industries.",
          zh: '原型阶段不适用的合规要求,在你开始处理客户数据、收款、卖向受监管行业的那一刻,绝对适用。',
        },
      },
      {
        title: { en: "Expansion before you're ready", zh: '还没准备好就扩张' },
        hook: { en: 'New markets are where PMF goes to die.', zh: '新市场是 PMF 的坟场。' },
        body: {
          en: "Expanding too early into a market that's meaningfully different from your original introduces new behaviors, compliance, payment infra, and expectations. You lose the ability to interpret your own data clearly.",
          zh: '太早扩到一个跟原市场差别很大的市场,会引入新的用户行为、合规要求、支付基建、心理预期。你失去对自己数据的清晰解读能力。',
        },
      },
    ],
    exercises: [
      {
        surface: 'code',
        prompt: {
          en: 'Direct Claude Code to audit your MVP codebase and produce a prioritized list of structural weaknesses, test-coverage gaps, refactoring candidates. Feed to Claude to sequence remediation across sprints.',
          zh: '让 Claude Code 审计你的 MVP 代码库,产出一份按优先级排序的清单:结构性弱点、测试覆盖缺口、可重构对象。把它喂给 Claude,排出跨 sprint 的修复顺序。',
        },
      },
      {
        surface: 'cowork',
        prompt: {
          en: 'Run a structured audit of your current operational load: every recurring task, every decision that lands on your desk, every workflow that only happens because you remember. Categorize: automate / delegate / founder-only.',
          zh: '对你当前的运营负担做一次结构化审计:所有重复任务、所有落到你桌上的决策、所有只因为你记得才发生的流程。分类:自动化 / 委派 / 只能创始人做。',
        },
      },
      {
        surface: 'code',
        prompt: {
          en: 'Run a code-level security review oriented to SOC 2 / GDPR / HIPAA frameworks your target market requires. Feed to Claude for a remediation sequence + the docs and controls an enterprise procurement team will ask for.',
          zh: '按目标市场所需的 SOC 2 / GDPR / HIPAA 框架做代码级安全评审。把结果喂给 Claude,要求输出:修复顺序 + 企业采购团队会要的文档和控制项。',
        },
      },
      {
        surface: 'chat',
        prompt: {
          en: 'Ask Claude to design a lightweight product-management OS: defined sprint cadence, minimum spec template, bug triage decision tree, weekly metrics brief from your actual data sources.',
          zh: '让 Claude 设计一套轻量产品管理"操作系统":固定 sprint 节奏、最简规范模板、bug 分流决策树、从你真实数据源拉的周度指标简报。',
        },
      },
    ],
    surfaces: ['chat', 'cowork', 'code'],
    signatureQuote: {
      en: 'If the MVP stage was about proving your product deserves to exist, the Launch stage is about proving your business deserves to grow.',
      zh: '如果 MVP 阶段是在证明"你的产品值得存在",发布阶段就是在证明"你的生意值得做大"。',
    },
    color: '#7ec4f0',
  },
  {
    id: 'scale',
    chapter: 6,
    label: { en: 'Scale', zh: '规模化' },
    tagline: { en: 'Bet becomes business. Moat compounds.', zh: '赌注变成生意。护城河开始复利。' },
    guidingQuestion: {
      en: 'If a well-funded incumbent copied us today, would users stay?',
      zh: '如果一个有钱的大公司今天抄了我们,用户会留下来吗?',
    },
    durationOld: '24–60',
    durationNew: '12–24',
    oldUnit: 'months',
    newUnit: 'months',
    goal: {
      en: 'Go from thousands of users to millions, from one market to many. Build a defensible moat through accumulated depth: domain expertise built into product, deep integrations, proprietary system data & workflows.',
      zh: '从几千用户到几百万,从一个市场到多个市场。通过沉淀深度建立可防御的护城河:嵌入产品的领域知识、深度集成、专有系统数据和工作流。',
    },
    exitCriteria: [
      {
        en: 'Sustainable profitability that no longer requires external capital — OR IPO-readiness — OR acquisition.',
        zh: '不再依赖外部融资的可持续盈利 —— 或者 IPO 准备就绪 —— 或者被并购。',
      },
      {
        en: 'Growth is systematic and auditable; product moat stands under scrutiny; organization is operationally mature and sustainable.',
        zh: '增长是系统化、可被审计的;产品护城河经得起推敲;组织在运营层面成熟、可持续。',
      },
      {
        en: 'The company runs even as the founder, increasingly, is not directly running day-to-day operations.',
        zh: '即使创始人越来越不直接管日常运营,公司也能继续转。',
      },
    ],
    challenges: [
      {
        title: { en: 'Delegating the operational layer', zh: '把运营层交出去' },
        hook: {
          en: 'Maturing the systems → then actually trusting them.',
          zh: '先把系统养成熟 → 再真正信任它们。',
        },
        body: {
          en: 'Hand off too much too fast — especially to AI automations — and critical decisions get made without crucial context only the founder can provide. Hold on too long and you become a bottleneck.',
          zh: '太快交出太多 —— 尤其是交给 AI 自动化 —— 关键决策会在缺少创始人独有上下文的情况下被作出。抓得太久,你就变成瓶颈。',
        },
      },
      {
        title: { en: 'Scaling technical operations', zh: '技术运营的扩展' },
        hook: {
          en: 'Customers no longer evaluate only your product.',
          zh: '客户评估的不再只是你的产品。',
        },
        body: {
          en: 'They want to know your organization can be a dependable infrastructure partner. Support, documentation, reliability guarantees — these signal maturity. Multi-year contracts require them.',
          zh: '他们想知道你的组织能不能做一个可靠的基建合作方。支持、文档、可靠性保证 —— 这些是成熟的信号。多年合同要求这些。',
        },
      },
      {
        title: { en: 'Scaling organizational functions', zh: '组织职能的扩展' },
        hook: { en: 'Hiring, payroll, accounting, legal — regardless of headcount.', zh: '招聘、工资、会计、法务 —— 不管团队多小。' },
        body: {
          en: 'A Scale-stage company needs financial reporting, compliance monitoring, contract management, customer support — even if a small team runs it all via AI.',
          zh: '规模化阶段的公司需要财务报表、合规监控、合同管理、客户支持 —— 即便是一个小团队全靠 AI 来运转。',
        },
      },
      {
        title: { en: 'Building a GTM function', zh: '搭一个真正的 GTM' },
        hook: { en: 'Founder hustle has a ceiling.', zh: '创始人单打独斗有天花板。' },
        body: {
          en: "Flattening user curves. Rising CAC. Pipeline that only moves when you're personally involved. Time for a real go-to-market motion — analyst relations, brand voice, investor narrative.",
          zh: '用户曲线变平。CAC 上升。销售管道只在你亲自跟进时才动。该建立真正的 go-to-market 动作了 —— 分析师关系、品牌语调、投资人叙事。',
        },
      },
    ],
    exercises: [
      {
        surface: 'chat',
        prompt: {
          en: "Build a bottleneck map: every workflow, decision, approval currently routed through you. Then ask Claude what happens to each one when you're unavailable for a week. The ones that stall are still over-coupled to you.",
          zh: '画一张"瓶颈地图":每一个目前经过你的工作流、决策、审批。然后问 Claude:如果你失联一周,每一项会怎样?那些卡住的,就是还跟你过度耦合的部分。',
        },
      },
      {
        surface: 'code',
        prompt: {
          en: 'Pick three ideal enterprise prospects. Ask Claude for a gap analysis: what docs, SLAs, and support infra would their procurement teams expect? Use the output to sequence work across Claude Code and Claude Cowork.',
          zh: '挑 3 个理想的企业潜在客户。让 Claude 做差距分析:他们的采购团队会要什么文档、SLA、支持基建?用结果在 Claude Code 和 Claude Cowork 之间排活儿。',
        },
      },
      {
        surface: 'code',
        prompt: {
          en: 'Identify one edge case a generic competitor would definitely get wrong in your vertical. Build a dedicated test case for it (not a unit test) from a real scenario. Every similar edge case → add it. Your test suite becomes a map of your moat.',
          zh: '在你的垂直领域里,找出一个通用型竞品一定会做错的边界情况。基于真实场景为它单独写一个测试(不是单元测试)。每次再出现类似情况,就加进去。你的测试套件,就是你护城河的地图。',
        },
      },
      {
        surface: 'chat',
        prompt: {
          en: 'Feed Claude your product\'s interaction data summary. Ask for the three highest-signal behavioral patterns + a feedback loop that turns each into a systematic model improvement. Then draft a one-page "moat narrative" explaining why a well-resourced competitor starting today couldn\'t replicate it in under two years.',
          zh: '把你产品的用户交互数据摘要喂给 Claude。让它找出 3 条信号最强的行为模式 + 把每条变成系统性模型改进的反馈回路。然后写一页"护城河叙事":为什么一个今天才开始、资源充足的竞品,在两年内复制不了。',
        },
      },
      {
        surface: 'cowork',
        prompt: {
          en: "Build a workflow-integration audit for top 10 customers: automations they've built, integrations they depend on, team workflows running through your product, your estimate of their switching cost. Surface patterns.",
          zh: '为前 10 大客户做工作流集成审计:他们在你产品上搭了什么自动化、依赖什么集成、什么团队工作流跑在你这里、你估的迁移成本。看规律。',
        },
      },
    ],
    surfaces: ['chat', 'cowork', 'code'],
    signatureQuote: {
      en: 'Your test suite becomes a map of your moat.',
      zh: '你的测试套件,就是你护城河的地图。',
    },
    color: '#a78bfa',
  },
];

export const HERO_QUOTE: L = {
  en: 'The bottlenecks are no longer what you can build, but what you choose to build.',
  zh: '瓶颈不再是你能造什么,而是你选择造什么。',
};

export const RESOURCES: { title: L; desc: L }[] = [
  {
    title: { en: 'Building AI Agents for Startups', zh: '为创业公司构建 AI 智能体' },
    desc: {
      en: 'How startups use agents to become less founder-dependent as they scale.',
      zh: '创业公司如何用智能体,让自己在规模化的过程中减少对创始人的依赖。',
    },
  },
  {
    title: { en: 'Claude Code docs', zh: 'Claude Code 文档' },
    desc: {
      en: 'From installation to advanced agentic workflows. Start with "How Claude Code works".',
      zh: '从安装到高阶智能体工作流。从 "How Claude Code works" 开始。',
    },
  },
  {
    title: { en: 'CLAUDE.md files', zh: 'CLAUDE.md 文件' },
    desc: {
      en: 'Persistent "memory" for your project. Essential reading for MVP-stage founders.',
      zh: '你的项目的持久"记忆"。MVP 阶段创始人必读。',
    },
  },
  {
    title: { en: 'Anthropic Startups Program', zh: 'Anthropic 创业项目' },
    desc: {
      en: 'Free API credits, highest publicly available rate limits, exclusive founder events.',
      zh: '免费 API 额度、公开可用的最高速率限制、创始人专属活动。',
    },
  },
];

export const FOUNDER_STORIES: { name: L; tag: L; note: L }[] = [
  {
    name: { en: 'HumanLayer · Ambral · Vulcan', zh: 'HumanLayer · Ambral · Vulcan' },
    tag: { en: 'YC F24 · W25 · S25', zh: 'YC F24 · W25 · S25' },
    note: {
      en: 'Built with Claude Code from prototype to production.',
      zh: '用 Claude Code 从原型走到生产。',
    },
  },
  {
    name: { en: 'GC AI', zh: 'GC AI' },
    tag: { en: 'Legal · in-house teams', zh: '法律 · 企业内部团队' },
    note: {
      en: 'Domain expertise turned into company-specific playbooks and risk thresholds.',
      zh: '把领域专长变成公司专属手册和风险阈值。',
    },
  },
  {
    name: { en: 'Carta Healthcare', zh: 'Carta Healthcare' },
    tag: { en: 'Clinical · 22k cases/yr', zh: '临床 · 每年 2.2 万例' },
    note: {
      en: 'Reduced data abstraction time by 66%.',
      zh: '把数据抽取时间减少了 66%。',
    },
  },
  {
    name: { en: 'Anything', zh: 'Anything' },
    tag: { en: '1.5M users', zh: '150 万用户' },
    note: {
      en: 'Non-technical founders shipping full products (incl. a recruiting platform).',
      zh: '非技术背景的创始人交付完整产品(包括一个招聘平台)。',
    },
  },
  {
    name: { en: 'Cogent', zh: 'Cogent' },
    tag: { en: 'Security · agents', zh: '安全 · 智能体' },
    note: {
      en: 'Reasoning layer for vulnerability investigation, prioritization, remediation.',
      zh: '为漏洞调查、优先级排序、修复提供推理层。',
    },
  },
  {
    name: { en: 'Wordsmith', zh: 'Wordsmith' },
    tag: { en: 'Legal · contracts', zh: '法律 · 合同' },
    note: {
      en: 'Lawyer-turned-CTO. Claude is the reasoning engine; team uses Claude Code to build the platform.',
      zh: '律师转 CTO。Claude 是推理引擎;团队用 Claude Code 构建平台。',
    },
  },
];
