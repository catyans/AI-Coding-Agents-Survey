"use strict";

// Small, resolution-independent scenes. Labels and explanations remain live HTML.
window.surveyArt = (() => {
  const line = (d, cls = "art-line") => `<path class="${cls}" d="${d}"/>`;
  const box = (x, y, w, h, cls = "art-paper", r = 8) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
  const dot = (x, y, r = 4, cls = "art-blue") => `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}"/>`;
  const windowFrame = (x, y, w, h) => box(x+5,y+5,w,h,"art-shadow") + box(x,y,w,h) + line(`M${x} ${y+19}h${w}`) + dot(x+10,y+10,2) + dot(x+18,y+10,2,"art-teal") + dot(x+26,y+10,2,"art-orange");
  const file = (x,y,accent=false) => box(x,y,26,33,accent?"art-file-active":"art-paper",4)+line(`M${x+6} ${y+12}h14m-14 7h10m-10 6h13`);
  const person = (x,y,cls) => dot(x,y,9,cls)+`<path class="${cls}" d="M${x-14} ${y+25}v-4a14 14 0 0 1 28 0v4z"/>`;
  const scenes = {
    editing: windowFrame(24,15,159,100) + box(37,46,12,53,"art-soft",3) + line("M62 48h41m-41 15h74m-74 32h44") + box(57,72,110,15,"art-mint",3) + line("M65 80h39m8 0h35","art-path") + box(155,62,62,41,"art-file-active") + line("m169 83 9 8 22-23","art-check"),
    context: line("M116 39v24M57 63h116M57 63v25m59-25v25m57-25v25","art-path") + file(103,12,true)+file(44,82)+file(103,82,true)+file(160,82) + dot(196,49,19,"art-glass") + line("m209 63 16 17","art-heavy") + line("M186 49h19m-10-9v18"),
    planning: line("M64 63h38m46 0h38m-62-24v48","art-path") + box(13,40,51,47) + box(99,40,51,47,"art-file-active") + box(185,40,42,47,"art-mint") + line("M25 53h25m-25 10h19m60-9h25m-25 10h17m73-5 6 6 12-15","art-heavy") + dot(124,18,10,"art-orange") + dot(124,112,9,"art-teal") + line("m83 59 5 4-5 4m81-8 5 4-5 4"),
    tools: windowFrame(19,24,137,89)+line("m35 59 10 8-10 8m20 0h27","art-heavy")+line("M85 111v12m-24 0h50")+box(169,17,48,43,"art-mint")+box(169,77,48,43,"art-file-active")+line("M156 49h13m-13 44h13","art-path")+line("m181 42 18-15m-9 1 9-1-1 9m-16 67 9-9 9 9m-17 6h16","art-heavy"),
    collaboration: line("M61 79 120 34l62 45-62 28z","art-path") + dot(120,73,22,"art-soft")+line("m110 73 7 7 14-16","art-check") +person(54,72,"art-blue")+person(120,23,"art-teal")+person(188,72,"art-orange") + box(97,111,46,13,"art-file-active",4),
    feedback: `<path class="art-path" d="M64 39c31-36 95-31 121 6m-11-3 12 4 1-13M184 95c-31 36-95 31-121-6m11 3-12-4-1 13"/>` + box(86,29,69,82) + box(98,42,13,13,"art-mint",3)+box(98,65,13,13,"art-mint",3)+box(98,88,13,13,"art-soft",3)+line("M120 49h22m-22 23h22m-22 23h16")+line("m101 47 3 4 5-7m-8 26 3 4 5-7","art-check")+dot(54,62,10,"art-orange")+dot(193,75,10,"art-teal"),
    conversation: windowFrame(18,18,139,91)+box(92,56,129,58,"art-file-active")+line("M33 53h91m-91 14h65m-65 14h38M107 76h92m-92 14h63")+`<path class="art-blue" d="m108 113 0 13 14-13z"/>`,
    ecosystems: `<path class="art-soft" d="m120 49 78 38-78 38-78-38z"/><path class="art-mint" d="m120 32 78 38-78 38-78-38z"/><path class="art-file-active" d="m120 15 78 38-78 38-78-38z"/>`+line("M28 33h34m116 0h34M28 103h34m116 0h34","art-path")+dot(23,33,9,"art-teal")+dot(217,33,9,"art-orange")+dot(23,103,9,"art-blue")+dot(217,103,9,"art-teal")+line("m107 51 9 9 18-18","art-check"),
  };
  const aliases = { completion:"editing", agents:"planning", state:"context", interop:"ecosystems", practice:"tools", gaps:"feedback" };
  function scene(id) {
    const body=scenes[aliases[id] || id];
    if (!body) return null;
    const span=document.createElement("span");
    span.className="diagram-art";
    span.setAttribute("aria-hidden","true");
    span.innerHTML=`<svg viewBox="0 0 240 140" fill="none" stroke-linecap="round" stroke-linejoin="round"><ellipse class="art-ground" cx="120" cy="128" rx="92" ry="5"/>${body}</svg>`;
    return span;
  }
  return { scene };
})();
