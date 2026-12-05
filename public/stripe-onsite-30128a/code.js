(() => {
const KEYWORDS = new Set("abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for goto if implements import instanceof int interface long native new package private protected public return short static strictfp super switch synchronized this throw throws transient try void volatile while var record sealed permits yield true false null".split(" "));

function escapeHtml(s) {
  return s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function highlightJava(line) {
  let html = "";
  let i = 0;
  while (i < line.length) {
    if (line.startsWith("//", i)) {
      html += `<span class="hl-cmt">${escapeHtml(line.slice(i))}</span>`;
      break;
    }
    const c = line[i];
    if (c === '"' || c === "'") {
      let j = i + 1;
      while (j < line.length) {
        if (line[j] === "\\") { j += 2; continue; }
        if (line[j] === c) { j += 1; break; }
        j += 1;
      }
      html += `<span class="hl-str">${escapeHtml(line.slice(i, j))}</span>`;
      i = j;
      continue;
    }
    if (c >= "0" && c <= "9") {
      let j = i + 1;
      while (j < line.length && /[0-9._xXa-fA-FL]/.test(line[j])) j += 1;
      html += `<span class="hl-num">${escapeHtml(line.slice(i, j))}</span>`;
      i = j;
      continue;
    }
    if (/[A-Za-z_$]/.test(c)) {
      let j = i + 1;
      while (j < line.length && /[A-Za-z0-9_$]/.test(line[j])) j += 1;
      const word = line.slice(i, j);
      const cls = KEYWORDS.has(word) ? "hl-kw" : (/^[A-Z]/.test(word) ? "hl-type" : "");
      html += cls ? `<span class="${cls}">${escapeHtml(word)}</span>` : escapeHtml(word);
      i = j;
      continue;
    }
    html += escapeHtml(c);
    i += 1;
  }
  return html || " ";
}

function paint(block) {
  const code = block.querySelector("code");
  if (!code || code.dataset.painted === "1") return;
  const text = code.textContent.replace(/\n$/, "");
  const lines = text.split("\n");
  code.innerHTML = lines.map((line, index) => {
    return `<span class="code-line" data-line="${index + 1}">${highlightJava(line)}</span>`;
  }).join("\n");
  code.dataset.painted = "1";
}

for (const block of document.querySelectorAll(".reference-solution")) {
  const pre = block.querySelector(".solution-code");
  if (pre) paint(pre);
  const note = block.querySelector(".reference-note");
  for (const button of block.querySelectorAll(".reference-step")) {
    button.addEventListener("click", () => {
      for (const other of block.querySelectorAll(".reference-step")) {
        other.setAttribute("aria-pressed", String(other === button));
      }
      const start = Number(button.dataset.start);
      const end = Number(button.dataset.end);
      for (const line of block.querySelectorAll(".code-line")) {
        const number = Number(line.dataset.line);
        line.classList.toggle("focus-line", number >= start && number <= end);
      }
      if (note) note.textContent = button.dataset.note || "";
      const focus = block.querySelector(".code-line.focus-line");
      if (focus) focus.scrollIntoView({ block: "nearest", inline: "nearest" });
    });
  }
  const copy = block.querySelector(".copy-solution");
  if (copy) {
    copy.addEventListener("click", async () => {
      const status = block.querySelector(".copy-result");
      const raw = block.querySelector(".solution-code code");
      try {
        await navigator.clipboard.writeText(raw ? raw.textContent : "");
        if (status) status.textContent = "这段 Java 已复制。";
      } catch {
        if (status) status.textContent = "浏览器未允许复制，请直接选中代码。";
      }
    });
  }
}
})();
