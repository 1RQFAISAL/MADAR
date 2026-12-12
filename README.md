# Quinque Linguae — Complete Polyglot Learning Platform

A full-featured, offline-first 4-week (28-day) polyglot learning platform covering **German (A1)**, **Mandarin Chinese**, **Russian**, **French**, and **Italian**.

## Platform Modules
1. **4-Week Progressive Curriculum (140 Sessions):** Aligned daily themes across Weeks 1–4 (Survival, City Life, Daily Routine, Opinions & Past/Future), each with grammar notes, examples, mini-dialogues, audio playback, and 4-question shuffled Mastery Checks.
2. **Spaced Repetition Engine (`js/srs.js`):** Real SM-2 algorithm (`Again / Hard / Good / Easy`) with ease factor & interval scheduling, automatic enrollment from completed sessions & starred words, and a dedicated **SRS Review** queue.
3. **4-Skill Practice Studio (inside every lesson):**
   - **Study & Dialogue:** Vocab + examples + contextual mini-dialogues (`1.0x`, `0.7x`, `Play All`).
   - **Flashcards:** Active Recall with instant SM-2 rating and keyboard shortcuts (`Space`, `←`, `→`).
   - **Listening & Dictation:** Audio dictation with typing + scrambled Word Bank assembly and accuracy scoring.
   - **Speaking Mic Studio (`js/audio.js`):** Live browser `SpeechRecognition` pronunciation evaluation with Levenshtein similarity scoring.
4. **Scripts, Tones & Phonetics Lab (`data/scripts_and_roleplay.js`):**
   - **Mandarin 4 Tones:** Visual SVG pitch contours, minimal pairs, and an interactive **Tone Ear Quiz**.
   - **Russian Cyrillic Trainer:** Grouped into True Friends, False Friends, and Unique Letters with audio + **Speed-Read Quiz**.
   - **European Phonetics:** Key German, French, and Italian pronunciation rules with audio samples.
5. **Roleplay Tutor & Graded Stories:**
   - **Interactive Offline Roleplay:** Branching real-world scenarios for all 5 languages (Berlin Café, Beijing Tea Shop, Moscow Metro, Paris Bakery, Rome Gelateria).
   - **Graded Stories:** Progressive short stories with tap-to-reveal translations & full audio.
   - **Live AI Tutor (BYOK):** Optional free-form conversation via Gemini API using your own locally stored API key.
6. **Vocabulary Bank & Analytics Studio:**
   - Searchable 4-week + custom phrase bank with Flashcard Drill.
   - **12-Week Activity Heatmap**, per-language mastery bars, custom daily study plan presets (`15m / 50m / 75m`), browser reminder notifications, **Mini-CMS Custom Phrase Creator**, Parchment/Dark theme, **EN / عربي (RTL)** UI toggle, JSON Export/Import, and optional Supabase REST Cloud Sync.

## Optional Supabase Table Schema (for Cloud Sync)
```sql
create table if not exists quinque_sync (
  profile_id text primary key,
  payload jsonb not null,
  updated_at timestamptz default now()
);
```

## Running Locally (With HD Studio Human Neural Voices)
Run the included local neural TTS server for broadcast-grade native voices (`Katja/Conrad`, `Xiaoxiao/Yunxi`, `Svetlana/Dmitry`, `Denise/Henri`, `Elsa/Diego`) with local MP3 disk caching:

```bash
.venv/bin/python server.py
```

Then visit `http://localhost:8000` (all audio buttons automatically upgrade to HD Neural MP3s).
