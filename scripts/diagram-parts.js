"use strict";

window.surveyDiagram = (() => {
  const paths = {
    code: '<rect x="8" y="10" width="48" height="38" rx="5"/><path d="M8 21h48M25 29l-7 6 7 6m14-12 7 6-7 6m-5-14-4 16M5 54h54"/><circle cx="14" cy="16" r="1"/><circle cx="20" cy="16" r="1"/>',
    edit: '<rect x="6" y="8" width="44" height="43" rx="5"/><path d="M6 20h44M21 29l-6 5 6 5m11-10 6 5-6 5M40 45l13-13 6 6-13 13-9 3zM49 36l6 6"/><circle cx="13" cy="14" r="1"/><circle cx="19" cy="14" r="1"/>',
    database: '<ellipse cx="26" cy="12" rx="19" ry="7"/><path d="M7 12v31c0 9 38 9 38 0V12M7 23c0 9 38 9 38 0M7 34c0 9 21 9 29 5"/><circle cx="46" cy="44" r="10"/><path d="m53 51 8 8"/>',
    tree: '<rect x="23" y="4" width="18" height="15" rx="3"/><path d="M32 19v12M12 43V31h40v12M32 31v12"/><rect x="4" y="43" width="16" height="15" rx="3"/><rect x="24" y="43" width="16" height="15" rx="3"/><rect x="44" y="43" width="16" height="15" rx="3"/>',
    terminal: '<rect x="5" y="9" width="54" height="42" rx="5"/><path d="M5 21h54m-43 9 8 7-8 7m14 0h11"/><circle cx="12" cy="15" r="1"/><circle cx="18" cy="15" r="1"/><path d="M49 45v14m-7-7h14"/>',
    team: '<circle cx="32" cy="11" r="6"/><path d="M21 29v-3a11 11 0 0 1 22 0v3zM8 42a6 6 0 1 0 12 0 6 6 0 0 0-12 0M3 60v-3a11 11 0 0 1 22 0v3zM44 42a6 6 0 1 0 12 0 6 6 0 0 0-12 0M39 60v-3a11 11 0 0 1 22 0v3zM9 29l7-11m32 0 7 11M28 53h8"/>',
    feedback: '<rect x="21" y="16" width="23" height="33" rx="3"/><path d="m26 25 2 2 4-5m3 3h4m-13 9 2 2 4-5m3 3h4m-13 8h13M8 30A25 25 0 0 1 53 13l4 7m0-11v11H46M56 35A25 25 0 0 1 11 52l-4-7m0 11V45h11"/>',
    chat: '<path d="M10 8h44a5 5 0 0 1 5 5v27a5 5 0 0 1-5 5H26L13 57V45h-3a5 5 0 0 1-5-5V13a5 5 0 0 1 5-5z"/><circle cx="20" cy="26" r="2"/><circle cx="32" cy="26" r="2"/><circle cx="44" cy="26" r="2"/>',
    layers: '<path d="m32 5 27 13-27 13L5 18zM7 30l25 13 25-13M7 43l25 13 25-13"/>',
    person: '<circle cx="27" cy="15" r="10"/><path d="M8 54v-8a19 19 0 0 1 38-3"/><circle cx="47" cy="47" r="13"/><path d="m41 47 4 4 8-9"/>',
    shield: '<path d="M32 4 55 15v17c0 13-10 22-23 28C19 54 9 45 9 32V15z"/><rect x="23" y="28" width="18" height="15" rx="3"/><path d="M26 28v-6a6 6 0 0 1 12 0v6m-6 6v4"/>',
    document: '<path d="M13 4h27l12 12v43H13zM40 4v13h12M21 26h23M21 35h23M21 44h17"/>',
    book: '<path d="M32 15C23 7 9 8 4 12v40c9-4 19-3 28 5 9-8 19-9 28-5V12c-5-4-19-5-28 3v42"/>',
    chart: '<path d="M6 59h52M9 44h8v11H9zm17-12h8v23h-8zm17-15h8v38h-8zM8 30 25 19 40 9 54 5m-12 0h12v12"/>',
    target: '<circle cx="32" cy="32" r="26"/><circle cx="32" cy="32" r="17"/><circle cx="32" cy="32" r="7"/>',
    exchange: '<rect x="3" y="22" width="16" height="20" rx="3"/><rect x="45" y="22" width="16" height="20" rx="3"/><path d="M25 22h13l-5-5m5 5-5 5M39 42H26l5-5m-5 5 5 5"/>',
    clock: '<circle cx="32" cy="32" r="26"/><path d="M32 15v18l14 9"/>',
    scales: '<path d="M32 5v49M20 58h24M10 16h44M15 16 4 41h22zm34 0L38 41h22z"/>',
    image: '<rect x="5" y="6" width="54" height="51" rx="4"/><circle cx="20" cy="21" r="5"/><path d="m7 48 16-15 10 9 10-16 14 22"/>',
    chip: '<rect x="16" y="16" width="32" height="32" rx="3"/><path d="M24 5v11m8-11v11m8-11v11M24 48v11m8-11v11m8-11v11M5 24h11M5 32h11M5 40h11m32-16h11m-11 8h11m-11 8h11"/>',
    warning: '<path d="m32 6 28 50H4zM32 24v15m0 6v2"/>'
  };
  const iconById = {
    sources: "book", records: "document", systems: "layers", benchmarks: "chart", axes: "tree", practice: "terminal", gaps: "target",
    completion: "code", conversation: "chat", agents: "tree", ecosystems: "layers",
    interaction: "chat", architecture: "chip", deployment: "code", orchestration: "layers", oversight: "person",
    editing: "edit", context: "database", planning: "tree", tools: "terminal", collaboration: "team", feedback: "feedback",
    controlled: "chart", maintainers: "clock", trust: "person", "benchmark-gap": "target", verification: "scales", governance: "warning",
    state: "database", interop: "exchange", security: "shield", multimodal: "image", formal: "feedback", humans: "team", legacy: "code",
    "layer-governance": "shield", "layer-orchestration": "tree", "layer-agents": "exchange", "layer-tools": "code"
  };
  const axisValues = {
    interaction: [["Completion", "Conversational", "Agentic task", "Lifecycle-wide target"], ["代码补全", "对话生成", "智能体任务", "全生命周期目标"]],
    architecture: [["Fixed pipeline", "Single agent", "Multi-agent", "Undisclosed"], ["固定流水线", "单智能体", "多智能体", "未披露"]],
    deployment: [["IDE", "CLI", "Web / cloud", "Library / framework"], ["IDE", "CLI", "Web／云端", "开发库／框架"]],
    orchestration: [["Self-contained", "Framework-managed", "Protocol-mediated", "Undisclosed"], ["自包含", "框架托管", "协议中介", "未披露"]],
    oversight: [["Continuous steering", "Approval-gated", "Completion review", "Exception only", "Undisclosed"], ["持续引导", "审批门控", "完成后审查", "仅异常时介入", "未披露"]]
  };
  const examples = {
    completion: "Codex · GitHub Copilot", conversation: "ChatGPT", agents: "SWE-agent · OpenHands", ecosystems: "Claude Code · MCP · Xcode 26.3"
  };
  function icon(id) {
    const holder = document.createElement("span");
    holder.className = "diagram-icon";
    holder.setAttribute("aria-hidden", "true");
    holder.innerHTML = '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' + (paths[iconById[id] || id] || paths.layers) + '</svg>';
    return holder;
  }
  function groups(data) {
    if (data.id === "evidence") {
      return [
        {title: ["Productivity & trust", "生产力与信任"], layout: "evidence", items: data.groups[0].items.slice(0, 3)},
        {title: ["Evaluation & governance", "评测与治理"], layout: "evidence", items: data.groups[0].items.slice(3)}
      ];
    }
    if (data.id === "overview") {
      const [sources, axes, practice, gaps] = data.groups[0].items;
      return [
        {title: ["Evidence: corpus & rigor", "证据：语料库与研究范围"], layout: "corpus", items: [
          {...sources, id: "records", tag: "18,261", title: ["Discovery records", "跨库去重记录"], summary: ["arXiv · Semantic Scholar · DBLP", "arXiv · Semantic Scholar · DBLP"]},
          {...sources, tag: "154", title: ["Graded sources", "分级证据信源"], summary: ["92 peer-reviewed papers", "92 篇同行评审论文"]},
          {...axes, id: "systems", tag: "12", title: ["Representative systems", "代表系统"], summary: ["Five independent dimensions", "五个独立描述维度"]},
          {...gaps, id: "benchmarks", tag: "14", title: ["Audited benchmarks", "核查基准"], summary: ["0 assess human collaboration", "0 个评估人机协作"]}
        ]},
        {title: ["The five-dimensional taxonomy", "五维分类框架"], layout: "axes", items: window.surveyExplorerData[2].groups[0].items},
        {title: ["What the survey connects", "论文连接的分析主线"], layout: "map", items: [practice, gaps]}
      ];
    }
    if (data.id === "outlook") {
      return [
        {title: ["A candidate four-layer stack", "四层互操作协议栈假说"], layout: "stack", items: [
          {id:"layer-governance", tag:"04", title:["Governance & security", "治理与安全"], summary:["Permissions · auditing · accountability", "权限隔离 · 审计 · 责任归属"], body:["This analytical layer concerns authorization, trust, failure isolation, and responsibility across tools and organizations. It is part of a proposed research framing, not evidence that an industry-wide stack has been standardized.", "这一分析层关注工具与组织之间的授权、信任、失败隔离和责任归属。它是论文提出的研究分层，不代表行业已经形成统一的标准协议栈。"], source:"10.2–10.3"},
          {id:"layer-orchestration", tag:"03", title:["Orchestration", "编排调度"], summary:["Task routing · state · recovery", "任务路由 · 状态共享 · 故障恢复"], body:["Orchestration assigns work, carries state between steps, and coordinates recovery. Research must establish how these mechanisms compose across frameworks, including their failure and permission boundaries.", "编排负责分配任务、在步骤间传递状态并协调失败恢复。研究需要检验这些机制能否跨框架组合，并说明其失败与权限边界。"], source:"10.2"},
          {id:"layer-agents", tag:"02", title:["Agent communication", "智能体协作（A2A）"], summary:["Delegation · exchange of results", "任务委派 · 结果交换"], body:["A2A addresses communication between agents. Protocol compatibility alone does not establish secure delegation or equivalent behavior across implementations; trust and version negotiation still need evaluation.", "A2A 处理智能体间通信。名义上的协议兼容，不能单独证明委派安全或不同实现的行为一致；信任与版本协商仍需要验证。"], source:"4.4 · 10.2"},
          {id:"layer-tools", tag:"01", title:["Tool access", "工具访问（MCP）"], summary:["Repository · terminal · external tools", "代码库 · 终端 · 外部工具"], body:["MCP provides a client–server interface for tools, resources, and prompts. It describes an integration boundary; permission enforcement and safe execution remain responsibilities of the connected hosts and tools.", "MCP 为工具、资源和提示提供客户端—服务端接口，描述集成边界。权限约束与安全执行仍由相连的宿主和工具承担。"], source:"4.4 · 10.2"}
        ]},
        {...data.groups[0], title:["Seven open research directions", "七大开放研究方向"]}
      ];
    }
    return data.groups;
  }
  return { icon, groups, axisValues, examples };
})();
