# AGENTS.md — مَدار (MADAR)

## 1. Project Identity & Current Scope (Dec 2026)
- **Project Name:** مَدار (MADAR) — Personal University Platform (Owner: Faisal Rakan).
- **Primary Reference:** `~/Desktop/MADAR-Handoff.md` & `~/Desktop/MADAR-Register-v1.xlsx` (1,000 indexed planning ideas; 296 Keep / 630 Merge / 74 Defer).
- **Focus & Languages (7 Tracks):**
  - **English (Primary Focus):** EF SET baseline **50/100 (B1)**, long-term target **C1**. Organized into **5 courses: ENG301–ENG305** (do NOT add legacy 6 sub-tracks from idea #351 as new courses).
  - **6 Additional Languages:** German, French, Italian, Russian, Mandarin Chinese, and Spanish (beginner tracks with specialized tools).
- **Current Milestone:** Pilot **ENG301** (Reading & Critical Thinking). Next priority is practice: clarify the writing prompt first, then test on a new short text (claim, evidence, inference limits), tracking instruction comprehension separately from answer correctness.

## 2. Actual Repository Structure (`~/Desktop/MADAR`)
- **Frontend / Static Site (GitHub Pages compatible):** `index.html`, `styles.css`, `curriculum.js`, `sw.js`, `manifest.json`, `icon.svg`, `.nojekyll`, `js/`, `data/`, `assets/`, `audio/`, `studio_100_layouts.html`, `studio_100_taiz.html`.
- **Sub-apps & Experiments:** `madar-v2/`, `atlas-100/`, `worlds/`, `hf_space_voice/`.
- **Local Python Backend / APIs (local use only):** `server.py`, `madar_mobile_api.py`, `madar_os_api.py`, `scripts/`.
- **Important:** Do NOT break static deployment on GitHub Pages (`.nojekyll` is present). Any Python/local API features must stay cleanly separated or degrade gracefully on static hosting.

## 3. Core Content & Integrity Rules (CRITICAL)
- **Never fabricate attribution:** Before attributing any book, lab, edition, or syllabus to a specific university, verify the university source, edition, and author. Clearly distinguish **MADAR original exercises** from cited textbook material.
- **No silent scope changes:** Keep decisions in `MADAR-Register-v1.xlsx` intact. Do NOT auto-merge, delete, or publish finalized constitution changes without explicit user approval.
- **Distinguish planning vs. implementation:** An indexed idea in the register does not mean the feature is already built or licensed.
- **Footer:** Preserve `Faisal Rakan` attribution in the footer.

## 4. Roles & Workflow Rules (Antigravity + OpenAI Codex)
- **Antigravity (UI / Interactive Builder):** Build and refine layouts, CSS (`styles.css`), RTL Arabic + LTR target-language rendering, interactive modules, and `madar-v2/` or `worlds/` UI work.
- **OpenAI Codex (Reviewer / Logic / Backend):** Audit and fix JavaScript logic (`js/`, `curriculum.js`), edge cases, `sw.js` caching, Python local APIs (`server.py`, `madar_mobile_api.py`, `madar_os_api.py`), and write clean documentation or tests.
- **Hardware Constraint (MacBook Air M2, 8GB RAM):** Work **sequentially** (turn-taking), NOT in parallel heavy sessions. Finish and close/idle one agent before running the other on the same repo.
- **Single-Step & Minimal Diff:** Edit only the files directly required by the current prompt. Do NOT rewrite unrelated files like the full `styles.css` (242 KB) or `server.py` (112 KB) unnecessarily.
- **End-of-Task Summary:** Briefly list modified files and exact browser checks to perform.
