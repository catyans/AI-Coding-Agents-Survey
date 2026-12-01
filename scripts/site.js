"use strict";

(() => {
  const $ = (id) => document.getElementById(id);
  const figures = [
    {
      file: "overview-editorial.png", label: "SURVEY MAP", language: "en",
      en: ["A map of agentic development", "The evidence corpus, five-dimensional taxonomy, and the survey’s core analytical pillars."],
      zh: ["一张图看懂综述框架", "从分级证据库到五维分类法，串联论文的核心分析主线。"]
    },
    {
      file: "timeline-editorial.png", label: "EVOLUTION", language: "zh",
      en: ["From completion to ecosystems", "Four overlapping phases, 2021–February 2026. Interaction modes coexist; lifecycle-wide production autonomy remains unverified."],
      zh: ["从代码补全到智能体生态", "2021—2026 年 2 月的四阶段演进：交互重心迁移，四类模式长期并存。"]
    },
    {
      file: "taxonomy-editorial.png", label: "TAXONOMY", language: "zh",
      en: ["Five dimensions, distinct questions", "Architecture and human oversight are coded independently. Unknown commercial internals stay explicitly undisclosed."],
      zh: ["五个维度，看清系统差异", "计算架构与人工监督独立编码；对缺乏公开证据的商业系统，保留“未披露”。"]
    },
    {
      file: "technical-editorial.png", label: "ENGINEERING", language: "zh",
      en: ["Capability is a systems question", "Six technical pillars and five engineering trade-offs connect models, repository context, tools, and feedback."],
      zh: ["能力来自系统，不止来自模型", "六大技术支柱与五大工程权衡，连接模型、仓库上下文、工具与反馈。"]
    },
    {
      file: "evidence-editorial.png", label: "EVIDENCE", language: "zh",
      en: ["Read productivity claims in context", "Adoption, trust, and task completion are different measures. Benchmark gaps and governance signals deserve separate attention."],
      zh: ["把生产力结论放回具体背景", "采用率、信任度与任务完成时间是不同指标；评测盲区与治理信号同样值得关注。"]
    },
    {
      file: "future-editorial.png", label: "RESEARCH OUTLOOK", language: "zh",
      en: ["Toward a governable agent ecosystem", "A four-layer interoperability hypothesis and seven open research directions. The stack is an analytical proposal, not an established standard."],
      zh: ["走向可治理的智能体生态", "四层互操作协议栈分析假说与七大开放方向；这一分层仍待独立实证与标准化验证。"]
    }
  ];

  let language = "en";
  let activeFigure = 0;
  let architecture = "all";
  let toastTimer;
  const figureTabs = [...document.querySelectorAll("[data-figure]")];
  const systemRows = [...document.querySelectorAll("tbody tr[data-architecture]")];
  const dialog = $("figure-dialog");
  const localize = (en, zh) => language === "zh" ? zh : en;

  function showFigure(index, focusTab = false) {
    activeFigure = index;
    const figure = figures[index];
    const [title, caption] = figure[language];
    const src = "assets/" + figure.file;
    const picture = $("active-figure");
    picture.src = src;
    $("active-figure-source").srcset = src.replace(".png", ".jpg");
    picture.alt = title + ". " + caption;
    $("figure-title").textContent = title;
    $("figure-caption").textContent = caption;
    $("figure-kicker").textContent = "FIG. " + String(index + 1).padStart(2, "0") + " / " + figure.label;
    $("figure-language").textContent = figure.language === "en" ? localize("ENGLISH FIGURE", "英文图解") : localize("CHINESE FIGURE", "中文图解");
    $("figure-download").href = src;
    $("figure-enlarge").setAttribute("aria-label", localize("Enlarge: ", "放大查看：") + title);
    $("figure-panel").setAttribute("aria-labelledby", "figure-tab-" + index);
    figureTabs.forEach((tab, i) => {
      tab.setAttribute("aria-selected", String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
    });
    if (focusTab) figureTabs[index].focus();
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
    if (remember) {
      try { localStorage.setItem("survey-language", language); } catch { /* Storage may be disabled. */ }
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
      try { copied = document.execCommand("copy"); } catch { /* Use the selectable citation or address. */ }
      field.remove();
      previousFocus?.focus();
      notify(copied ? success : localize("Copy is unavailable. Please select the text or use the download link.", "无法自动复制，请选中文字复制或使用下载链接。"));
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
  document.querySelectorAll("[data-figure-jump]").forEach((link) => {
    link.addEventListener("click", () => showFigure(Number(link.dataset.figureJump)));
  });
  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => filterSystems(button.dataset.filter));
  });

  $("figure-enlarge").addEventListener("click", () => {
    const figure = figures[activeFigure];
    $("dialog-image").src = "assets/" + figure.file;
    $("dialog-image").alt = figure[language].join(". ");
    $("dialog-title").textContent = figure[language][0];
    $("dialog-original").href = "assets/" + figure.file;
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
      document.body.style.overflow = "hidden";
    } else {
      window.open("assets/" + figure.file, "_blank", "noopener");
    }
  });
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
    copyText($("bibtex-code").textContent.trim(), localize("BibTeX citation copied.", "BibTeX 引用已复制。"));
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
      if (section.getBoundingClientRect().top <= 170) current = link;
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
  try { stored = localStorage.getItem("survey-language"); } catch { /* Keep the default language. */ }
  const preferred = [requested, stored].find((value) => value === "en" || value === "zh");
  const initialLanguage = preferred || (navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en");
  activeFigure = initialLanguage === "zh" ? 1 : 0;
  setLanguage(initialLanguage);
  updateReadingPosition();
})();
