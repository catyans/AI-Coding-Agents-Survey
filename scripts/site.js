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
          "五个正交维度，将“计算架构”与“人工监督”彻底解耦。",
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
        "Four overlapping phases show shifting focus—not one-way replacement. (Chart annotated in Chinese; English takeaways below.)",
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
          "清醒边界：截至 2026 年 2 月 28 日，尚无可靠的生产级全生命周期自治验证。"
        ]
      ]
    },
    {
      file: "taxonomy-editorial.png",
      label: "TAXONOMY",
      language: "zh",
      en: [
        "Five dimensions, independent risk boundaries",
        "Each system takes exactly one primary value per axis; opaque commercial internals stay explicitly undisclosed. (Chart in Chinese; English takeaways below.)",
        [
          "Five orthogonal axes: Interaction, Architecture, Deployment, Orchestration, and Human Oversight.",
          "Same architecture, different oversight: Cursor / Claude Code / Aider are approval-gated, while SWE-agent / AutoCodeRover review at completion.",
          "Methodological honesty: Agentless is coded as a fixed pipeline; Devin’s unverified internals stay Undisclosed."
        ]
      ],
      zh: [
        "五个维度，看清 AI 编程系统差异",
        "每个系统在每维仅取唯一主值，将计算架构与人工监督彻底解耦。",
        [
          "五维正交：交互范式、计算架构、部署形态、编排模式、人工监督。",
          "同构不同监督：同为单智能体，Cursor / Claude Code / Aider 默认审批门控，SWE-agent / AutoCodeRover 为完成后审查。",
          "拒绝脑补黑盒：Agentless 严谨归为固定流水线；Devin 内部架构与监督模式标为“未披露”。"
        ]
      ]
    },
    {
      file: "technical-editorial.png",
      label: "ENGINEERING",
      language: "zh",
      en: [
        "Capability is a systems question, not just model scale",
        "Six technical pillars and five engineering trade-offs connect base models, repository context, tool interfaces, and control loops. (Chart in Chinese.)",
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
        "Separating capability, trust, and task completion exposes critical blind spots across 14 audited benchmarks. (Chart in Chinese.)",
        [
          "Productivity paradox: 84% use/plan to use AI yet 46% distrust accuracy; Peng et al. saw +55% speed on a bounded task while METR measured +19% time for experienced maintainers.",
          "Evaluation turning point: 0 / 14 benchmarks assess human collaboration; SWE-bench Verified hit test-defect & exposure limits at 80.9% (Feb 2026).",
          "Early governance signals: Low-quality AI submissions (curl) and autonomy boundary incidents (matplotlib) demand verifiable controls."
        ]
      ],
      zh: [
        "把生产力结论与基准跑分放回具体背景",
        "将技术能力、商业指标与真实采用拆开检视，直面生产力悖论、评测盲区与治理警报。",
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
        "A candidate four-layer interoperability stack and seven open research directions for the next five years. (Chart in Chinese.)",
        [
          "Four-layer analytical hypothesis: Tool Access (MCP) → Agent Collaboration (A2A) → Orchestration → Governance & Security (not yet a settled standard).",
          "Systems & safety agenda: Long-horizon persistent state, protocol formalization, compositional permission security, and formal verification.",
          "Human & legacy frontier: Multimodal specifications, cognitive models of human–agent review cost, and semantic-preserving legacy modernization."
        ]
      ],
      zh: [
        "从单点能力，走向可治理的智能体生态",
        "提出四层互操作协议栈分析假说与七大开放研究方向，明确未来高价值突破口。",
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

  const figureTabs = [...document.querySelectorAll("[data-figure]")];
  const systemRows = [...document.querySelectorAll("tbody tr[data-architecture]")];
  const dialog = $("figure-dialog");
  const localize = (en, zh) => (language === "zh" ? zh : en);

  function showFigure(index, focusTab = false) {
    activeFigure = (index + figures.length) % figures.length;
    const figure = figures[activeFigure];
    const [title, caption, points] = figure[language];
    const src = "assets/" + figure.file;
    const img = $("active-figure");
    img.src = src;
    $("active-figure-source").srcset = src.replace(".png", ".jpg");
    img.alt = title + ". " + caption;
    $("figure-title").textContent = title;
    $("figure-caption").textContent = caption;
    $("figure-kicker").textContent = "FIG. " + String(activeFigure + 1).padStart(2, "0") + " / " + figure.label;
    $("figure-counter").textContent = (activeFigure + 1) + " / " + figures.length;
    $("figure-language").textContent = figure.language === "en"
      ? localize("ENGLISH CHART", "英文原图 · 附中文要点")
      : localize("CHINESE CHART · EN NOTES", "中文图解");
    $("figure-download").href = src;
    $("figure-enlarge").setAttribute("aria-label", localize("Enlarge: ", "高清放大：") + title);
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
    $("figure-prev").setAttribute("aria-label", localize("Previous figure", "上一张图"));
    $("figure-next").setAttribute("aria-label", localize("Next figure", "下一张图"));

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
    tab.addEventListener("click", () => showFigure(index));
    tab.addEventListener("keydown", (event) => {
      let next;
      if (event.key === "ArrowRight") next = (index + 1) % figures.length;
      else if (event.key === "ArrowLeft") next = (index + figures.length - 1) % figures.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = figures.length - 1;
      else return;
      event.preventDefault();
      showFigure(next, true);
    });
  });

  $("figure-prev").addEventListener("click", () => showFigure(activeFigure - 1));
  $("figure-next").addEventListener("click", () => showFigure(activeFigure + 1));

  document.querySelectorAll("[data-figure-jump]").forEach((link) => {
    link.addEventListener("click", () => showFigure(Number(link.dataset.figureJump)));
  });

  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => filterSystems(button.dataset.filter));
  });

  document.querySelectorAll("[data-cite]").forEach((button) => {
    button.addEventListener("click", () => setCitationFormat(button.dataset.cite));
  });

  function openFigureDialog() {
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

  $("figure-enlarge").addEventListener("click", openFigureDialog);
  $("figure-enlarge-btn").addEventListener("click", openFigureDialog);

  $("dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    document.body.style.overflow = "";
    $("figure-enlarge").focus();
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
  let stored;
  try { stored = localStorage.getItem("survey-language"); } catch { /* Keep default. */ }
  const preferred = [requested, stored].find((value) => value === "en" || value === "zh");
  const initialLanguage = preferred || (navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en");
  activeFigure = initialLanguage === "zh" ? 1 : 0;
  setCitationFormat("bibtex");
  setLanguage(initialLanguage);
  updateReadingPosition();
})();
