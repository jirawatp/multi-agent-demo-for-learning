/* =============================================================================
   i18n.js — Single source of truth for all bilingual (TH / EN) content.
   Everything the page renders comes from here so translations never drift.
   Attached to window.CONTENT for use by app.js and demos.js (plain scripts).
   ========================================================================== */
(function () {
  "use strict";

  // Flat keyed strings. Reference from HTML via data-i18n="key"
  // (textContent) or data-i18n-html="key" (innerHTML, author-trusted only).
  const T = {
    "meta.title": {
      th: "Multi-Agent — แนวคิด วิธีทำงาน และเดโม",
      en: "Multi-Agent — Concepts, How It Works & Demos",
    },
    "brand.name": { th: "Multi-Agent 101", en: "Multi-Agent 101" },
    "brand.tag": { th: "เรียนรู้ + ลองเล่น", en: "Learn + Play" },

    // ---- Navigation ----
    "nav.terms": { th: "คำศัพท์", en: "Terms" },
    "nav.pattern": { th: "Pattern", en: "Pattern" },
    "nav.tradeoffs": { th: "ข้อดี/ข้อเสีย", en: "Trade-offs" },
    "nav.bmad": { th: "BMAD", en: "BMAD" },
    "nav.usecases": { th: "Use Cases", en: "Use Cases" },
    "nav.demo": { th: "เดโม", en: "Demos" },
    "nav.langLabel": { th: "ภาษา", en: "Language" },
    "nav.skip": { th: "ข้ามไปยังเนื้อหา", en: "Skip to content" },

    // ---- Hero ----
    "hero.eyebrow": { th: "แนวคิด · วิธีทำงาน · เดโม", en: "Concepts · How It Works · Demos" },
    "hero.title": {
      th: "ทำความเข้าใจ <em>Multi-Agent</em> แบบลงมือลองได้จริง",
      en: "Understand <em>Multi-Agent</em> AI — hands-on",
    },
    "hero.subtitle": {
      th: "Sub-agent คืออะไร ต่างจาก multi-agent อย่างไร ทำงานยังไง ดีตรงไหน ควรใช้เมื่อไหร่ — พร้อมเดโมโต้ตอบ 2 ตัวให้ลองเล่นด้านล่าง",
      en: "What a sub-agent is, how it differs from multi-agent, how it works, why it helps, and when to use it — plus 2 interactive demos to play with below.",
    },
    "hero.ctaDemo": { th: "ลองเดโมเลย", en: "Try the demos" },
    "hero.ctaLearn": { th: "เริ่มจากพื้นฐาน", en: "Start with the basics" },
    "hero.statAgents": { th: "sub-agent ขนานใน Claude Code", en: "parallel sub-agents in Claude Code" },
    "hero.statSpeed": { th: "เร็วขึ้นเมื่อทำงานขนาน", en: "faster when run in parallel" },
    "hero.statTokens": { th: "token เทียบ single-agent", en: "tokens vs single-agent" },

    // ---- Section 1: Terminology ----
    "s1.kicker": { th: "01 · 3 แนวคิด", en: "01 · 3 concepts" },
    "s1.title": {
      th: "แยกคำสับสน — Sub-Agent, Multi-Agent, Agent Team",
      en: "Untangling the terms — Sub-Agent, Multi-Agent, Agent Team",
    },
    "s1.lead": {
      th: "สามคำนี้ถูกใช้สลับกันจนงง จริง ๆ แล้วอยู่กันคนละระดับ: ตัวทำงาน, สถาปัตยกรรม, และวิธีคุยข้าม session",
      en: "These three get used interchangeably, but they live at different levels: a worker, an architecture, and a way of talking across sessions.",
    },
    "s1.key": {
      th: "<b>KEY:</b> Sub-agent = worker เดียว · Multi-agent = architecture · Agent Team = sub-agent ข้าม session",
      en: "<b>KEY:</b> Sub-agent = a single worker · Multi-agent = an architecture · Agent Team = sub-agents across sessions",
    },

    // ---- Section 2: Orchestrator-Worker ----
    "s2.kicker": { th: "02 · PATTERN หลัก", en: "02 · Core PATTERN" },
    "s2.title": { th: "Orchestrator-Worker — Lead + Sub-agents", en: "Orchestrator-Worker — Lead + Sub-agents" },
    "s2.lead": {
      th: "Pattern ที่พบบ่อยที่สุด: มี Lead หนึ่งตัวคอยวางแผนและรวมผล ส่วนงานหนัก ๆ กระจายให้ sub-agent ทำขนานกันใน context ของตัวเอง",
      en: "The most common pattern: one Lead plans and synthesizes, while the heavy lifting is split across sub-agents running in parallel, each in its own context.",
    },
    "s2.flow": {
      th: "Lead วิเคราะห์ + วางแผน → spawn sub-agents พร้อม mandate → ทำงานใน context แยก → Lead สังเคราะห์ผลรวม",
      en: "Lead analyzes + plans → spawns sub-agents with a mandate → they work in separate contexts → Lead synthesizes the combined result",
    },
    "s2.userQuery": { th: "User query ↓", en: "User query ↓" },
    "s2.finalResult": { th: "↑ final result", en: "↑ final result" },
    "s2.leadAgent": { th: "Lead Agent", en: "Lead Agent" },
    "s2.subAgent": { th: "Sub-Agent", en: "Sub-Agent" },
    "s2.subMeta": { th: "ขนาน · context แยก", en: "parallel · own context" },
    "s2.whenTitle": { th: "ใช้ pattern นี้เมื่อไหร่", en: "When to reach for this pattern" },

    // ---- Section 3: Pros / Cons ----
    "s3.kicker": { th: "03 · ข้อดี VS ข้อควรระวัง", en: "03 · Pros vs Cautions" },
    "s3.title": { th: "Multi-Agent — ไม่ใช่คำตอบของทุกปัญหา", en: "Multi-Agent — not the answer to everything" },
    "s3.lead": {
      th: "ทรงพลังแต่แพง ลองชั่งน้ำหนักก่อนตัดสินใจ",
      en: "Powerful but expensive — weigh it before you commit.",
    },
    "s3.prosTitle": { th: "PROS · ข้อดี", en: "PROS · upsides" },
    "s3.consTitle": { th: "CONS · ข้อควรระวัง", en: "CONS · cautions" },
    "s3.rule": {
      th: "<b>RULE OF THUMB:</b> ใช้ multi-agent เมื่องานใหญ่พอที่ต้นทุน token จะคุ้ม · งานเล็กใช้ single-agent ดีกว่า",
      en: "<b>RULE OF THUMB:</b> Use multi-agent when the task is big enough that the token cost pays off · for small tasks, single-agent wins.",
    },

    // ---- Section 4: BMAD ----
    "s4.kicker": { th: "04 · MULTI-AGENT FRAMEWORK", en: "04 · MULTI-AGENT FRAMEWORK" },
    "s4.title": { th: "BMAD — Agile แบบ AI · ทีม agent มี persona ครบ", en: "BMAD — AI-style Agile · a full team of agent personas" },
    "s4.lead": {
      th: "<b>Breakthrough Method for Agile AI-Driven Development</b> — แทนการ \"vibe code\" ด้วย agent persona + spec ที่จับต้องได้ · open-source · model-agnostic",
      en: "<b>Breakthrough Method for Agile AI-Driven Development</b> — replaces \"vibe coding\" with agent personas + tangible specs · open-source · model-agnostic",
    },
    "s4.gate": {
      th: "ทุกขั้นมี quality gate ก่อนข้าม phase · จบ phase 4 วนรอบใหม่ได้",
      en: "Every step has a quality gate before moving on · after phase 4 you can loop again",
    },
    "s4.aacTitle": { th: "AGENT-AS-CODE — persona เป็น .md file", en: "AGENT-AS-CODE — personas are .md files" },
    "s4.aacBody": {
      th: "แต่ละ persona = ไฟล์ markdown มี role · constraint · expected output — version ใน Git ได้, diff ใน PR ได้, share ข้ามทีมได้",
      en: "Each persona = a markdown file with role · constraints · expected output — version it in Git, diff it in PRs, share it across teams.",
    },
    "s4.fitTitle": { th: "เหมาะกับ / ไม่เหมาะกับ", en: "Good for / not for" },
    "s4.fitYes1": { th: "งานใหญ่ · ทีมหลายคน · ต้อง spec ชัด · enterprise", en: "Big projects · multi-person teams · need clear specs · enterprise" },
    "s4.fitYes2": { th: "ใช้กับ Claude Code / Cursor / Antigravity ได้", en: "Works with Claude Code / Cursor / Antigravity" },
    "s4.fitNo1": { th: "bug แก้เร็ว ๆ · prototype 1 หน้า · งานคนเดียวสั้น ๆ", en: "Quick bug fixes · one-page prototypes · short solo tasks" },
    "s4.rule": {
      th: "<b>RULE OF THUMB:</b> ถ้างานต้องเขียน PRD ก่อนอยู่แล้ว — BMAD ลด rework ได้เยอะ · ถ้าแค่ fix bug ใช้ agent ตรง ๆ พอ",
      en: "<b>RULE OF THUMB:</b> If the work needs a PRD anyway — BMAD cuts a lot of rework · if you're just fixing a bug, a direct agent is enough.",
    },

    // ---- Section 5: Use cases ----
    "s5.kicker": { th: "05 · USE CASES", en: "05 · USE CASES" },
    "s5.title": { th: "ใช้จริงตรงไหน + ตัวอย่าง code-reviewer sub-agent", en: "Where it's used + a code-reviewer sub-agent example" },
    "s5.lead": {
      th: "Pattern เดียวกันนี้ใช้ได้หลายงาน และการสร้าง sub-agent ก็ง่ายแค่เขียนไฟล์ .md ไฟล์เดียว",
      en: "The same pattern fits many jobs — and creating a sub-agent is as simple as writing one .md file.",
    },
    "s5.codeTitle": { th: "ตัวอย่าง: code-reviewer sub-agent", en: "Example: code-reviewer sub-agent" },
    "s5.tryBuilder": { th: "อยากสร้างเอง? เลื่อนไปที่ Agent Builder ด้านล่าง ↓", en: "Want to build your own? Jump to the Agent Builder below ↓" },

    // ---- Demo 1: Orchestration ----
    "d1.kicker": { th: "เดโม #1 · โต้ตอบได้", en: "DEMO #1 · interactive" },
    "d1.title": { th: "จำลอง Orchestrator-Worker", en: "Orchestrator-Worker simulator" },
    "d1.lead": {
      th: "เลือกสถานการณ์หรือพิมพ์โจทย์เอง แล้วกด Run เพื่อดู Lead วางแผน → spawn sub-agents ขนาน → รวมผล (จำลอง ไม่ได้เรียก API จริง)",
      en: "Pick a scenario or type your own, then hit Run to watch the Lead plan → spawn parallel sub-agents → synthesize (simulated — no real API calls).",
    },
    "d1.presetLabel": { th: "สถานการณ์", en: "Scenario" },
    "d1.queryLabel": { th: "โจทย์ของคุณ", en: "Your query" },
    "d1.run": { th: "▶ Run", en: "▶ Run" },
    "d1.running": { th: "กำลังทำงาน…", en: "Running…" },
    "d1.reset": { th: "ล้าง", en: "Reset" },
    "d1.leadPlanning": { th: "Lead กำลังวิเคราะห์และวางแผน…", en: "Lead is analyzing & planning…" },
    "d1.leadSpawning": { th: "spawn sub-agents พร้อม mandate", en: "spawning sub-agents with mandates" },
    "d1.leadSynth": { th: "Lead สังเคราะห์ผลรวม…", en: "Lead is synthesizing the results…" },
    "d1.idle": { th: "กด Run เพื่อเริ่มจำลอง", en: "Press Run to start the simulation" },
    "d1.finalTitle": { th: "✓ ผลลัพธ์สุดท้าย (สังเคราะห์โดย Lead)", en: "✓ Final result (synthesized by Lead)" },
    "d1.mAgents": { th: "sub-agents", en: "sub-agents" },
    "d1.mTokens": { th: "token (จำลอง)", en: "tokens (sim)" },
    "d1.mParallel": { th: "เวลาขนาน", en: "parallel time" },
    "d1.mSequential": { th: "ถ้าทำทีละตัว", en: "if sequential" },
    "d1.statusQueued": { th: "queued", en: "queued" },
    "d1.statusRunning": { th: "running", en: "running" },
    "d1.statusDone": { th: "done", en: "done" },
    "d1.compareLabel": { th: "ขนาน vs ทำทีละตัว", en: "parallel vs sequential" },
    "d1.note": {
      th: "ตัวเลขทั้งหมดเป็นการจำลองเพื่อการเรียนรู้ ไม่ได้เรียกโมเดลจริง",
      en: "All numbers are simulated for learning — no real model is called.",
    },

    // ---- Demo 2: Builder ----
    "d2.kicker": { th: "เดโม #2 · สร้างเอง", en: "DEMO #2 · build your own" },
    "d2.title": { th: "Agent Builder — สร้าง sub-agent .md", en: "Agent Builder — craft a sub-agent .md" },
    "d2.lead": {
      th: "กรอกฟอร์มแล้วดูไฟล์ persona ถูกสร้างสด ๆ — คัดลอกไปวางใน ~/.claude/agents/ ได้เลย",
      en: "Fill the form and watch the persona file build live — copy it straight into ~/.claude/agents/.",
    },
    "d2.presetLabel": { th: "เริ่มจากเทมเพลต", en: "Start from a template" },
    "d2.fName": { th: "ชื่อ (name)", en: "Name" },
    "d2.fDesc": { th: "คำอธิบาย (description)", en: "Description" },
    "d2.fTools": { th: "เครื่องมือ (tools)", en: "Tools" },
    "d2.fMemory": { th: "หน่วยความจำ (memory)", en: "Memory" },
    "d2.fModel": { th: "โมเดล (model)", en: "Model" },
    "d2.fPrompt": { th: "System prompt", en: "System prompt" },
    "d2.fUsage": { th: "ตัวอย่างการเรียกใช้ (usage)", en: "Usage example" },
    "d2.previewTitle": { th: "พรีวิวไฟล์", en: "File preview" },
    "d2.copy": { th: "คัดลอก", en: "Copy" },
    "d2.copied": { th: "คัดลอกแล้ว ✓", en: "Copied ✓" },
    "d2.download": { th: "ดาวน์โหลด .md", en: "Download .md" },
    "d2.memoryNone": { th: "ไม่มี", en: "none" },
    "d2.modelInherit": { th: "สืบทอด (inherit)", en: "inherit" },
    "d2.hintName": { th: "ใช้ตัวพิมพ์เล็กและขีดกลาง เช่น code-reviewer", en: "lowercase with dashes, e.g. code-reviewer" },

    // ---- Footer ----
    "footer.built": {
      th: "สร้างเพื่อการเรียนรู้แนวคิด multi-agent · เนื้อหาอ้างอิงจากสไลด์เวิร์กช็อป",
      en: "Built to teach multi-agent concepts · content adapted from the workshop slides.",
    },
    "footer.repo": { th: "ซอร์สโค้ดบน GitHub", en: "Source on GitHub" },
    "footer.toTop": { th: "↑ ขึ้นบนสุด", en: "↑ Back to top" },
  };

  // ---- Data-driven sections (kept here so TH/EN stay side by side) ----

  // Section 1 — terminology cards
  const TERM_CARDS = [
    {
      id: "sub",
      tone: "paper",
      icon: "🔧",
      name: { th: "Sub-Agent", en: "Sub-Agent" },
      tagline: { th: "WORKER เฉพาะทาง", en: "specialized WORKER" },
      body: {
        th: "Agent ย่อยที่ main delegate มา · มี context window แยก · ทำงาน 1 อย่าง แล้วส่งเฉพาะสรุปกลับ",
        en: "A sub-agent the main agent delegates to · its own context window · does one job · returns only a summary.",
      },
    },
    {
      id: "multi",
      tone: "accent",
      icon: "🤝",
      name: { th: "Multi-Agent", en: "Multi-Agent" },
      tagline: { th: "สถาปัตยกรรม", en: "an architecture" },
      body: {
        th: "ระบบที่มีหลาย agent · Pattern: Orchestrator-Worker (Lead + Sub-agents) · Claude Code ได้ถึง 10 ตัว",
        en: "A system of multiple agents · Pattern: Orchestrator-Worker (Lead + Sub-agents) · up to 10 in Claude Code.",
      },
    },
    {
      id: "team",
      tone: "sage",
      icon: "👥",
      name: { th: "Agent Team", en: "Agent Team" },
      tagline: { th: "คุยข้าม SESSION", en: "talks across SESSIONS" },
      body: {
        th: "Claude Code experimental · เปิดตัว เม.ย. 2026 · คนละ session · แชร์ task list และคุยกันตรง",
        en: "Claude Code experimental · launched Apr 2026 · separate sessions · share a task list & talk directly.",
      },
    },
  ];

  // Section 2 — when to use
  const WHEN_TO_USE = [
    {
      title: { th: "Context Overflow", en: "Context Overflow" },
      body: { th: "งานเดียวอัดผล search, log, ไฟล์ จน context เต็ม", en: "One task crams in search results, logs and files until the context is full." },
    },
    {
      title: { th: "Sequential Bottleneck", en: "Sequential Bottleneck" },
      body: { th: "1 agent ทำทีละงาน ช้า", en: "A single agent works one task at a time — slow." },
    },
    {
      title: { th: "Jack-of-All", en: "Jack-of-All" },
      body: { th: "agent เดียวเก่งทุกอย่างไม่ได้", en: "One agent can't be great at everything." },
    },
    {
      title: { th: "Complex Tasks", en: "Complex Tasks" },
      body: { th: "งานต้องหาข้อมูลหลายมุม", en: "Work that needs information from many angles." },
    },
  ];

  // Section 3 — pros & cons
  const PROS = [
    { th: "Context isolation — main window ไม่รก", en: "Context isolation — keeps the main window uncluttered" },
    { th: "Parallel execution — เร็ว 3–10 เท่า", en: "Parallel execution — 3–10× faster" },
    { th: "Specialized agent เก่งเฉพาะทาง", en: "Specialized agents with deep expertise" },
    { th: "Tool / permission แยกต่อ agent", en: "Per-agent tool / permission scoping" },
    { th: "Memory ต่อ agent (ข้าม session ได้)", en: "Per-agent memory (can persist across sessions)" },
    { th: "รองรับงานใหญ่เกิน context เดียว", en: "Handles work too big for a single context" },
    { th: "Pattern ยืดหยุ่น: split-merge / orchestrator", en: "Flexible patterns: split-merge / orchestrator" },
    { th: "Debug ต่อตัว agent ได้", en: "Debug agent-by-agent" },
  ];
  const CONS = [
    { th: "ใช้ token ~15x มากกว่า single-agent", en: "Uses ~15× more tokens than single-agent" },
    { th: "Rate limit หมดเร็ว (Max อาจไม่พอ)", en: "Burns rate limits fast (even Max may not be enough)" },
    { th: "Non-deterministic — run เดียวกันได้ผลต่าง", en: "Non-deterministic — the same run can differ" },
    { th: "Integration risk — output ชนกันเอง", en: "Integration risk — outputs can conflict" },
    { th: "Debug ยาก — ต้อง trace หลาย agent", en: "Harder to debug — must trace many agents" },
    { th: "Overhead: prompt + coordination หนัก", en: "Overhead: heavy prompt + coordination cost" },
    { th: "Agent Teams ยัง experimental", en: "Agent Teams are still experimental" },
    { th: "Overkill สำหรับงานง่าย ~95%", en: "Overkill for ~95% of easy tasks" },
  ];

  // Section 4 — BMAD phases & personas
  const BMAD_PHASES = [
    { n: "①", final: false, name: { th: "Analysis", en: "Analysis" }, by: { th: "by Analyst", en: "by Analyst" }, output: { th: "one-page PRD", en: "one-page PRD" } },
    { n: "②", final: false, name: { th: "Planning", en: "Planning" }, by: { th: "by PM", en: "by PM" }, output: { th: "user stories + AC", en: "user stories + AC" } },
    { n: "③", final: false, name: { th: "Solutioning", en: "Solutioning" }, by: { th: "by Architect", en: "by Architect" }, output: { th: "tech spec / design", en: "tech spec / design" } },
    { n: "④", final: true, name: { th: "Implementation", en: "Implementation" }, by: { th: "by Dev + SM", en: "by Dev + SM" }, output: { th: "PR + tests", en: "PR + tests" } },
  ];
  const PERSONAS = [
    { th: "Analyst", en: "Analyst" },
    { th: "Product Manager", en: "Product Manager" },
    { th: "Architect", en: "Architect" },
    { th: "Developer", en: "Developer" },
    { th: "Scrum Master", en: "Scrum Master" },
    { th: "UX Designer", en: "UX Designer" },
  ];

  // Section 5 — use cases
  const USE_CASES = [
    { icon: "🔍", title: { th: "Deep Research", en: "Deep Research" }, body: { th: "Spawn sub-agents ค้นหลายแหล่งขนาน แล้วรวมผล", en: "Spawn sub-agents to search many sources in parallel, then merge." } },
    { icon: "🔧", title: { th: "Full-Stack Dev", en: "Full-Stack Dev" }, body: { th: "Frontend + Backend + Test agent แชร์ task เดียวกัน", en: "Frontend + Backend + Test agents share one task." } },
    { icon: "🛡️", title: { th: "Security Audit", en: "Security Audit" }, body: { th: "Split 50 modules เป็น batch ให้ sub-agent ตรวจ", en: "Split 50 modules into batches for sub-agents to review." } },
    { icon: "💡", title: { th: "Explorer + Critic", en: "Explorer + Critic" }, body: { th: "หลาย agent คิด solution แข่งกัน แล้ว critic เลือกอันที่ดีที่สุด", en: "Several agents propose competing solutions; a critic picks the best." } },
  ];

  // Demo 1 — scenarios (drives the orchestration simulation)
  const SCENARIOS = [
    {
      id: "research",
      label: { th: "Deep research หลายแหล่ง", en: "Deep research, many sources" },
      query: {
        th: "สรุปแนวโน้มสถาปัตยกรรม multi-agent ปี 2026 จากหลายแหล่ง",
        en: "Summarize 2026 multi-agent architecture trends across sources",
      },
      agents: [
        { name: { th: "Academic Scout", en: "Academic Scout" }, mandate: { th: "ค้น arXiv + งานวิจัย", en: "Search arXiv + papers" }, logs: { th: ["ค้น arXiv…", "พบ 7 เปเปอร์", "ดึงบทคัดย่อ", "สรุป 3 ประเด็น"], en: ["Searching arXiv…", "Found 7 papers", "Pulling abstracts", "Summarized 3 themes"] } },
        { name: { th: "Industry Watcher", en: "Industry Watcher" }, mandate: { th: "ดูบล็อกบริษัท + release notes", en: "Scan vendor blogs + release notes" }, logs: { th: ["อ่านบล็อก 5 เจ้า", "เทียบ feature", "จับ pattern ร่วม"], en: ["Read 5 vendor blogs", "Compared features", "Spotted shared patterns"] } },
        { name: { th: "Community Listener", en: "Community Listener" }, mandate: { th: "รวมเสียงจาก dev community", en: "Gather dev community signal" }, logs: { th: ["สแกน forum + issues", "จัดอันดับปัญหาที่เจอบ่อย", "สรุป pain points"], en: ["Scanned forums + issues", "Ranked common problems", "Summed up pain points"] } },
      ],
      synthesis: {
        th: "แนวโน้มหลักปี 2026: (1) Orchestrator-Worker เป็น default pattern (2) ย้ายจาก 'prompt เดียว' ไปสู่ 'persona-as-code' ที่ version ได้ (3) จุดเจ็บหลักคือ token cost และ debuggability — เครื่องมือ tracing กำลังตามมา",
        en: "Top 2026 trends: (1) Orchestrator-Worker is the default pattern (2) a shift from 'single prompt' to versioned 'persona-as-code' (3) the main pain points are token cost & debuggability — tracing tooling is catching up.",
      },
    },
    {
      id: "security",
      label: { th: "Security audit 50 โมดูล", en: "Security audit, 50 modules" },
      query: {
        th: "ตรวจช่องโหว่ความปลอดภัยใน codebase 50 โมดูล",
        en: "Audit a 50-module codebase for security issues",
      },
      agents: [
        { name: { th: "Auth Batch", en: "Auth Batch" }, mandate: { th: "ตรวจ auth + session (โมดูล 1–17)", en: "Review auth + session (modules 1–17)" }, logs: { th: ["สแกน 17 โมดูล", "พบ session ไม่ rotate", "ทำเครื่องหมาย 2 high"], en: ["Scanned 17 modules", "Found non-rotating sessions", "Flagged 2 high"] } },
        { name: { th: "Input Batch", en: "Input Batch" }, mandate: { th: "ตรวจ input/SQL (โมดูล 18–34)", en: "Review input/SQL (modules 18–34)" }, logs: { th: ["ไล่ query ทั้งหมด", "พบ 1 SQLi เสี่ยง", "เสนอ parameterize"], en: ["Traced all queries", "Found 1 SQLi risk", "Suggested parameterizing"] } },
        { name: { th: "Deps Batch", en: "Deps Batch" }, mandate: { th: "ตรวจ dependency (โมดูล 35–50)", en: "Review dependencies (modules 35–50)" }, logs: { th: ["เช็ก lockfile", "พบ 3 CVE", "จัดลำดับความเร่งด่วน"], en: ["Checked lockfile", "Found 3 CVEs", "Prioritized fixes"] } },
      ],
      synthesis: {
        th: "พบประเด็นรวม 6 จุด: 2 high (session, SQLi) ต้องแก้ก่อน, 3 CVE ใน dependency อัปเดตได้ทันที, 1 medium รอ refactor. ไม่มีจุด critical ที่ต้องหยุด deploy",
        en: "6 issues total: 2 high (session, SQLi) to fix first, 3 dependency CVEs patchable now, 1 medium pending a refactor. No critical blocker for deploy.",
      },
    },
    {
      id: "fullstack",
      label: { th: "ฟีเจอร์ full-stack", en: "Full-stack feature" },
      query: {
        th: "เพิ่มฟีเจอร์ 'export รายงาน PDF' ทั้ง frontend + backend + test",
        en: "Add a 'export report as PDF' feature across frontend + backend + tests",
      },
      agents: [
        { name: { th: "Frontend Dev", en: "Frontend Dev" }, mandate: { th: "ปุ่ม export + สถานะโหลด", en: "Export button + loading state" }, logs: { th: ["เพิ่มปุ่มใน toolbar", "ต่อ API", "จัดการ error state"], en: ["Added toolbar button", "Wired the API", "Handled error states"] } },
        { name: { th: "Backend Dev", en: "Backend Dev" }, mandate: { th: "endpoint สร้าง PDF", en: "PDF-generation endpoint" }, logs: { th: ["สร้าง /export route", "เรนเดอร์ PDF จาก template", "stream ไฟล์กลับ"], en: ["Created /export route", "Rendered PDF from template", "Streamed the file back"] } },
        { name: { th: "QA Engineer", en: "QA Engineer" }, mandate: { th: "เทสต์ทั้ง happy + edge case", en: "Test happy + edge cases" }, logs: { th: ["เขียน e2e 4 เคส", "เทสต์ไฟล์ว่าง", "ผ่านทั้งหมด"], en: ["Wrote 4 e2e cases", "Tested empty file", "All green"] } },
      ],
      synthesis: {
        th: "ฟีเจอร์พร้อม merge: ปุ่ม export ต่อกับ endpoint /export ที่เรนเดอร์ PDF แบบ stream, ครอบคลุม e2e 4 เคสรวม edge case ไฟล์ว่าง — เปิด PR พร้อม test ผ่านครบ",
        en: "Feature ready to merge: the export button is wired to an /export endpoint that streams a rendered PDF, covered by 4 e2e cases including the empty-file edge case — PR opened with all tests passing.",
      },
    },
  ];

  // Demo 2 — builder presets & options
  const TOOL_OPTIONS = ["Read", "Grep", "Glob", "Bash", "Edit", "Write", "WebFetch", "WebSearch"];
  const BUILDER_PRESETS = [
    {
      id: "code-reviewer",
      label: { th: "code-reviewer", en: "code-reviewer" },
      name: "code-reviewer",
      description: { th: "Reviews code for quality, best practices, security", en: "Reviews code for quality, best practices, security" },
      tools: ["Read", "Grep", "Glob"],
      memory: "project",
      model: "inherit",
      prompt: { th: "You are a senior code reviewer.\nFocus on: bugs, security, style.", en: "You are a senior code reviewer.\nFocus on: bugs, security, style." },
      usage: { th: "Review the PR diff with the code-reviewer agent", en: "Review the PR diff with the code-reviewer agent" },
    },
    {
      id: "security-auditor",
      label: { th: "security-auditor", en: "security-auditor" },
      name: "security-auditor",
      description: { th: "Audits modules in batches for security issues", en: "Audits modules in batches for security issues" },
      tools: ["Read", "Grep", "Glob", "Bash"],
      memory: "project",
      model: "inherit",
      prompt: { th: "You are a security auditor.\nScan for OWASP Top 10, secrets, and unsafe deps. Report severity per finding.", en: "You are a security auditor.\nScan for OWASP Top 10, secrets, and unsafe deps. Report severity per finding." },
      usage: { th: "Audit the auth module batch for vulnerabilities", en: "Audit the auth module batch for vulnerabilities" },
    },
    {
      id: "deep-researcher",
      label: { th: "deep-researcher", en: "deep-researcher" },
      name: "deep-researcher",
      description: { th: "Researches a topic across many sources in parallel", en: "Researches a topic across many sources in parallel" },
      tools: ["WebSearch", "WebFetch", "Read"],
      memory: "user",
      model: "inherit",
      prompt: { th: "You are a research specialist.\nGather from multiple sources, cite them, and return a concise synthesis — not raw dumps.", en: "You are a research specialist.\nGather from multiple sources, cite them, and return a concise synthesis — not raw dumps." },
      usage: { th: "Research 2026 multi-agent trends and summarize", en: "Research 2026 multi-agent trends and summarize" },
    },
  ];

  window.CONTENT = {
    T,
    TERM_CARDS,
    WHEN_TO_USE,
    PROS,
    CONS,
    BMAD_PHASES,
    PERSONAS,
    USE_CASES,
    SCENARIOS,
    TOOL_OPTIONS,
    BUILDER_PRESETS,
  };
})();
