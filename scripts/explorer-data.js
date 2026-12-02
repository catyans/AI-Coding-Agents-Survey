"use strict";

// Editorial summaries of the survey; section numbers refer to the published paper.
// Each text pair is [English, Chinese]. No external requests are needed to explore.
window.surveyExplorerData = (() => {
  const topic = (id, title, summary, body, source, tag = "") => ({ id, title, summary, body, source, tag });
  const group = (title, layout, items) => ({ title, layout, items });
  return [
    {
      id: "overview",
      title: ["How the survey fits together", "论文讨论了哪些问题"],
      intro: ["Start with the sources, then explore the systems, their effects, and the questions ahead.", "从参考资料、系统比较、实际效果和研究问题四个方面了解论文。"],
      groups: [group(["Four ways into the paper", "四个阅读入口"], "map", [
        topic("sources", ["References and sources", "参考文献与资料"],
          ["154 sources, organized into four evidence tiers.", "154 篇文献及资料，按来源分为四类。"],
          ["Reproducible searches yielded 18,261 cross-database unique records. The survey then selected 154 relevant sources: 92 peer-reviewed papers, 30 preprints, 20 vendor or survey sources, and 12 contextual or news sources. This is a structured scoping survey; the discovery counts are not a complete manual screening log.", "检索得到 18,261 条跨库去重记录，论文按相关性选取其中 154 项资料：92 篇同行评审论文、30 篇预印本、20 项厂商或调查资料，以及 12 项背景或新闻资料。论文采用结构化范围综述方法，检索数量不等同于完整的人工筛选记录。"], "1.4", "154"),
        topic("axes", ["Comparing coding systems", "编程系统比较"],
          ["Five dimensions describe 12 representative systems.", "用五个维度描述 12 个代表系统。"],
          ["The taxonomy separates interaction, architecture, deployment, orchestration, and human oversight. Each system receives one primary value per dimension for its documented reference implementation. Unknown commercial internals remain undisclosed instead of being inferred from marketing claims.", "论文从交互方式、计算架构、部署形态、编排模式和人工监督五个方面比较系统。分类依据公开文档中的参考实现，每个维度只记一种主要类型；无法确认的内部设计标为“未披露”。"], "3", "5 × 12"),
        topic("practice", ["From implementation to outcomes", "从实现机制到实际效果"],
          ["Connect technical design with the developer’s work.", "把技术设计与开发者的工作放在一起看。"],
          ["The paper connects six technical pillars with applications across the software lifecycle, commercial context, and human evidence. Benchmark capability, business performance, and developer adoption answer different questions and are evaluated separately.", "论文介绍六项核心技术，讨论它们在软件开发中的应用，并整理商业数据与开发者研究。技术评测、商业表现和开发者使用情况反映不同问题，需要分别看待。"], "4–7", "6"),
        topic("gaps", ["Evaluation gaps and open questions", "评测缺口与开放问题"],
          ["14 benchmarks examined; seven research directions.", "核查 14 个基准，提出七个研究方向。"],
          ["None of the 14 benchmarks reviewed captures human collaboration. The research agenda therefore extends beyond patch success to long-horizon state, interoperability, security, multimodal specifications, verification, human collaboration, and legacy modernization.", "论文比较的 14 个基准均未评估人机协作。除了补丁能否通过测试，还需要研究长期任务状态、工具互操作、安全、多模态需求、输出验证、人机协作和遗留系统更新。"], "8–10", "0 / 14")
      ])]
    },
    {
      id: "evolution",
      title: ["Four overlapping changes in development", "四种并存的开发方式"],
      intro: ["The emphasis shifts over time. Newer interfaces do not replace earlier ones or establish greater autonomy.", "代码补全、对话生成、仓库级任务和工具协作逐渐出现，至今仍在同时使用。"],
      groups: [group(["2021 → February 2026", "2021 → 2026 年 2 月"], "timeline", [
        topic("completion", ["Code completion", "代码补全"],
          ["Suggestions inside the code you are already writing.", "在正在编写的代码中提供局部建议。"],
          ["Systems such as Codex and GitHub Copilot emphasized token-, line-, and function-level suggestions. The developer continually selects, edits, and integrates the output. A suggestion’s acceptance rate alone does not measure its correctness or the time it ultimately saves.", "Codex、GitHub Copilot 等工具侧重 Token、行或函数级建议。开发者持续选择、修改并整合输出。建议被接受的比例本身不能说明代码正确性，也不能直接换算为节省的时间。"], "1.1 · 4.1", "2021–2022"),
        topic("conversation", ["Conversational generation", "对话式生成"],
          ["Describe a task, discuss a solution, then integrate it.", "描述需求、讨论方案，再把代码整合进项目。"],
          ["Natural-language interfaces allow users to request explanations, code, and revisions in a conversation. The work unit grows beyond an inline suggestion, but a generated response does not by itself imply that the system can navigate a repository or validate a change.", "自然语言界面让用户通过对话请求解释、生成代码并提出修改。处理的任务不再局限于行内补全，但生成一段回答并不代表系统能够自主浏览仓库或验证修改。"], "1.1 · 3.2", "2022–2024"),
        topic("agents", ["Repository-scale agents", "仓库级智能体"],
          ["Read files, make changes, run tools, and use feedback.", "读文件、做修改、运行工具，并根据反馈调整。"],
          ["From 2024, systems such as SWE-agent and OpenHands targeted bounded multi-step tasks: locating relevant code, editing files, running tests, and revising a patch. Their control loops and human approval points must be described separately.", "从 2024 年起，SWE-agent、OpenHands 等系统面向有明确边界的多步任务：定位代码、编辑文件、运行测试和修改补丁。系统如何安排下一步操作，以及何时需要人工批准，是两个需要分别考虑的问题。"], "1.1 · 3", "2024–2025"),
        topic("ecosystems", ["Ecosystem integration", "工具与平台集成"],
          ["Agents connect with tools, frameworks, and platforms.", "智能体与工具、框架和开发平台连接。"],
          ["By the February 2026 cutoff, the discussion also covered Claude Code, protocol integration, and Xcode 26.3. MCP concerns tool access; A2A concerns agent communication. These developments do not establish reliable production-grade autonomy across the full software lifecycle.", "截至 2026 年 2 月，讨论已扩展到 Claude Code、协议集成与 Xcode 26.3。MCP 处理工具访问，A2A 处理智能体间通信。这些进展尚不能证明生产级软件全生命周期的可靠自治。"], "1.1 · 4.4 · 10.2", "2025–2026.02")
      ])]
    },
    {
      id: "taxonomy",
      title: ["Five questions to describe a coding system", "用五个问题描述一个编程系统"],
      intro: ["Architecture and human oversight are separate dimensions. Expand an axis to see its coding rule.", "架构与人工监督分别判断。浏览每个维度，查看分类时具体问什么。"],
      groups: [group(["One primary value per dimension", "每个维度记录一种主要类型"], "axes", [
        topic("interaction", ["Interaction paradigm", "交互范式"], ["What unit of work does the user hand over?", "用户把哪类任务交给系统？"],
          ["Values range from completion and conversational responses to bounded agentic tasks and a lifecycle-wide target. The last category describes intended scope, not verified end-to-end reliability. A product name containing “autonomous” does not determine its category.", "从代码补全、对话回答，到有边界的多步智能体任务，再到全生命周期目标。最后一类描述的是目标范围，而非已验证的端到端可靠性。产品名称中的“自主”不决定其分类。"], "3.1–3.2", "01"),
        topic("architecture", ["Computational architecture", "计算架构"], ["How many adaptive loops determine actions?", "有几个自适应推理或控制回路决定行动？"],
          ["A fixed pipeline has no adaptive loop; a single-agent system has one; a multi-agent system has two or more. Agentless is coded as a fixed localization–repair pipeline. Human involvement is deliberately excluded from this dimension; missing architectural evidence is marked undisclosed.", "固定流水线没有自适应回路，单智能体有一个，多智能体有两个或以上。Agentless 按预定的定位—修复流程归为固定流水线。这个维度不计入人的参与；缺少架构证据时标为未披露。"], "3.1 · 3.3", "02"),
        topic("deployment", ["Deployment form", "部署形态"], ["Where does the developer use the system?", "开发者主要通过什么界面使用系统？"],
          ["The primary surface is an IDE, command-line interface, web/cloud application, or library/framework. Classification follows the documented reference implementation; optional secondary interfaces do not produce multiple labels for the same cell.", "主界面可以是 IDE、命令行、Web／云端，或开发库／框架。分类以文档中的参考实现为准；同时提供其他可选界面时，仍按主要使用方式分类。"], "3.1 · 3.4", "03"),
        topic("orchestration", ["Orchestration mode", "编排模式"], ["How are tools and other agents connected by default?", "默认如何组合外部工具或其他智能体？"],
          ["The categories are self-contained, framework-managed, protocol-mediated, and undisclosed. An optional MCP plug-in alone is insufficient to classify a system as protocol-mediated; the protocol must be its documented default integration mechanism.", "分为自包含、框架托管、协议中介与未披露。仅提供可选 MCP 插件，并不足以归为协议中介；协议应当是文档说明的默认集成机制。"], "3.1 · 3.5", "04"),
        topic("oversight", ["Human oversight", "人工监督"], ["At which control point must a person intervene?", "人默认在哪个控制点介入？"],
          ["Modes include continuous steering, approval-gated actions, review at completion, exception-only escalation, and undisclosed. In the survey’s reference coding, Cursor Agent and Claude Code use approval gates, while SWE-agent uses completion review. Their shared single-agent architecture does not make these oversight policies equivalent.", "包括持续引导、操作前审批、完成后审查、仅在异常时介入，以及未披露。在论文考察的实现中，Cursor Agent 和 Claude Code 需要操作前审批，SWE-agent 采用完成后审查。同为单智能体，也可以采用不同的监督方式。"], "3.1 · 3.6", "05")
      ])]
    },
    {
      id: "engineering",
      title: ["Capability comes from the whole system", "能力来自整个系统"],
      intro: ["Explore six technical pillars, then compare the design choices they introduce.", "浏览六项技术，了解它们解决什么问题；再对照下方的工程取舍，比较各自的代价。"],
      groups: [
        group(["Six technical areas", "六项核心技术"], "pillars", [
          topic("editing", ["Code understanding & editing", "代码理解与编辑"], ["FIM · structured diffs · targeted patches", "FIM 填充 · Diff 补丁 · 局部修改"],
            ["Repository work usually means changing existing code. The system first locates the relevant region, then proposes an insertion or patch while preserving surrounding behavior. Fill-in-the-middle and structured diffs support this workflow; passing checks remains a separate requirement.", "仓库任务通常要修改已有代码。系统先定位相关区域，再生成插入内容或补丁，并尽量保持周围代码的行为。FIM 与结构化 Diff 支持这种工作方式；修改是否正确仍需要独立检查。"], "4.1", "01"),
          topic("context", ["Repository context", "仓库级上下文"], ["RAG · repository maps · long context", "RAG 检索 · 仓库结构图 · 长上下文"],
            ["Search, retrieval, and structural summaries make relevant symbols, dependencies, and conventions available within a limited budget. Aider’s repository map is one example. Including more source text does not ensure that a model uses it effectively; selection quality and inference cost both matter.", "搜索、检索和结构摘要在有限预算内提供相关符号、依赖关系与项目约定，Aider 的 repository map 是其中一个例子。放入更多源代码，并不保证模型能有效利用；选择质量与推理成本都需要考虑。"], "4.2", "02"),
          topic("planning", ["Planning & decomposition", "规划与任务分解"], ["Task dependencies · exploration · revision", "任务依赖 · 代码探索 · 迭代修正"],
            ["A task can be decomposed from repository to file, function, and line, with dependencies between subtasks. Agents alternate between gathering information and making changes. More iterations are not automatically better: stopping rules, token budgets, and feedback quality affect the result.", "任务可以沿仓库、文件、函数、代码行逐级分解，同时记录子任务依赖。智能体在收集信息与实施修改之间切换。迭代更多次并不必然更好：停止条件、Token 预算与反馈质量都会影响结果。"], "4.3", "03"),
          topic("tools", ["Tools & environment", "工具与环境集成"], ["Terminal · ACI · MCP / A2A", "终端 · ACI · MCP／A2A"],
            ["The host validates and executes tool calls, then returns results to the agent. The agent–computer interface (ACI) shapes what the agent can see and do. MCP exposes tools and resources; A2A addresses communication between agents. Permissions and reliable execution still require host-side controls.", "宿主验证并执行工具调用，再把结果返回给智能体。智能体—计算机接口（ACI）决定系统如何观察与操作环境。MCP 暴露工具和资源，A2A 处理智能体间通信；权限与可靠执行仍需要宿主侧控制。"], "2.3.2 · 4.4", "04"),
          topic("collaboration", ["Multi-agent collaboration", "多智能体协作"], ["Roles · review · shared state", "角色分工 · 相互审查 · 共享状态"],
            ["Systems can assign planning, implementation, and review to different agents. Separable tasks may run concurrently, but messages, stale state, conflicting edits, and merge order add costs. A fair comparison holds model, tools, compute budget, and stopping rules constant.", "系统可以把规划、实现与审查分给不同智能体。可拆分任务能够并行处理，但通信、过期状态、修改冲突和合并顺序会带来额外成本。公平比较需要控制模型、工具、计算预算与停止条件。"], "4.5 · 4.7", "05"),
          topic("feedback", ["Feedback & adaptation", "反馈与自适应"], ["Tests · reflection · memory", "测试反馈 · 反思 · 记忆"],
            ["Execution failures can guide another attempt; previous solutions can be retrieved as examples. This does not necessarily update the model’s parameters. Evaluation should report refinement rounds, latency, and selection cost, and check whether stored experience propagates stale or incorrect information.", "执行失败可以指导下一轮尝试，过去的解法也可以作为示例检索。这不一定涉及更新模型参数。评测应报告修正轮数、延迟与筛选成本，并检查历史经验是否传播了过期或错误信息。"], "4.6", "06")
        ]),
        group(["Design choices & their costs", "工程取舍与代价"], "tradeoffs", [
          topic("retrieval-context", ["RAG retrieval ↔ Long context", "RAG 检索 ↔ 超长上下文"], ["Selection coverage versus prompt cost.", "比较检索覆盖与上下文成本。"],
            ["RAG selects relevant material from large repositories, but omitted dependencies remain unavailable. Long context includes more material, at greater inference cost and with possible attention failures. Hybrid designs combine the two; evidence at matched cost is still limited.", "RAG 从大型仓库中挑选相关内容，但漏掉的依赖无法参与推理。长上下文纳入更多材料，同时增加推理成本，也可能出现注意力失效。两者可以结合；相同成本下的对照证据仍有限。"], "4.7"),
          topic("agent-count", ["Single agent ↔ Multiple agents", "单智能体 ↔ 多智能体"], ["Specialization must justify coordination overhead.", "分工收益需要覆盖协作开销。"],
            ["One agent avoids inter-agent coordination. Multiple agents allow specialization, but introduce shared-state and communication failures. Agent count alone cannot explain cross-paper score differences. Compare task success, tokens, latency, and coordination errors under matched settings.", "单智能体避免了智能体间的协调。多智能体能形成专业分工，也引入共享状态与通信失效。不同论文间的分数差异不能只归因于智能体数量，应在相同设置下比较成功率、Token、延迟与协调错误。"], "4.7"),
          topic("adaptive-fixed", ["Adaptive agent ↔ Fixed pipeline", "自由规划 Agent ↔ 固定流水线"], ["Flexible recovery versus predictable control flow.", "比较灵活恢复与可预测流程。"],
            ["An adaptive loop can choose new actions and backtrack. Agentless instead uses predetermined localization and repair stages. Fixed control flow reduces execution variability but cannot recover beyond its designed stages. Compare both with the same model, budget, and evaluation harness.", "自适应回路能够选择新动作并回退；Agentless 则采用预定的定位与修复阶段。固定流程降低执行路径的变化，但不能超出设计好的阶段恢复。比较时应使用相同模型、预算和评测环境。"], "4.7"),
          topic("autonomy-control", ["Unattended execution ↔ Human control", "自主执行 ↔ 人工审批"], ["Less steering can mean more review later.", "减少过程引导，可能增加事后审查。"],
            ["Longer unattended runs can reduce active steering while producing more unfamiliar output to inspect. The suitable approval policy depends on task risk and operator experience. Measure implementation, review, defects, and recovery separately rather than equating autonomy with productivity.", "较长的无人干预执行可以减少实时引导，也可能产生更多需要人工检查的陌生代码。合适的审批策略取决于任务风险与使用者经验，应分别测量实现时间、审查、缺陷和恢复成本。"], "4.7 · 7.3"),
          topic("model-interface", ["Model capability ↔ Interface design", "模型能力 ↔ 接口与执行环境"], ["A constraint across all four choices above.", "模型、接口和执行环境都会影响结果。"],
            ["Tool schemas, output formatting, editing primitives, and error feedback affect whether model capability becomes a successful action. SWE-agent’s interface ablations show material differences within its evaluated setup. This supports reporting the harness alongside the model, not a universal claim that interfaces always matter more.", "工具参数、输出格式、编辑操作与错误反馈会影响模型能力能否转化为有效行动。SWE-agent 的接口消融在其研究设置中观察到明显差异。这说明应同时报告模型与执行环境，而非断言接口永远比模型更重要。"], "2.3.2 · 4.7")
        ])
      ]
    },
    {
      id: "evidence",
      title: ["What do these numbers actually measure?", "这些数字，究竟测量了什么？"],
      intro: ["Open a result to inspect its population, task, and interpretation. These studies should not be pooled into a single effect.", "查看每项研究的参与者、任务和实验条件。不同研究的结果不能直接合并。"],
      groups: [group(["Read the result together with its conditions", "把结果与研究条件一起读"], "evidence", [
        topic("controlled", ["Faster on a controlled task", "受控任务中的提速"], ["Peng et al. · one task and participant sample", "Peng 等 · 特定任务与参与者样本"],
          ["The study reported 55% faster completion in its controlled setting. The finding supports a benefit for that task and sample; it does not establish an average improvement across production development, maintenance, review, or every level of expertise.", "该研究报告，在特定受控任务中，参与者完成任务的速度快了约 55%。这一结果适用于研究中的任务与参与者，不能直接推算为日常开发、维护或代码审查的平均效率提升。"], "7.3", "55%"),
        topic("maintainers", ["More time on familiar repositories", "熟悉仓库中的耗时增加"], ["METR · experienced open-source developers", "METR · 有经验的开源开发者"],
          ["Experienced developers on familiar repositories took 19% longer with the evaluated tools, despite predicting a speedup. The result concerns that population, task sample, and tool generation. It neither measures novices nor shows that all AI assistance reduces productivity.", "在评测的工具条件下，熟悉仓库的资深开发者耗时增加 19%，尽管他们预期会提速。这一结果限定于该人群、任务样本与工具版本，没有测量新手，也不能说明所有 AI 辅助都会降低效率。"], "7.3", "+19%"),
        topic("trust", ["Use and trust can diverge", "使用意愿与信任可以不同步"], ["Stack Overflow Developer Survey 2025", "Stack Overflow 2025 开发者调查"],
          ["84% of respondents reported using or planning to use AI tools, while 46% distrusted output accuracy. These measure use or intent and trust, respectively. Neither figure independently demonstrates effective adoption, productivity, or abandonment.", "84% 的受访者表示正在使用或计划使用 AI 工具，46% 不信任输出的准确性。这两个数字分别反映使用情况和信任程度，不能单独说明工具是否提高了效率，或开发者是否会继续使用。"], "7.3", "84% / 46%"),
        topic("benchmark-gap", ["Human collaboration is missing", "人机协作尚未进入这组评测"], ["Scope of the 14 benchmarks reviewed in the paper", "限定于论文核查的 14 个基准"],
          ["None of the benchmarks reviewed captures human collaboration. A patch passing automated tests therefore leaves review effort, interaction cost, accepted defects, and later maintenance largely unmeasured. This is a finding about the set reviewed, not every benchmark that might exist.", "论文比较的 14 个基准均未评估人机协作。即使补丁通过自动化测试，人工审查、沟通、遗漏缺陷和后续维护的成本仍未得到充分衡量。这一结论针对论文考察的基准。"], "8.2 · 8.4", "0 / 14"),
        topic("verification", ["Understanding differences in benchmark scores", "怎样理解基准分数的差异"], ["Verified and Pro measure different task distributions.", "Verified 与 Pro 的任务分布不同。"],
          ["A gap between SWE-bench Verified and Pro scores does not by itself diagnose contamination or benchmark gaming. Difficulty, language coverage, task distribution, and evaluation conditions also differ. Claims of test defects or data exposure require direct evidence.", "SWE-bench Verified 与 Pro 之间的分数差距，本身不能证明数据污染或针对基准“刷分”。难度、语言覆盖、任务分布与评测条件也有差异；测试缺陷或数据泄漏需要直接证据。"], "8.1", "Verified / Pro"),
        topic("governance", ["Review and accountability in practice", "实际项目中的审查与责任"], ["Reported incidents illustrate review and accountability problems.", "从公开报道的事件看审查和责任划分问题。"],
          ["The paper discusses reported open-source contribution and accountability incidents as motivating cases. They point to review, permission, and responsibility boundaries, but cannot establish how frequent such incidents are or identify general causal effects.", "论文讨论了开源项目中与 AI 贡献有关的公开事件，关注代码审查、操作权限和责任划分。个别事件可以说明具体问题，但无法据此判断这类问题有多普遍。"], "9", ["Case evidence", "事件案例"])
      ])]
    },
    {
      id: "outlook",
      title: ["Questions for the next generation of agents", "下一代编程智能体，需要回答什么？"],
      intro: ["Seven open research directions. Expand each to see what would need to be tested.", "七个研究方向，以及各自需要解决的问题。"],
      groups: [group(["From system state to human collaboration", "从系统状态到人机协作"], "outlook", [
        topic("state", ["Long-horizon state", "长周期任务与持久状态"], ["Keep progress coherent across sessions.", "跨会话保持一致的任务进度。"],
          ["How can a system preserve useful state without accumulating stale context? How can it detect an early planning error before it compounds? Evaluation must include dependent changes and recovery across sessions, beyond isolated issue resolution.", "如何保留有用状态，同时避免过期上下文不断积累？怎样在早期规划错误扩大前发现并纠正？评测需要覆盖跨会话的依赖修改与失败恢复，而不只是孤立 Issue。"], "10.1", "01"),
        topic("interop", ["Interoperability", "互操作与协议标准化"], ["Move beyond nominal protocol compatibility.", "检查不同工具和智能体能否可靠协作。"],
          ["The paper proposes four analytical layers: tool access, agent communication, orchestration, and governance. This is a research framing, not an established stack. Open questions include version negotiation, authorization, failure isolation, and cross-organization trust.", "论文提出工具访问、智能体通信、编排调度、治理四个分析层次。这是研究框架，并非既定行业协议栈。开放问题包括版本协商、授权、失败隔离与跨组织信任。"], "10.2", "02"),
        topic("security", ["Compositional security", "组合能力与安全"], ["Safe tools can become unsafe in combination.", "多个工具组合使用时，需要重新检查权限。"],
          ["Research should examine tool contracts, provenance, auditing, and least-privilege composition. The central question is whether combined permissions can create unintended information flows or authority that no individual tool appears to grant.", "需要研究工具契约、来源追踪、自动审计与最小权限组合。核心问题是：多个权限叠加之后，是否会产生单个工具看似没有授予的信息流或操作能力？"], "10.3", "03"),
        topic("multimodal", ["Multimodal specifications", "多模态规格与交互"], ["Connect wireframes, diagrams, screenshots, and code.", "连接线框图、架构图、截图与代码。"],
          ["Real requirements arrive in multiple forms. Evaluation should test whether equivalent intent expressed as text, a diagram, or a screenshot leads to correct software behavior. Initial multimodal benchmarks provide infrastructure but do not settle the evaluation methodology.", "真实需求以多种形式出现。评测应检查同一意图用文字、图示或截图表达时，是否能得到正确的软件行为。已有多模态基准提供了起点，但评测方法仍需研究。"], "10.4", "04"),
        topic("formal", ["Verifiable outputs", "输出的形式化验证"], ["Check specified properties independently of the generator.", "独立于生成者检查指定性质。"],
          ["Theorem proving, model checking, and property-based testing can provide checkable evidence about specified properties. A proof or passed check does not establish that the specification itself captures every requirement; specification adequacy remains a separate problem.", "定理证明、模型检查与基于性质的测试，可以为指定性质提供可检查的证据。证明成立或检查通过，并不代表规格已经覆盖全部需求；规格是否充分仍是另一个问题。"], "10.5", "05"),
        topic("humans", ["Human–agent collaboration", "人机协作与认知模型"], ["Measure review and coordination, not just coding time.", "把审查与协调纳入成本。"],
          ["Experiments should vary expertise and task familiarity directly. Promising questions include risk-sensitive autonomy, shared plans, and calibrated uncertainty. Team-level studies need to measure review and coordination costs alongside individual completion time.", "实验应直接改变参与者经验与任务熟悉程度。值得研究的议题包括随风险调整自治程度、共享规划与准确表达不确定性。团队评测还应把审查与协调成本和个人完成时间一起测量。"], "10.6", "06"),
        topic("legacy", ["Legacy modernization", "遗留系统现代化"], ["Preserve behavior and undocumented business rules.", "保留原有行为，以及文档未记录的业务规则。"],
          ["Representative evaluations should test semantic equivalence, cross-language translation failures, review burden, and gradual migration. Market forecasts cannot substitute for evidence that a system preserves the behavior of legacy software.", "有代表性的评测应检验语义等价、跨语言翻译失效、审查负担与渐进迁移。市场预测不能替代对遗留软件行为保持能力的技术验证。"], "10.7", "07")
      ])]
    }
  ];
})();
