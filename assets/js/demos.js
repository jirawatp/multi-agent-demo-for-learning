/* =============================================================================
   demos.js — the two interactive demos
     1) Orchestrator-Worker simulator  (#demos)
     2) Agent Builder — generate a sub-agent .md  (#builder)
   Exposes window.Demos = { init, setLang }.
   ========================================================================== */
(function () {
  "use strict";

  const C = window.CONTENT;
  let lang = "th";
  const t = (key) => (C.T[key] ? C.T[key][lang] : key);
  const $ = (id) => document.getElementById(id);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rint = (a, b) => Math.floor(a + Math.random() * (b - a));

  /* =======================================================================
     DEMO 1 — Orchestrator-Worker simulator
     ===================================================================== */
  let simRunning = false;
  let simTimers = [];
  let queryDirty = false;

  const later = (fn, ms) => { const id = setTimeout(fn, ms); simTimers.push(id); return id; };
  const clearTimers = () => { simTimers.forEach(clearTimeout); simTimers = []; };

  function currentScenario() {
    const sel = $("simPreset");
    return C.SCENARIOS[sel.selectedIndex] || C.SCENARIOS[0];
  }

  function fillScenarioSelect() {
    const sel = $("simPreset");
    const keep = sel.selectedIndex < 0 ? 0 : sel.selectedIndex;
    sel.innerHTML = "";
    C.SCENARIOS.forEach((s) => {
      const o = document.createElement("option");
      o.textContent = s.label[lang];
      sel.appendChild(o);
    });
    sel.selectedIndex = keep;
  }

  function syncQueryToScenario() {
    if (queryDirty) return;
    $("simQuery").value = currentScenario().query[lang];
  }

  function resetSim() {
    clearTimers();
    simRunning = false;
    $("simAgents").innerHTML = "";
    $("simFinal").hidden = true;
    $("simFinalBody").textContent = "";
    $("simLead").classList.remove("is-working");
    $("simLeadMsg").textContent = t("d1.idle");
    $("mAgents").textContent = "0";
    $("mTokens").textContent = "0";
    $("mParallel").textContent = "0s";
    $("mSequential").textContent = "0s";
    $("barParallel").style.width = "0";
    $("barSequential").style.width = "0";
    const run = $("simRun");
    run.disabled = false;
    run.textContent = t("d1.run");
  }

  function makeAgentCard(agent, idx) {
    const card = document.createElement("div");
    card.className = "agent-card";
    card.style.animationDelay = reduceMotion ? "0s" : idx * 0.12 + "s";
    card.innerHTML = `
      <div class="agent-head">
        <span class="agent-name"></span>
        <span class="agent-status st-queued"></span>
      </div>
      <span class="agent-mandate"></span>
      <span class="agent-log"></span>
      <div class="agent-prog"><i></i></div>`;
    card.querySelector(".agent-name").textContent = agent.name[lang];
    card.querySelector(".agent-mandate").textContent = "↳ " + agent.mandate[lang];
    card.querySelector(".agent-status").textContent = t("d1.statusQueued");
    return card;
  }

  function setStatus(card, state) {
    const s = card.querySelector(".agent-status");
    s.className = "agent-status st-" + state;
    s.textContent = t("d1.status" + state.charAt(0).toUpperCase() + state.slice(1));
  }

  function runSim() {
    if (simRunning) return;
    resetSim();
    simRunning = true;
    const scenario = currentScenario();
    const agents = scenario.agents;
    const run = $("simRun");
    run.disabled = true;
    run.textContent = t("d1.running");

    // Lead plans
    $("simLead").classList.add("is-working");
    $("simLeadMsg").textContent = t("d1.leadPlanning");
    $("mAgents").textContent = String(agents.length);

    const planMs = reduceMotion ? 0 : 650;
    later(() => { $("simLeadMsg").textContent = t("d1.leadSpawning"); }, planMs);

    // Per-agent simulated work (decoupled from short visual timing)
    const simSeconds = agents.map(() => 6 + Math.random() * 7);
    const tokens = agents.reduce((sum) => sum + rint(1500, 2800), 2500);
    const parallelS = Math.round(Math.max(...simSeconds) + 3);
    const sequentialS = Math.round(simSeconds.reduce((a, b) => a + b, 0) + 3);

    const stage = $("simAgents");
    let finished = 0;

    agents.forEach((agent, i) => {
      const card = makeAgentCard(agent, i);
      stage.appendChild(card);
      const prog = card.querySelector(".agent-prog i");
      const logEl = card.querySelector(".agent-log");
      const startAt = planMs + (reduceMotion ? 0 : 200 + i * 120);
      const dur = reduceMotion ? 0 : 1400 + Math.random() * 1300;

      later(() => {
        setStatus(card, "running");
        if (reduceMotion) { prog.style.width = "100%"; }
        else { prog.style.transitionDuration = dur / 1000 + "s"; prog.style.width = "100%"; }
        // stream log lines across the duration
        const logs = agent.logs[lang];
        logs.forEach((line, k) => {
          later(() => { logEl.textContent = line; }, reduceMotion ? 0 : ((k + 1) / (logs.length + 1)) * dur);
        });
      }, startAt);

      later(() => {
        setStatus(card, "done");
        card.classList.add("done");
        prog.style.width = "100%";
        logEl.textContent = agent.logs[lang][agent.logs[lang].length - 1];
        finished++;
        if (finished === agents.length) finishSim(scenario, { tokens, parallelS, sequentialS });
      }, startAt + dur);
    });
  }

  function finishSim(scenario, m) {
    $("simLeadMsg").textContent = t("d1.leadSynth");
    const reveal = () => {
      $("simLead").classList.remove("is-working");
      $("simLeadMsg").textContent = t("d1.finalTitle");
      $("simFinalBody").textContent = scenario.synthesis[lang];
      $("simFinal").hidden = false;
      $("mTokens").textContent = m.tokens.toLocaleString("en-US");
      $("mParallel").textContent = m.parallelS + "s";
      $("mSequential").textContent = m.sequentialS + "s";
      $("barSequential").style.width = "100%";
      $("barParallel").style.width = Math.max(8, (m.parallelS / m.sequentialS) * 100) + "%";
      const run = $("simRun");
      run.disabled = false;
      run.textContent = t("d1.run");
      simRunning = false;
    };
    later(reveal, reduceMotion ? 0 : 700);
  }

  /* =======================================================================
     DEMO 2 — Agent Builder
     ===================================================================== */
  let activePreset = "code-reviewer";
  let lastPreview = "";

  function buildToolChips() {
    const wrap = $("toolChips");
    wrap.innerHTML = "";
    C.TOOL_OPTIONS.forEach((tool) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.textContent = tool;
      b.dataset.tool = tool;
      b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", () => {
        b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true");
        renderPreview();
      });
      wrap.appendChild(b);
    });
  }

  function selectedTools() {
    return C.TOOL_OPTIONS.filter(
      (tool) => $("toolChips").querySelector(`[data-tool="${tool}"]`).getAttribute("aria-pressed") === "true"
    );
  }

  function setTools(tools) {
    $("toolChips").querySelectorAll(".chip").forEach((c) => {
      c.setAttribute("aria-pressed", tools.includes(c.dataset.tool) ? "true" : "false");
    });
  }

  function fillSelectsLabels() {
    const mem = $("bMemory");
    const memVal = mem.value || "project";
    mem.innerHTML = "";
    [["project", "project"], ["user", "user"], ["none", t("d2.memoryNone")]].forEach(([v, label]) => {
      const o = document.createElement("option"); o.value = v; o.textContent = label; mem.appendChild(o);
    });
    mem.value = memVal;

    const mdl = $("bModel");
    const mdlVal = mdl.value || "inherit";
    mdl.innerHTML = "";
    [["inherit", t("d2.modelInherit")], ["opus", "opus"], ["sonnet", "sonnet"], ["haiku", "haiku"]].forEach(([v, label]) => {
      const o = document.createElement("option"); o.value = v; o.textContent = label; mdl.appendChild(o);
    });
    mdl.value = mdlVal;
  }

  function applyPreset(id) {
    const p = C.BUILDER_PRESETS.find((x) => x.id === id);
    if (!p) return;
    activePreset = id;
    $("bName").value = p.name;
    $("bDesc").value = p.description[lang];
    setTools(p.tools);
    $("bMemory").value = p.memory;
    $("bModel").value = p.model;
    $("bPrompt").value = p.prompt[lang];
    $("bUsage").value = p.usage[lang];
    markActivePreset();
    renderPreview();
  }

  function markActivePreset() {
    $("presetBtns").querySelectorAll(".preset-btn").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.id === activePreset);
    });
  }

  function buildPresetButtons() {
    const wrap = $("presetBtns");
    wrap.innerHTML = "";
    C.BUILDER_PRESETS.forEach((p) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "preset-btn";
      b.dataset.id = p.id;
      b.textContent = p.label[lang];
      b.addEventListener("click", () => applyPreset(p.id));
      wrap.appendChild(b);
    });
  }

  function renderPreview() {
    const name = ($("bName").value.trim() || "my-agent").replace(/\s+/g, "-");
    const desc = $("bDesc").value.trim();
    const tools = selectedTools().join(", ");
    const memory = $("bMemory").value;
    const model = $("bModel").value;
    const prompt = $("bPrompt").value.trim();
    const usage = $("bUsage").value.trim();

    let out = "---\n";
    out += "name: " + name + "\n";
    if (desc) out += "description: " + desc + "\n";
    if (tools) out += "tools: " + tools + "\n";
    if (memory && memory !== "none") out += "memory: " + memory + "\n";
    if (model && model !== "inherit") out += "model: " + model + "\n";
    out += "---\n\n";
    out += (prompt || "You are a helpful specialized agent.") + "\n";
    if (usage) out += "\n# Usage\n> " + usage + "\n";

    // textContent — never innerHTML — because this is user-controlled input.
    $("bPreview").textContent = out;
    $("bPath").textContent = "~/.claude/agents/" + name + ".md";
    lastPreview = out;
  }

  async function copyPreview() {
    const btn = $("bCopy");
    try {
      await navigator.clipboard.writeText(lastPreview);
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = lastPreview; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (_) {}
      document.body.removeChild(ta);
    }
    const original = t("d2.copy");
    btn.textContent = t("d2.copied");
    setTimeout(() => { btn.textContent = original; }, 1500);
  }

  function downloadPreview() {
    const name = ($("bName").value.trim() || "my-agent").replace(/\s+/g, "-");
    const blob = new Blob([lastPreview], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = name + ".md";
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  /* =======================================================================
     Wiring
     ===================================================================== */
  function init(initialLang) {
    lang = initialLang || "th";

    // Demo 1
    fillScenarioSelect();
    syncQueryToScenario();
    $("simPreset").addEventListener("change", () => { queryDirty = false; syncQueryToScenario(); });
    $("simQuery").addEventListener("input", () => { queryDirty = true; });
    $("simRun").addEventListener("click", runSim);
    $("simReset").addEventListener("click", resetSim);
    $("simLeadMsg").textContent = t("d1.idle");

    // Demo 2
    buildPresetButtons();
    buildToolChips();
    fillSelectsLabels();
    ["bName", "bDesc", "bPrompt", "bUsage"].forEach((id) => $(id).addEventListener("input", renderPreview));
    ["bMemory", "bModel"].forEach((id) => $(id).addEventListener("change", renderPreview));
    $("bCopy").addEventListener("click", copyPreview);
    $("bDownload").addEventListener("click", downloadPreview);
    applyPreset("code-reviewer");
  }

  function setLang(newLang) {
    lang = newLang;
    // Demo 1
    fillScenarioSelect();
    syncQueryToScenario();
    if (!simRunning && $("simFinal").hidden) $("simLeadMsg").textContent = t("d1.idle");
    $("simRun").textContent = simRunning ? t("d1.running") : t("d1.run");
    // Demo 2 — relabel option text without touching user-entered values
    fillSelectsLabels();
    buildPresetButtons();
    markActivePreset();
    renderPreview();
  }

  window.Demos = { init, setLang };
})();
