"use strict";

(() => {
  const $ = (id) => document.getElementById(id);

  const figures = [
  {
    "file": "overview-editorial.png",
    "label": "SURVEY OVERVIEW",
    "language": "en",
    "en": [
      "An overview of the survey",
      "The sources, system classifications, and main topics covered in the paper.",
      [
        "The search returned 18,261 unique records. The survey selected 154 sources for relevance, including 92 peer-reviewed papers.",
        "Twelve systems are compared across five dimensions. Architecture and human oversight are considered separately.",
        "Technical results, business performance, and developer use are discussed separately because they measure different things."
      ]
    ],
    "zh": [
      "论文内容概览",
      "论文使用了哪些资料，如何比较系统，以及讨论了哪些问题。",
      [
        "检索得到 18,261 条去重记录，按相关性选取 154 篇文献及资料，其中 92 篇经过同行评审。",
        "从五个方面比较 12 个系统，分别考察计算架构与人工监督方式。",
        "技术能力、商业表现和开发者使用情况衡量的是不同问题，论文分别讨论。"
      ]
    ]
  },
  {
    "file": "timeline-editorial.png",
    "label": "EVOLUTION",
    "language": "zh",
    "en": [
      "From code completion to connected agents (2021–February 2026)",
      "Coding tools have taken on larger tasks, while completion, chat, and agent workflows continue to coexist.",
      [
        "2021–2024: Tools such as Codex and Copilot offered inline suggestions; ChatGPT supported code generation through conversation.",
        "2024–February 2026: Repository tasks became a focus for SWE-agent and OpenHands, alongside tool and platform integration through Claude Code, MCP, and Xcode 26.3.",
        "At the survey’s cutoff, reliable autonomous development across the full software lifecycle had not been demonstrated in production."
      ]
    ],
    "zh": [
      "从代码补全到智能体协作（2021—2026 年 2 月）",
      "工具能够承担的任务逐渐增多，代码补全、对话生成与智能体开发仍然并存。",
      [
        "2021—2024 年：从 Codex、Copilot 的行内补全，扩展到通过自然语言对话生成和修改代码。",
        "2024—2026 年 2 月：SWE-agent、OpenHands 等开始处理仓库级任务，Claude Code、MCP、Xcode 26.3 等推动工具与开发平台的连接。",
        "截至论文资料截止日，尚未有可靠验证表明系统能在生产环境中自主完成软件全生命周期的工作。"
      ]
    ]
  },
  {
    "file": "taxonomy-editorial.png",
    "label": "TAXONOMY",
    "language": "zh",
    "en": [
      "Five dimensions for comparing coding systems",
      "Each system is classified by its documented reference implementation, with unavailable details marked “Undisclosed.”",
      [
        "The five dimensions are interaction, architecture, deployment, orchestration, and human oversight.",
        "Cursor, Claude Code, and Aider require approvals in the implementations reviewed; SWE-agent and AutoCodeRover use review at completion.",
        "Agentless is classified as a fixed pipeline. Devin’s internal architecture and default oversight mode are marked “Undisclosed.”"
      ]
    ],
    "zh": [
      "从五个方面比较编程系统",
      "以论文考察的公开实现为准进行分类；无法确认的内容标为“未披露”。",
      [
        "五个方面：交互方式、计算架构、部署形态、编排模式、人工监督。",
        "在论文考察的实现中，Cursor、Claude Code、Aider 采用操作前审批，SWE-agent、AutoCodeRover 采用完成后审查。",
        "Agentless 归为固定流水线；Devin 的内部架构和默认监督方式标为“未披露”。"
      ]
    ]
  },
  {
    "file": "technical-editorial.png",
    "label": "ENGINEERING",
    "language": "zh",
    "en": [
      "How coding agents are built",
      "Six technical areas explain how agents read repositories, plan changes, use tools, and respond to feedback.",
      [
        "The paper covers code editing, repository context, planning, tool integration, multi-agent collaboration, and feedback.",
        "Design choices include retrieval or long context, one or multiple agents, adaptive or fixed workflows, and when to involve a person.",
        "Tool interfaces and execution environments also affect results. Comparisons need to account for these alongside model capability."
      ]
    ],
    "zh": [
      "编程智能体如何工作",
      "六项核心技术，涉及代码理解、任务规划、工具调用，以及根据反馈继续修改。",
      [
        "六项技术：代码编辑、仓库上下文、任务规划、工具集成、多智能体协作、反馈与自适应。",
        "设计时需要比较检索与长上下文、单智能体与多智能体、自适应与固定流程，以及何时由人介入。",
        "工具接口和执行环境也会影响结果，比较系统时需要把这些因素与模型能力一起考虑。"
      ]
    ]
  },
  {
    "file": "evidence-editorial.png",
    "label": "RESEARCH FINDINGS",
    "language": "zh",
    "en": [
      "What productivity studies and benchmarks show",
      "Results depend on the task, participants, tools, and evaluation methods used in each study.",
      [
        "Stack Overflow reported 84% using or planning to use AI tools and 46% distrusting output accuracy. Peng et al. reported 55% faster completion on one task; METR found 19% longer completion time for experienced developers on familiar repositories.",
        "None of the 14 benchmarks reviewed evaluates human collaboration. Differences between SWE-bench Verified and Pro scores also require attention to test quality and evaluation conditions.",
        "Reported incidents involving curl and matplotlib illustrate questions about review and responsibility, without establishing how common such incidents are."
      ]
    ],
    "zh": [
      "如何理解效率研究与评测结果",
      "阅读数字时，需要同时了解研究中的任务、参与者、工具和评测方法。",
      [
        "Stack Overflow 调查中，84% 使用或计划使用 AI 工具，46% 不信任输出准确性。Peng 等报告特定任务完成速度快 55%；METR 发现资深开发者在熟悉仓库中多耗时 19%。",
        "论文比较的 14 个基准均未评估人机协作。Verified 与 Pro 的分数差异，还需结合测试质量和评测条件来分析。",
        "curl、matplotlib 的相关事件说明审查和责任划分值得关注，但个别案例无法说明问题的普遍程度。"
      ]
    ]
  },
  {
    "file": "future-editorial.png",
    "label": "FUTURE RESEARCH",
    "language": "zh",
    "en": [
      "Questions for future research",
      "Seven research directions, including a proposed way to study interoperability across tools and agents.",
      [
        "The paper groups interoperability into tool access, agent communication, orchestration, and governance. This is a research proposal, not an established industry standard.",
        "Systems questions include keeping state over long tasks, connecting different frameworks, combining permissions safely, and verifying outputs.",
        "Other questions concern requirements expressed through images and diagrams, the cost of human review, and updating legacy software while preserving its behavior."
      ]
    ],
    "zh": [
      "后续研究可以关注哪些问题",
      "论文提出七个研究方向，并讨论工具和智能体如何更好地协作。",
      [
        "互操作问题分为工具访问、智能体通信、编排调度、治理与安全四层。这是论文提出的分析方式，尚非行业标准。",
        "系统方面的问题包括长期任务状态、跨框架协作、组合权限的安全性，以及输出验证。",
        "其他方向包括通过图片和图示表达需求、衡量人工审查成本，以及在保留原有行为的前提下更新遗留软件。"
      ]
    ]
  }
];

  const filterInsights = {
  "all": {
    "en": "The 12 systems use different architectures and oversight arrangements. Even among single-agent systems, some require approvals during execution and others use review at completion.",
    "zh": "这 12 个系统采用不同的架构和监督方式。同为单智能体，有的在执行过程中需要人工批准，有的在任务完成后接受审查。"
  },
  "fixed": {
    "en": "Agentless follows predefined localization and repair stages. GitHub Copilot completion provides suggestions while the developer writes code. Both are classified as fixed pipelines in this comparison.",
    "zh": "Agentless 按预定阶段定位和修复问题；GitHub Copilot 补全在开发者编写代码时提供建议。二者在这份分类中均属于固定流水线。"
  },
  "single": {
    "en": "In the implementations reviewed, Cursor Agent, Claude Code, Aider, and OpenHands use approval gates. SWE-agent and AutoCodeRover use review at completion.",
    "zh": "在论文考察的实现中，Cursor Agent、Claude Code、Aider、OpenHands 采用操作前审批；SWE-agent、AutoCodeRover 采用完成后审查。"
  },
  "multi": {
    "en": "MetaGPT, ChatDev, and MASAI assign different roles to multiple agents within a framework. The implementations reviewed use review at completion.",
    "zh": "MetaGPT、ChatDev、MASAI 通过框架组织多个智能体的角色分工。论文考察的实现均采用完成后审查。"
  },
  "undisclosed": {
    "en": "Devin is positioned for work across the software lifecycle. Public documentation does not provide enough detail to verify its internal architecture or default human intervention points, so both are marked “Undisclosed.”",
    "zh": "Devin 的产品定位覆盖软件开发全生命周期。公开资料不足以确认其内部架构和默认人工介入方式，因此这两项标为“未披露”。"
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
        ["single", "Single agent", "单智能体", "Cursor · Claude Code · Aider", "Approval-gated", "操作前审批"],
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
    if (data.id === "outlook") fragment.append(element("p", "diagram-footnote", localize("The four layers are an analytical hypothesis, not an established industry standard.", "这四层是论文提出的分析方式，尚需进一步研究和验证。")));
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
    const sectionLabel = localize(figure.label, ["论文概览", "演进脉络", "五维分类", "技术与权衡", "实证与评测", "未来方向"][activeFigure]);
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
