"use strict";

(() => {
  const $ = (id) => document.getElementById(id);

  const figures = [
    {
      file: "overview-editorial.png",
      label: "SURVEY MAP",
      language: "en",
      en: [
        "A map of agentic development",
        "The auditable evidence corpus, five-dimensional taxonomy, and the survey’s four analytical pillars in one glance.",
        [
          "18,261 deduplicated discovery records distilled into 154 graded sources (92 peer-reviewed).",
          "Five orthogonal axes decouple computational architecture from human oversight.",
          "Separates technical capability from commercial traction and real-world developer adoption."
        ]
      ],
      zh: [
        "一张图看懂综述框架",
        "从分级证据库、五维分类法到四大分析主线，快速建立整篇综述的全局视角。",
        [
          "18,261 条跨库去重记录 → 154 个分级信源（92 篇同行评审）。",
          "五个正交维度，将“计算架构”与“人工监督”分开讨论。",
          "严格区分技术能力、商业表现与真实开发采用三类证据。"
        ]
      ]
    },
    {
      file: "timeline-editorial.png",
      label: "EVOLUTION",
      language: "zh",
      en: [
        "From completion to ecosystems (2021–Feb 2026)",
        "Four overlapping phases show shifting focus—not one-way replacement.",
        [
          "2021–2024: Inline completion (Codex, Copilot) expanded into conversational synthesis (ChatGPT).",
          "2024–2026.02: Repository-scale agents (SWE-agent, OpenHands, Claude Code) met protocol & IDE integration (MCP, Xcode 26.3).",
          "Key boundary: No reliable production-grade verification of lifecycle-wide autonomy existed by Feb 28, 2026."
        ]
      ],
      zh: [
        "从代码补全到智能体生态（2021—2026.02）",
        "交互重心沿四个重叠阶段持续上移，但四类模式长期并存，而非单向淘汰。",
        [
          "2021–2024：从 Token/行级代码补全（Codex、Copilot）扩展至自然语言对话生成。",
          "2024–2026.02：迈向仓库导航与终端闭环（SWE-agent、OpenHands）及生态原生集成（Claude Code、MCP、Xcode 26.3）。",
          "证据范围：截至 2026 年 2 月 28 日，尚无可靠的生产级全生命周期自治验证。"
        ]
      ]
    },
    {
      file: "taxonomy-editorial.png",
      label: "TAXONOMY",
      language: "zh",
      en: [
        "Five dimensions, independent risk boundaries",
        "Each system takes exactly one primary value per axis; opaque commercial internals stay explicitly undisclosed.",
        [
          "Five orthogonal axes: Interaction, Architecture, Deployment, Orchestration, and Human Oversight.",
          "Same architecture, different oversight: Cursor / Claude Code / Aider are approval-gated, while SWE-agent / AutoCodeRover review at completion.",
          "Methodological honesty: Agentless is coded as a fixed pipeline; Devin’s unverified internals stay Undisclosed."
        ]
      ],
      zh: [
        "五个维度，看清 AI 编程系统差异",
        "每个系统在每维仅取唯一主值，将计算架构与人工监督分开讨论。",
        [
          "五维正交：交互范式、计算架构、部署形态、编排模式、人工监督。",
          "同构不同监督：同为单智能体，Cursor / Claude Code / Aider 默认审批门控，SWE-agent / AutoCodeRover 为完成后审查。",
          "按公开实现分类：Agentless 属于固定流水线；Devin 的内部架构与监督模式标为“未披露”。"
        ]
      ]
    },
    {
      file: "technical-editorial.png",
      label: "ENGINEERING",
      language: "zh",
      en: [
        "Capability is a systems question, not just model scale",
        "Six technical pillars and five engineering trade-offs connect base models, repository context, tool interfaces, and control loops.",
        [
          "Six pillars: FIM/diff editing, repo-level context (RAG + Repo Maps), planning (ReAct/ACE), tool interfaces (ACI/MCP/A2A), multi-agent coordination, and test feedback.",
          "Core trade-offs: RAG vs. long context, single vs. multi-agent, and autonomous loops vs. fixed pipelines (Agentless).",
          "Harness impact: Agent–computer interfaces (ACI) and approval gates can shift outcomes as strongly as base-model scaling."
        ]
      ],
      zh: [
        "能力来自系统，不止来自基座模型",
        "六大技术支柱与五大工程权衡，揭示上下文、工具接口与控制回路如何共同决定系统上限。",
        [
          "六大支柱：精准编辑（FIM/Diff）、仓库上下文、规划分解（ReAct/ACE）、工具集成（ACI/MCP/A2A）、多智能体协作与反馈自适应。",
          "五大权衡：RAG vs. 长上下文、单智能体 vs. 多智能体、自由 Agent vs. 固定流水线（Agentless）、高自治 vs. 人工可控、模型规模 vs. ACI 脚手架。",
          "核心启示：更复杂的架构并不必然更强，脚手架与接口设计常与模型升级同等关键。"
        ]
      ]
    },
    {
      file: "evidence-editorial.png",
      label: "EVIDENCE",
      language: "zh",
      en: [
        "Read productivity claims and benchmark scores in context",
        "Separating capability, trust, and task completion exposes critical blind spots across 14 audited benchmarks.",
        [
          "Productivity paradox: 84% use/plan to use AI yet 46% distrust accuracy; Peng et al. saw +55% speed on a bounded task while METR measured +19% time for experienced maintainers.",
          "Evaluation turning point: 0 / 14 benchmarks assess human collaboration; SWE-bench Verified hit test-defect & exposure limits at 80.9% (Feb 2026).",
          "Early governance signals: Low-quality AI submissions (curl) and autonomy boundary incidents (matplotlib) demand verifiable controls."
        ]
      ],
      zh: [
        "把生产力结论与基准跑分放回具体背景",
        "将技术能力、商业指标与真实采用拆开检视，直面生产力差异、评测缺口与治理问题。",
        [
          "生产力与信任张力：84% 使用/计划使用与 46% 不信任并存；受控任务提速 55% 与 METR 资深维护者多耗时 19% 不可直接合并。",
          "评测盲区与拐点：14 个主流基准中 0 个测人机协作；SWE-bench Verified → Pro 转型提醒需直接审计污染与测试缺陷。",
          "现实治理信号：curl 终止悬赏与 matplotlib 责任边界事件推动权限隔离与审核机制研究。"
        ]
      ]
    },
    {
      file: "future-editorial.png",
      label: "RESEARCH OUTLOOK",
      language: "zh",
      en: [
        "Toward a verifiable, governable agent ecosystem",
        "A candidate four-layer interoperability stack and seven open research directions for the next five years.",
        [
          "Four-layer analytical hypothesis: Tool Access (MCP) → Agent Collaboration (A2A) → Orchestration → Governance & Security (not yet a settled standard).",
          "Systems & safety agenda: Long-horizon persistent state, protocol formalization, compositional permission security, and formal verification.",
          "Human & legacy frontier: Multimodal specifications, cognitive models of human–agent review cost, and semantic-preserving legacy modernization."
        ]
      ],
      zh: [
        "从单点能力，走向可治理的智能体生态",
        "提出四层互操作协议栈分析假说与七大开放研究方向，整理后续研究问题。",
        [
          "四层分析假说：工具访问（MCP）→ 智能体协作（A2A）→ 编排调度 → 治理与安全（属研究分层假说，非既定行业标准）。",
          "系统与可信议题：长周期持久状态、跨框架互操作标准化、组合权限供应链安全与形式化验证。",
          "人机与遗留系统：多模态规格交互、人机协作认知与审查成本模型，以及遗留系统语义等价现代化。"
        ]
      ]
    }
  ];

  const filterInsights = {
    all: {
      en: "<strong>Core decoupling:</strong> Across 12 recoded systems, computational architecture does not dictate human oversight—single-agent tools split cleanly between approval-gated and post-completion review.",
      zh: "<strong>核心解耦观察：</strong>12 个代表系统的重编码表明，“计算架构”并不决定“人工监督”——同为单智能体，既有审批门控，也有完成后审查。"
    },
    fixed: {
      en: "<strong>Fixed pipeline ≠ weak capability:</strong> Agentless tackles agentic issue resolution via a fixed localize–repair pipeline rather than an open-ended agent loop, while Copilot completion stays continuously steered in the IDE.",
      zh: "<strong>固定流水线不等于低能力：</strong>Agentless 以结构化固定流水线解决智能体级 Issue 任务，而非自由循环 Agent；GitHub Copilot 补全则处于 IDE 持续引导模式。"
    },
    single: {
      en: "<strong>Same architecture, two risk regimes:</strong> Four single agents (Cursor Agent, Claude Code, Aider, OpenHands) default to <em>Approval-gated</em> execution, while SWE-agent and AutoCodeRover default to <em>Review at completion</em>.",
      zh: "<strong>同为单智能体，两种风险边界：</strong>Cursor Agent、Claude Code、Aider、OpenHands 默认采用<strong>审批门控</strong>；SWE-agent 与 AutoCodeRover 默认采用<strong>完成后审查</strong>。"
    },
    multi: {
      en: "<strong>Framework-managed multi-agent teams:</strong> All three multi-agent systems (MetaGPT, ChatDev, MASAI) run as framework-managed libraries defaulting to <em>Review at completion</em>.",
      zh: "<strong>框架托管的多智能体系统：</strong>MetaGPT、ChatDev、MASAI 均以开发库/框架形态托管角色分工，默认采用<strong>完成后审查</strong>。"
    },
    undisclosed: {
      en: "<strong>Explicitly marking black boxes:</strong> Public documentation for Devin states a lifecycle-wide target positioning, but does not disclose verifiable internal control loops or default intervention gates.",
      zh: "<strong>对闭源黑盒不作臆测：</strong>Devin 公开定位为“全生命周期目标”，但缺乏可验证的内部控制回路与默认干预机制披露，因此严谨编码为<strong>未披露</strong>。"
    }
  };

  let language = "en";
  let activeFigure = 0;
  let architecture = "all";
  let citationFormat = "bibtex";
  let toastTimer;
  const explorerData = window.surveyExplorerData;
  const openTopics = new Set();
  const translated = (pair) => pair[language === "zh" ? 1 : 0];

  const figureTabs = [...document.querySelectorAll("[data-figure]")];
  const systemRows = [...document.querySelectorAll("tbody tr[data-architecture]")];
  const dialog = $("figure-dialog");
  const localize = (en, zh) => (language === "zh" ? zh : en);
  const preview = window.createDiagramPreview({ translate: translated, localize, isExpanded: key => openTopics.has(key) });

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function updateExpandControl() {
    const nodes = [...$("figure-explorer").querySelectorAll("[data-topic]")];
    const allOpen = nodes.length > 0 && nodes.every((node) => node.getAttribute("aria-expanded") === "true");
    $("figure-expand-all").textContent = allOpen
      ? localize("Collapse all", "收起全部")
      : localize("Expand all", "展开全部");
  }

  function renderExplorer() {
    const data = explorerData[activeFigure];
    const previewSnapshot = preview.beginRender(data.id);
    const diagrams = window.surveyDiagram;
    const root = $("figure-explorer");
    root.dataset.theme = data.id;
    const fragment = document.createDocumentFragment();
    const heading = element("div", "explorer-heading");
    const title = element("h3", "", translated(data.title));
    title.id = "explorer-title";
    heading.append(title, element("p", "", translated(data.intro)));
    fragment.append(heading);
    const groups = element("div", "diagram-groups");
    diagrams.groups(data).forEach((group, groupIndex) => {
      const section = element("section", "explorer-group explorer-group-" + group.layout);
      const groupTitle = element("h4", "explorer-group-title");
      groupTitle.id = "explorer-group-" + groupIndex;
      groupTitle.append(element("span", "group-number", String(groupIndex + 1).padStart(2, "0")), element("span", "", translated(group.title)));
      section.setAttribute("aria-labelledby", groupTitle.id);
      const grid = element("div", "diagram-grid diagram-" + group.layout);
      const panels = element("div", "diagram-details");
      const entries = [];
      function refreshDetails() {
        panels.replaceChildren();
        entries.forEach(({ item, key, node, panelId }) => {
          const open = openTopics.has(key);
          node.setAttribute("aria-expanded", String(open));
          node.setAttribute("aria-controls", open ? panelId : "topic-preview");
          // Keep a real, hidden target for every aria-controls reference.
          const panel = element("article", "diagram-detail");
          panel.id = panelId;
          panel.hidden = !open;
          if (open) {
            const panelTitle = element("h5", "", translated(item.title));
            panelTitle.id = panelId + "-title";
            panel.setAttribute("aria-labelledby", panelTitle.id);
            const close = element("button", "detail-close", "×");
            close.type = "button";
            close.setAttribute("aria-label", localize("Close details: ", "收起详情：") + translated(item.title));
            close.addEventListener("click", () => {
              openTopics.delete(key);
              refreshDetails();
              node.focus({ preventScroll: true });
            });
            const source = element("a", "topic-source", localize("Read the paper · §", "论文出处 · §") + item.source + " ↗");
            source.href = "papers/ai-coding-agents-survey-published.pdf";
            source.target = "_blank";
            source.rel = "noopener";
            panel.append(panelTitle, close, element("p", "", translated(item.body)), source);
          }
          panels.append(panel);
        });
        updateExpandControl();
        scheduleReadingUpdate();
      }
      group.items.forEach((item, itemIndex) => {
        const key = data.id + ":" + groupIndex + ":" + item.id;
        const panelId = "detail-" + data.id + "-" + groupIndex + "-" + item.id;
        const node = element("button", "diagram-node");
        node.type = "button";
        node.dataset.topic = key;
        node.dataset.item = item.id;
        node.setAttribute("aria-controls", panelId);
        node.style.setProperty("--node-accent", ["#315be8", "#2e7270", "#b45e35"][itemIndex % 3]);
        if (group.layout === "tradeoffs") {
          const sides = translated(item.title).split(" ↔ ");
          const tradeIcons = [["database", "book"], ["person", "team"], ["tree", "layers"], ["code", "shield"], ["chip", "terminal"]][itemIndex];
          const left = element("span", "trade-side");
          left.append(diagrams.icon(tradeIcons[0]), element("strong", "", sides[0]));
          node.append(left);
          const arrow = element("span", "trade-arrow", "⟷");
          arrow.setAttribute("aria-hidden", "true");
          const right = element("span", "trade-side");
          right.append(diagrams.icon(tradeIcons[1]), element("strong", "", sides[1]));
          node.append(arrow, right, element("span", "trade-note", translated(item.summary)));
        } else {
          const art = ["pillars", "timeline", "map"].includes(group.layout) && window.surveyArt.scene(item.id);
          node.append(art || diagrams.icon(item.id));
          const copy = element("span", "diagram-node-copy");
          if (item.tag) copy.append(element("span", "topic-tag", Array.isArray(item.tag) ? translated(item.tag) : item.tag));
          copy.append(element("strong", "topic-title", translated(item.title)));
          if (group.layout === "axes") {
            const values = element("span", "axis-values");
            diagrams.axisValues[item.id][language === "zh" ? 1 : 0].forEach((value) => values.append(element("span", "", value)));
            copy.append(values);
          } else {
            copy.append(element("span", "topic-deck", translated(item.summary)));
          }
          if (group.layout === "timeline") copy.append(element("span", "timeline-examples", diagrams.examples[item.id]));
          node.append(copy);
        }
        const marker = element("span", "expand-mark", "+");
        marker.setAttribute("aria-hidden", "true");
        node.append(marker);
        entries.push({ item, key, node, panelId });
        preview.bind(node, item, key, groupIndex);
        grid.append(node);
      });
      section.append(groupTitle, grid, panels);
      if (group.layout === "axes") {
        const boundary = element("p", "axis-boundary", localize("Architecture ≠ Human oversight", "计算架构 ≠ 人工监督"));
        section.append(boundary);
      }
      groups.append(section);
      // The same refresh path handles individual nodes and the expand-all control.
      section.addEventListener("refresh-details", refreshDetails);
      refreshDetails();
    });
    fragment.append(groups);
    if (data.id === "taxonomy") {
      const examples = element("div", "taxonomy-examples");
      examples.append(element("h4", "", localize("Same architecture, different oversight", "同一类架构，可以有不同监督方式")));
      const exampleGrid = element("div", "taxonomy-example-grid");
      [
        ["fixed", "Fixed pipeline", "固定流水线", "Agentless", "Completion review", "完成后审查"],
        ["single", "Single agent", "单智能体", "Cursor · Claude Code · Aider", "Approval-gated", "审批门控"],
        ["single", "Single agent", "单智能体", "SWE-agent · AutoCodeRover", "Completion review", "完成后审查"],
        ["multi", "Multi-agent", "多智能体", "MetaGPT · ChatDev", "Completion review", "完成后审查"]
      ].forEach(([filter, en, zh, names, modeEn, modeZh]) => {
        const link = element("a", "taxonomy-example");
        link.href = "#taxonomy";
        link.append(element("strong", "", localize(en, zh)), element("span", "", names), element("small", "", localize(modeEn, modeZh) + " ↘"));
        link.addEventListener("click", () => filterSystems(filter));
        exampleGrid.append(link);
      });
      examples.append(exampleGrid);
      fragment.append(examples);
    }
    if (data.id === "outlook") fragment.append(element("p", "diagram-footnote", localize("The four layers are an analytical hypothesis, not an established industry standard.", "四层划分属于分析假说，仍需独立实证与标准化验证。")));
    root.replaceChildren(fragment);
    preview.finishRender(previewSnapshot);
    updateExpandControl();
  }

  function selectFigure(index, focusTab = false) {
    showFigure(index, focusTab);
    const url = new URL(location.href);
    url.searchParams.set("figure", explorerData[activeFigure].id);
    history.replaceState(null, "", url);
    if (focusTab) figureTabs[activeFigure].scrollIntoView({ block: "nearest", inline: "nearest" });
    scheduleReadingUpdate();
  }

  function showFigure(index, focusTab = false) {
    activeFigure = (index + figures.length) % figures.length;
    const figure = figures[activeFigure];
    const [title, caption, points] = figure[language];
    const src = "assets/" + figure.file;
    $("figure-title").textContent = localize("Key takeaways", "要点回顾");
    $("figure-caption").textContent = caption;
    const sectionLabel = localize(figure.label, ["综述框架", "演进脉络", "五维分类", "技术与权衡", "实证与评测", "未来方向"][activeFigure]);
    $("figure-kicker").textContent = String(activeFigure + 1).padStart(2, "0") + " / " + sectionLabel;
    $("figure-counter").textContent = (activeFigure + 1) + " / " + figures.length;
    $("figure-language").textContent = localize("INTERACTIVE", "交互导读");
    $("figure-download").href = src;
    $("figure-enlarge-btn").setAttribute("aria-label", localize("View original figure: ", "查看原图：") + title);
    $("figure-panel").setAttribute("aria-labelledby", "figure-tab-" + activeFigure);

    const list = $("figure-takeaways");
    list.innerHTML = "";
    points.forEach((point) => {
      const li = document.createElement("li");
      li.textContent = point;
      list.appendChild(li);
    });

    figureTabs.forEach((tab, i) => {
      tab.setAttribute("aria-selected", String(i === activeFigure));
      tab.tabIndex = i === activeFigure ? 0 : -1;
    });
    renderExplorer();
    if (focusTab) figureTabs[activeFigure].focus();
  }

  function filterSystems(filter) {
    architecture = filter;
    let count = 0;
    systemRows.forEach((row) => {
      row.hidden = filter !== "all" && row.dataset.architecture !== filter;
      if (!row.hidden) count += 1;
    });
    document.querySelectorAll("[data-filter]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
    });
    $("system-count").textContent = count + " / " + systemRows.length + localize(" systems", " 个系统");
    const insight = filterInsights[filter] || filterInsights.all;
    $("taxonomy-insight").innerHTML = insight[language];
  }

  function setCitationFormat(format) {
    citationFormat = format === "apa" ? "apa" : "bibtex";
    $("bibtex-code").hidden = citationFormat !== "bibtex";
    $("apa-code").hidden = citationFormat !== "apa";
    document.querySelectorAll("[data-cite]").forEach((btn) => {
      btn.setAttribute("aria-selected", String(btn.dataset.cite === citationFormat));
    });
  }

  function setLanguage(lang, remember = false) {
    language = lang === "zh" ? "zh" : "en";
    document.documentElement.dataset.lang = language;
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
    document.title = localize(
      "From Code Completion to Agentic Development — AI Coding Agents Survey",
      "从代码补全到智能体开发 — AI 编程智能体综述"
    );
    document.querySelectorAll("[data-language]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.language === language));
    });
    $("figure-prev").setAttribute("aria-label", localize("Previous theme", "上一个主题"));
    $("figure-next").setAttribute("aria-label", localize("Next theme", "下一个主题"));
    document.querySelector(".figure-tabs").setAttribute("aria-label", localize("Research themes", "研究主题"));

    if (remember) {
      try { localStorage.setItem("survey-language", language); } catch { /* Storage disabled. */ }
      const url = new URL(location.href);
      url.searchParams.set("lang", language);
      history.replaceState(null, "", url);
    }
    showFigure(activeFigure);
    filterSystems(architecture);
  }

  function notify(message) {
    clearTimeout(toastTimer);
    const status = $("status-message");
    status.textContent = message;
    status.classList.add("visible");
    toastTimer = setTimeout(() => status.classList.remove("visible"), 3200);
  }

  async function copyText(text, success) {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable");
      await navigator.clipboard.writeText(text);
      notify(success);
    } catch {
      const previousFocus = document.activeElement;
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.cssText = "position:fixed;top:0;left:-9999px;font-size:16px";
      document.body.append(field);
      field.select();
      let copied = false;
      try { copied = document.execCommand("copy"); } catch { /* Fallback unavailable. */ }
      field.remove();
      previousFocus?.focus();
      notify(copied ? success : localize("Copy is unavailable. Please select the text or use the download link.", "无法自动复制，请手动选中文本或下载 .bib 文件。"));
    }
  }

  document.querySelectorAll("[data-language]").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.language, true));
  });

  figureTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectFigure(index));
    tab.addEventListener("keydown", (event) => {
      let next;
      if (event.key === "ArrowRight") next = (index + 1) % figures.length;
      else if (event.key === "ArrowLeft") next = (index + figures.length - 1) % figures.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = figures.length - 1;
      else return;
      event.preventDefault();
      selectFigure(next, true);
    });
  });

  $("figure-prev").addEventListener("click", () => selectFigure(activeFigure - 1));
  $("figure-next").addEventListener("click", () => selectFigure(activeFigure + 1));
  $("figure-expand-all").addEventListener("click", () => {
    preview.close();
    const nodes = [...$("figure-explorer").querySelectorAll("[data-topic]")];
    const open = !nodes.every((node) => node.getAttribute("aria-expanded") === "true");
    nodes.forEach((node) => {
      if (open) openTopics.add(node.dataset.topic);
      else openTopics.delete(node.dataset.topic);
    });
    $("figure-explorer").querySelectorAll(".explorer-group").forEach((group) => group.dispatchEvent(new Event("refresh-details")));
    updateExpandControl();
  });

  document.querySelectorAll("[data-figure-jump]").forEach((link) => {
    link.addEventListener("click", () => selectFigure(Number(link.dataset.figureJump)));
  });

  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => filterSystems(button.dataset.filter));
  });

  document.querySelectorAll("[data-cite]").forEach((button) => {
    button.addEventListener("click", () => setCitationFormat(button.dataset.cite));
  });

  function openFigureDialog() {
    preview.close();
    const figure = figures[activeFigure];
    $("dialog-image").src = "assets/" + figure.file;
    $("dialog-image").alt = figure[language][0] + ". " + figure[language][1];
    $("dialog-title").textContent = figure[language][0];
    $("dialog-original").href = "assets/" + figure.file;
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
      document.body.style.overflow = "hidden";
    } else {
      window.open("assets/" + figure.file, "_blank", "noopener");
    }
  }

  $("figure-enlarge-btn").addEventListener("click", openFigureDialog);

  $("dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    document.body.style.overflow = "";
    $("figure-enlarge-btn").focus();
  });
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });

  $("copy-bibtex").addEventListener("click", () => {
    const activeCode = citationFormat === "apa" ? $("apa-code") : $("bibtex-code");
    const label = citationFormat === "apa"
      ? localize("APA citation copied.", "APA 引用格式已复制。")
      : localize("BibTeX citation copied.", "BibTeX 引用已复制。");
    copyText(activeCode.textContent.trim(), label);
  });

  $("copy-link").addEventListener("click", () => {
    const url = new URL("https://catyans.github.io/AI-Coding-Agents-Survey/");
    url.searchParams.set("lang", language);
    copyText(url.href, localize("Project link copied. Thank you for sharing.", "项目链接已复制，感谢分享。"));
  });

  let scheduled = false;
  const navLinks = [...document.querySelectorAll(".main-nav a")];
  function updateReadingPosition() {
    const range = document.documentElement.scrollHeight - innerHeight;
    $("reading-progress").style.transform = "scaleX(" + (range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0) + ")";
    let current = null;
    for (const link of navLinks) {
      const section = document.querySelector(link.getAttribute("href"));
      if (section && section.getBoundingClientRect().top <= 170) current = link;
    }
    navLinks.forEach((link) => {
      if (link === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    scheduled = false;
  }
  function scheduleReadingUpdate() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(updateReadingPosition);
    }
  }
  addEventListener("scroll", scheduleReadingUpdate, { passive: true });
  addEventListener("resize", scheduleReadingUpdate);
  addEventListener("load", scheduleReadingUpdate);

  const requested = new URLSearchParams(location.search).get("lang");
  document.querySelectorAll(".workflow-steps summary").forEach((step, index) => {
    step.prepend(window.surveyArt.scene(["context", "planning", "feedback", "collaboration"][index]));
  });
  let stored;
  try { stored = localStorage.getItem("survey-language"); } catch { /* Keep default. */ }
  const preferred = [requested, stored].find((value) => value === "en" || value === "zh");
  const initialLanguage = preferred || (navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en");
  const requestedFigure = new URLSearchParams(location.search).get("figure");
  const figureIndex = explorerData.findIndex((figure) => figure.id === requestedFigure);
  activeFigure = figureIndex >= 0 ? figureIndex : 0;
  setCitationFormat("bibtex");
  setLanguage(initialLanguage);
  updateReadingPosition();
})();
