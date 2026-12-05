(() => {
const data = JSON.parse(document.getElementById("lesson-data").textContent);
let current = 0;
let timer = null;
const $ = (id) => document.getElementById(id);
const escapeHtml = (s) => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

function token(id, label, extra = "") {
  return `<span class="token${extra}" id="${id}">${escapeHtml(label)}</span>`;
}
function node(id, label, sub = "") {
  return `<div class="node" id="${id}">${escapeHtml(label)}${sub ? `<small>${escapeHtml(sub)}</small>` : ""}</div>`;
}

function setup() {
  let html = "";
  if (data.slug === "rules") {
    html = `<p class="muted" id="rule-raw"></p><div class="tokens" id="tokens"></div><div class="expr" id="expr"></div><p class="verdict" id="verdict"></p>`;
  } else if (data.slug === "bikemap") {
    html = `<div class="flow" id="pipes"></div><svg class="path-svg" viewBox="0 0 320 200" role="img" aria-label="三段路径共用端点">
      <polyline id="seg0" points="36,150 110,70" fill="none" stroke="#7aa2ff" stroke-width="6" stroke-linecap="round"/>
      <polyline id="seg1" points="110,70 200,130" fill="none" stroke="#a16207" stroke-width="6" stroke-linecap="round"/>
      <polyline id="seg2" points="200,130 284,48" fill="none" stroke="#7aa2ff" stroke-width="6" stroke-linecap="round"/>
      <circle class="map-dot" id="dot0" cx="36" cy="150" r="7"/>
      <circle class="map-dot" id="dot1" cx="110" cy="70" r="7"/>
      <circle class="map-dot" id="dot2" cx="200" cy="130" r="7"/>
      <circle class="map-dot" id="dot3" cx="284" cy="48" r="7"/>
      <text class="map-label" x="8" y="172">0 Start</text>
      <text class="map-label" x="92" y="58">10</text>
      <text class="map-label" x="168" y="154">490</text>
      <text class="map-label" x="236" y="40">494 Stripe</text>
      <circle id="lm" cx="70" cy="40" r="6" fill="#e11d48" visibility="hidden"/>
      <line id="link" x1="70" y1="40" x2="36" y2="150" stroke="#e11d48" stroke-width="2" stroke-dasharray="4 3" visibility="hidden"/>
    </svg><p class="muted">折线只画出分界，不是按比例。495 个点、50 条 path：蓝 0–10，棕 10–20，一直交替到蓝 480–490，棕色尾巴 490–494。相邻两条在 10、20、…、490 上接上。</p>`;
  } else if (data.slug === "reconciliation") {
    html = `<div class="file-row" id="files"></div><div class="flow" id="banks"></div><pre class="output" id="report-preview"></pre>`;
  } else if (data.slug === "bugsquash") {
    html = `<div class="loop" id="loop"></div>`;
  }
  $("diagram").innerHTML = html;
}

function mark(id, cls = "active") {
  const el = $(id);
  if (el) el.classList.add(cls);
}

function drawRules() {
  const main = ["BLOCK", "IF", "country", "=", '"RU"', "OR", "country", "=", '"US"', "AND", "amount", ">", "1000"];
  const paren = ["BLOCK", "IF", "(", "country", "=", '"RU"', "OR", "country", "=", '"US"', ")", "AND", "amount", ">", "1000"];
  const literal = ["BLOCK", "IF", "merchant", "=", '"Tom and Jerry"'];
  const words = current === 4 ? literal : current === 5 ? paren : main;
  $("rule-raw").textContent = current === 4
    ? '另外一条：BLOCK IF merchant = "Tom and Jerry"'
    : current === 5
      ? 'BLOCK IF (country = "RU" OR country = "US") AND amount > 1000'
      : 'BLOCK IF country = "RU" OR country = "US" AND amount > 1000';
  $("tokens").innerHTML = words.map((word, i) => token("tk" + i, word, word.startsWith('"') ? " string" : "")).join("");
  const expr = $("expr");
  const verdict = $("verdict");
  verdict.className = "verdict";
  if (current === 0) {
    expr.textContent = "题面里的一句。字段在运算符左边，右边是引号字符串或数字。先整句看，再切开。";
    verdict.textContent = "";
    mark("tk0");
  } else if (current === 1) {
    for (let i = 0; i < words.length; i++) mark("tk" + i, i < 2 ? "done" : "active");
    expr.textContent = "BLOCK 和 IF 是动作和引导词。amount、>、1000 各是一个 token。1000 是数字，不是字符串。";
    verdict.textContent = "解析规则和拿交易去算，分成两步。题面要求这两件事分开。";
  } else if (current === 2) {
    for (let i = 0; i < words.length; i++) mark("tk" + i, i >= 10 ? "active" : "done");
    expr.innerHTML = "amount &gt; 1000<br>1000 → 假，规则不命中<br>1001 → 真<br>1500 → 真<br>字符串用同一套运算符，按字典序：name &gt; \"m\" 时 zebra 为真，apple 为假。";
    verdict.textContent = "比较的是字段的值。等号两边对调不在泄漏的题面里，这套测试不接受。";
  } else if (current === 3) {
    for (let i = 0; i < words.length; i++) mark("tk" + i, i >= 9 ? "active" : "done");
    expr.innerHTML = "AND 比 OR 紧，没有括号时：<br>country = RU &nbsp; OR &nbsp; (country = US AND amount &gt; 1000)<br>RU 且 amount 0 → 真 OR 假 → BLOCK<br>US 且 amount 50 → 假 OR 假 → 不命中，ACCEPT<br>US 且 amount 2000 → 假 OR 真 → BLOCK";
    verdict.classList.add("block");
    verdict.textContent = "这是泄漏题面的 Part 2，不是从左到右。RU 已经让 OR 成立，不用再看金额。";
  } else if (current === 4) {
    for (let i = 0; i < words.length; i++) mark("tk" + i, i === 4 ? "active" : "done");
    expr.textContent = '"Tom and Jerry" 是一个字符串。里面的 and 不会变成运算符。关键字大小写不敏感，字段和引号里的值敏感。';
    verdict.textContent = "merchant 等于 Tom and Jerry 才 BLOCK。等于 Tom 则不命中。";
  } else {
    for (let i = 0; i < words.length; i++) mark("tk" + i, i <= 10 ? "active" : "done");
    expr.innerHTML = "括号盖过 AND 优先。同一笔 RU、amount 0：<br>(country = RU OR country = US) AND amount &gt; 1000<br>= 真 AND 假 → 不命中，ACCEPT";
    verdict.classList.add("accept");
    verdict.textContent = "Part 3 是面经里的括号，泄漏题面写到 Part 2 为止。没有第四问去切换优先级。";
  }
}

function drawBike() {
  const steps = [
    ["geo", "读 GeoJSON"],
    ["swap", "经度在前"],
    ["post", "POST JSON"],
    ["png", "保存 PNG 字节"],
  ];
  $("pipes").innerHTML = steps.map(([id, label], i) => `${i ? '<span class="arrow">→</span>' : ""}${node(id, label)}`).join("");
  ["seg0", "seg1", "seg2", "dot0", "dot1", "dot2", "dot3", "lm", "link"].forEach((id) => {
    const el = $(id);
    if (!el) return;
    el.style.opacity = "0.25";
  });
  $("lm").setAttribute("visibility", "hidden");
  $("link").setAttribute("visibility", "hidden");
  const show = (id) => { const el = $(id); if (el) el.style.opacity = "1"; };
  if (current === 0) {
    mark("geo");
    ["dot0", "dot1", "dot2", "dot3"].forEach(show);
  } else if (current === 1) {
    mark("geo", "done");
    mark("swap");
    show("dot0");
  } else if (current === 2) {
    mark("swap", "done");
    mark("post");
  } else if (current === 3) {
    mark("post", "done");
    mark("png");
    ["dot0", "dot3"].forEach(show);
  } else if (current === 4) {
    mark("png", "done");
    ["seg0", "seg1", "seg2", "dot0", "dot1", "dot2", "dot3"].forEach(show);
  } else {
    mark("png", "done");
    ["seg0", "dot0", "lm", "link"].forEach(show);
    $("lm").setAttribute("visibility", "visible");
    $("link").setAttribute("visibility", "visible");
  }
}

function drawRecon() {
  const files = [
    ["f1", "文件 1", "195796", "已提交"],
    ["f2", "文件 2", "806689", "已提交"],
    ["f3", "文件 3", "稍后", "还没进银行行"],
  ];
  $("files").innerHTML = files.map(([id, name, amt, sub]) => `<div class="file-card" id="${id}"><b>${name}</b>${amt}<small>${sub}</small></div>`).join("");
  const banks = $("banks");
  const preview = $("report-preview");
  if (current === 0) {
    mark("f1");
    banks.textContent = "先只看 JSON。fixture 01 的 amt 加总是 195796。merchant 不写进清分文件。";
    preview.textContent = "";
  } else if (current === 1) {
    mark("f1");
    banks.textContent = "一行四个定宽字段，逗号分隔，文件末尾有换行。";
    preview.textContent = "0000088544000000000000,00000001699314317603,0000091088,usd";
  } else if (current === 2) {
    ["f1", "f2", "f3"].forEach((id) => mark(id, "done"));
    banks.innerHTML = node("key", "同一把 API key", "三次 submit");
    preview.textContent = "POST /submit_clearing_file\n字段 clearing_file_contents";
  } else if (current === 3) {
    mark("f1", "done");
    mark("f2", "done");
    mark("f3", "pending");
    banks.innerHTML = node("bank", "银行行 1002485", "195796 + 806689");
    mark("bank");
    preview.textContent = "文件 1、2：SETTLED，同一个 8 位银行号\n文件 3：PENDING,00000000\n不把一个文件拆进两行银行流水。";
  } else {
    mark("f1", "done");
    mark("f2");
    banks.innerHTML = `${node("a", "银行 A", "先结清文件 A")}<span class="arrow">→</span>${node("b", "银行 B", "下一笔扣争议")}`;
    mark("b");
    preview.textContent = "0000000000000000000001,DISPUTE,AAAAAAAA\n0000000000000000000002,SETTLED,BBBBBBBB\n报告里的银行号仍是当初结清它的那一笔。";
  }
}

function drawBug() {
  const steps = [
    ["s0", "1. 跑失败的测试", "读断言，不先搜报错行"],
    ["s1", "2. 说出假设", "我认为失败是因为……"],
    ["s2", "3. 顺着调用找代码", "测试 → 被测类 → 那几行"],
    ["s3", "4. 验证或推翻", "调试器或打印，只看这一处"],
    ["s4", "5. 最小修改后再跑", "仍失败就回到第 2 步"],
  ];
  $("loop").innerHTML = steps.map(([id, label, sub]) => node(id, label, sub)).join("");
  for (let i = 0; i < steps.length; i++) {
    if (i < current) mark("s" + i, "done");
    if (i === current) mark("s" + i);
  }
}

function draw() {
  document.querySelectorAll(".active,.done").forEach((el) => el.classList.remove("active", "done"));
  $("counter").textContent = `${current + 1} / ${data.steps.length}`;
  $("prev").disabled = current === 0;
  $("next").disabled = current === data.steps.length - 1;
  $("step-title").textContent = data.steps[current][0];
  $("step-text").textContent = data.steps[current][2];
  $("trace").textContent = data.steps[current][1];
  $("progress").style.width = `${(100 * (current + 1)) / data.steps.length}%`;
  $("progressbar").setAttribute("aria-valuemax", String(data.steps.length));
  $("progressbar").setAttribute("aria-valuenow", String(current + 1));
  if (data.slug === "rules") drawRules();
  else if (data.slug === "bikemap") drawBike();
  else if (data.slug === "reconciliation") drawRecon();
  else if (data.slug === "bugsquash") drawBug();
}

function stop() {
  clearInterval(timer);
  timer = null;
  $("play").textContent = "自动播放";
}

$("prev").onclick = () => { stop(); current = Math.max(0, current - 1); draw(); };
$("next").onclick = () => { stop(); current = Math.min(data.steps.length - 1, current + 1); draw(); };
$("reset").onclick = () => { stop(); current = 0; draw(); };
$("play").onclick = () => {
  if (timer) { stop(); return; }
  if (current === data.steps.length - 1) { current = 0; draw(); }
  $("play").textContent = "暂停";
  timer = setInterval(() => {
    if (current === data.steps.length - 1) { stop(); return; }
    current += 1;
    draw();
    if (current === data.steps.length - 1) stop();
  }, 3200);
};
$("walkthrough").addEventListener("toggle", () => { if (!$("walkthrough").open) stop(); });
window.addEventListener("pagehide", stop);
setup();
draw();
})();
