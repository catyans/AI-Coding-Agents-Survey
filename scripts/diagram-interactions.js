"use strict";

window.createDiagramPreview = ({ translate, localize, isExpanded }) => {
  const panel = document.createElement("aside");
  panel.id = "topic-preview";
  panel.className = "topic-preview";
  panel.setAttribute("role", "region");
  panel.setAttribute("aria-labelledby", "preview-title");
  panel.tabIndex = -1;
  panel.hidden = true;
  document.body.append(panel);
  const hoverMedia = matchMedia("(hover: hover) and (pointer: fine)");
  let entries = [], active = null, pinned = false, timer, theme, suspendedKey = null;
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text !== undefined) el.textContent = text;
    return el;
  };
  function cancelTimer() { clearTimeout(timer); }
  function mark(entry) {
    entry.node.dataset.preview = String(entry === active);
    entry.node.setAttribute("aria-expanded", String(entry === active || isExpanded(entry.key)));
    entry.node.setAttribute("aria-controls", entry === active || !isExpanded(entry.key) ? panel.id : "detail-" + entry.key.replaceAll(":", "-"));
  }
  function close(restoreFocus = false) {
    cancelTimer();
    const old = active;
    active = null;
    pinned = false;
    panel.hidden = true;
    if (old) {
      mark(old);
      if (restoreFocus) {
        suspendedKey = old.key;
        old.node.focus({ preventScroll: true });
      }
    }
  }
  function position() {
    if (!active || panel.hidden) return;
    if (innerWidth <= 700) {
      panel.style.removeProperty("left");
      panel.style.removeProperty("top");
      return;
    }
    const box = active.node.getBoundingClientRect();
    const width = panel.offsetWidth, height = panel.offsetHeight, gap = 14;
    // Prefer the side of the node; the diagram stays in place while reading.
    let left = box.right + gap;
    if (left + width > innerWidth - 16) left = box.left - width - gap;
    if (left < 16) left = Math.min(innerWidth - width - 16, Math.max(16, box.right - width));
    let top = Math.max(108, Math.min(box.top, innerHeight - height - 16));
    panel.style.left = left + "px";
    panel.style.top = top + "px";
  }
  function show(entry, lock = false) {
    cancelTimer();
    const old = active;
    active = entry;
    pinned = lock;
    suspendedKey = null;
    if (old) mark(old);
    mark(entry);
    panel.replaceChildren();
    panel.dataset.pinned = String(pinned);
    panel.style.setProperty("--node-accent", entry.node.style.getPropertyValue("--node-accent"));
    const top = make("div", "preview-top");
    const mode = make("span", "preview-mode", pinned ? localize("PINNED", "已固定") : localize("PREVIEW", "快速预览"));
    const closeButton = make("button", "preview-close", "×");
    closeButton.type = "button";
    closeButton.setAttribute("aria-label", localize("Close preview", "关闭预览"));
    closeButton.addEventListener("click", () => close(true));
    top.append(mode, closeButton);
    const head = make("div", "preview-heading");
    const title = make("h4", "", translate(entry.item.title));
    title.id = "preview-title";
    head.append(window.surveyDiagram.icon(entry.item.id), title);
    const text = make("p", "preview-body", translate(entry.item.body));
    const source = make("a", "topic-source", localize("Read the paper · §", "论文出处 · §") + entry.item.source + " ↗");
    source.href = "papers/ai-coding-agents-survey-published.pdf";
    source.target = "_blank"; source.rel = "noopener";
    const footer = make("div", "preview-footer");
    const prev = make("button", "preview-step", "←");
    const next = make("button", "preview-step", "→");
    prev.type = next.type = "button";
    prev.setAttribute("aria-label", localize("Previous topic", "上一个条目"));
    next.setAttribute("aria-label", localize("Next topic", "下一个条目"));
    const siblings = entries.filter(other => other.group === entry.group);
    const index = siblings.indexOf(entry);
    const move = direction => {
      show(siblings[(index + direction + siblings.length) % siblings.length], true);
      panel.querySelector(direction > 0 ? ".preview-step:last-child" : ".preview-step:first-child").focus({ preventScroll: true });
    };
    prev.addEventListener("click", () => move(-1));
    next.addEventListener("click", () => move(1));
    footer.append(prev, make("span", "preview-counter", (index+1) + " / " + siblings.length), next);
    const pin = make("button", "preview-pin", pinned ? localize("Unpin", "取消固定") : localize("Pin to read", "固定阅读"));
    pin.type = "button";
    pin.addEventListener("click", () => {
      show(entry, !pinned);
      panel.querySelector(".preview-pin").focus({ preventScroll: true });
    });
    const bottom = make("div", "preview-bottom");
    bottom.append(pin, footer);
    panel.append(top, head, text, source, bottom);
    panel.hidden = false;
    position();
  }
  function delayedClose() {
    cancelTimer();
    if (!pinned && !panel.contains(document.activeElement)) timer = setTimeout(() => close(), 260);
  }
  panel.addEventListener("pointerenter", cancelTimer);
  panel.addEventListener("pointerleave", delayedClose);
  panel.addEventListener("focusout", event => {
    if (!panel.contains(event.relatedTarget) && !pinned) delayedClose();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && active) { event.preventDefault(); close(true); }
  });
  document.addEventListener("pointerdown", event => {
    if (active && !panel.contains(event.target) && !event.target.closest("[data-topic], [data-language]")) close();
  });
  addEventListener("scroll", () => {
    if (!active) return;
    if (!pinned) close();
    else {
      const box = active.node.getBoundingClientRect();
      if (box.bottom < 0 || box.top > innerHeight) close();
      else position();
    }
  }, { passive: true });
  addEventListener("resize", position);
  return {
    beginRender(nextTheme) {
      const snapshot = active && theme === nextTheme ? { key: active.key, pinned } : null;
      close(); entries = []; theme = nextTheme;
      return snapshot;
    },
    bind(node, item, key, group) {
      const entry = { node, item, key, group };
      entries.push(entry);
      node.setAttribute("aria-controls", panel.id);
      node.setAttribute("aria-keyshortcuts", "ArrowDown Escape");
      node.addEventListener("pointerenter", event => {
        if (!hoverMedia.matches || event.pointerType === "touch" || pinned) return;
        cancelTimer();
        timer = setTimeout(() => show(entry), 150);
      });
      node.addEventListener("pointerleave", () => { suspendedKey = null; delayedClose(); });
      node.addEventListener("focus", () => {
        if (node.matches(":focus-visible") && suspendedKey !== key && !pinned) show(entry);
      });
      node.addEventListener("blur", event => {
        suspendedKey = null;
        if (!panel.contains(event.relatedTarget)) delayedClose();
      });
      node.addEventListener("click", () => {
        if (active === entry && pinned) close();
        else show(entry, true);
      });
      node.addEventListener("keydown", event => {
        if (event.key === "ArrowDown") {
          event.preventDefault(); show(entry, true);
          panel.querySelector(".preview-close").focus({ preventScroll: true });
        }
      });
    },
    finishRender(snapshot) {
      if (snapshot) {
        const entry = entries.find(entry => entry.key === snapshot.key);
        if (entry) show(entry, snapshot.pinned);
      }
    },
    close,
  };
};
