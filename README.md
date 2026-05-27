# Multi-Agent 101 — Interactive Demo

A bilingual (ไทย / English) single-page site that teaches **multi-agent AI**
concepts and lets you play with two interactive demos. Built as plain
HTML/CSS/JS — no build step, no dependencies.

## What's inside

| # | Section | Covers |
|---|---------|--------|
| 1 | **Terminology** | Sub-Agent vs Multi-Agent vs Agent Team |
| 2 | **Orchestrator-Worker** | The Lead + Sub-agents pattern, and when to use it |
| 3 | **Trade-offs** | Pros vs cons, with a rule of thumb |
| 4 | **BMAD** | Agile, AI-driven framework with agent personas |
| 5 | **Use cases** | Real-world patterns + a `code-reviewer` example |
| 🅐 | **Demo: Orchestrator-Worker simulator** | Watch a Lead spawn parallel sub-agents and synthesize a result |
| 🅑 | **Demo: Agent Builder** | Compose a sub-agent and generate its `.md` file live |

Use the **TH / EN** toggle in the header to switch languages; the choice is
remembered across visits.

## Run locally

It's a static site, so any web server works:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy to GitHub Pages

This repo ships a GitHub Actions workflow (`.github/workflows/pages.yml`) that
publishes the site automatically.

1. Push to the `main` (or `claude/determined-cori-qIcS6`) branch.
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. The next push (or a manual "Run workflow") deploys the site; the live URL
   appears in the Actions run summary.

## Project layout

```
index.html              # markup + section scaffolding
assets/css/styles.css   # design system (cream + terracotta + sage)
assets/js/i18n.js        # all TH/EN content — single source of truth
assets/js/demos.js       # the two interactive demos
assets/js/app.js          # i18n apply, rendering, nav, reveal
.github/workflows/pages.yml
```

> The simulator's numbers (tokens, timings) are **illustrative** — nothing
> calls a real model. The demos run entirely in the browser.
