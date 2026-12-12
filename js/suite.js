/* Quinque Linguae — Self-Contained Reference Hub, Interactive Reader, Writing Canvas, Notebook & Floating Tutor */
(function () {
  "use strict";

  const REF = window.QUINQUE_REFERENCE;
  const DATA = window.QUINQUE_DATA;
  const AUDIO = window.QuinqueAudio;
  const LANGUAGES = DATA.LANGUAGES;

  let bridge = null; // injected by app.js: { getState, saveState, getAllVocab, addPhraseToBankAndSrs, showToast, langDisplayName, escapeHtml, openYouglishModal }

  let refSubtab = "dict"; // 'dict' | 'grammar' | 'matrix' | 'reader' | 'canvas'
  let refLangId = "de";
  let selectedVerbIdx = 0;

  let dictLoading = false;
  let dictResult = null;
  let dictLastQuery = "";

  let matrixCategory = "all";
  let matrixSearch = "";
  let falseFriendFilter = "all";

  let activeReaderId = REF.READER_TEXTS[0].id;
  let customReaderMode = false;
  let customReaderLang = "de";
  let customReaderText = "";
  let readerLookupWord = null;
  let readerLookupData = null;
  let readerLookupLoading = false;

  let canvasLang = "zh";
  let canvasCharIdx = 0;
  let showGhostGuide = true;
  let canvasStrokes = [];
  let currentStroke = null;

  let notebookLang = "de";

  let tutorOpen = false;
  let tutorMessages = [];
  let tutorBusy = false;

  function esc(s) {
    return bridge ? bridge.escapeHtml(s) : String(s || "");
  }

  function isAr() {
    return bridge && bridge.getState().uiLang === "ar";
  }

  function langObj(id) {
    return LANGUAGES.find((l) => l.id === id) || LANGUAGES[0];
  }

  function langLabel(id) {
    const l = langObj(id);
    return bridge ? bridge.langDisplayName(l) : l.name;
  }

  function renderLangPills(activeId, fnName, subsetIds = null) {
    const list = subsetIds ? LANGUAGES.filter((l) => subsetIds.includes(l.id)) : LANGUAGES;
    return `
      <div class="week-bar">
        ${list.map((l) => `<button type="button" class="week-pill ${l.id === activeId ? "active" : ""}" onclick="${fnName}('${l.id}')">${esc(langLabel(l.id))}</button>`).join("")}
      </div>
    `;
  }

  // Virtual Special-Character Keyboard HTML
  function renderVirtualKeyboard(langId, inputId) {
    const keys = REF.VIRTUAL_KEYBOARDS[langId];
    if (!keys || !keys.length) return "";
    return `
      <div class="vk-row ltr-text" aria-label="Special characters keyboard">
        ${keys.map((ch) => `<button type="button" class="vk-key" onclick="insertVirtualChar('${inputId}', '${esc(ch).replace(/'/g, "\\'")}')">${esc(ch)}</button>`).join("")}
      </div>
    `;
  }

  window.insertVirtualChar = function insertVirtualChar(inputId, ch) {
    const el = document.getElementById(inputId);
    if (!el) return;
    const start = typeof el.selectionStart === "number" ? el.selectionStart : el.value.length;
    const end = typeof el.selectionEnd === "number" ? el.selectionEnd : el.value.length;
    el.value = el.value.slice(0, start) + ch + el.value.slice(end);
    el.focus();
    try { el.setSelectionRange(start + ch.length, start + ch.length); } catch (e) {}
  };

  // ==================== REFERENCE HUB NAVIGATION ====================
  window.setRefSubtab = function setRefSubtab(sub) {
    refSubtab = sub;
    const ids = {
      dict: "refSubDict",
      grammar: "refSubGrammar",
      matrix: "refSubMatrix",
      reader: "refSubReader",
      canvas: "refSubCanvas"
    };
    for (const [k, elId] of Object.entries(ids)) {
      const btn = document.getElementById(elId);
      if (btn) btn.classList.toggle("active", k === sub);
    }
    renderReferenceHub();
  };

  window.selectRefLang = function selectRefLang(langId) {
    refLangId = langId;
    selectedVerbIdx = 0;
    renderReferenceHub();
  };

  function renderReferenceHub() {
    const host = document.getElementById("referenceHost");
    if (!host) return;
    if (refSubtab === "dict") renderDictPanel(host);
    else if (refSubtab === "grammar") renderGrammarPanel(host);
    else if (refSubtab === "matrix") renderMatrixPanel(host);
    else if (refSubtab === "reader") renderReaderPanel(host);
    else if (refSubtab === "canvas") renderCanvasAndNotebookPanel(host);
  }

  // ==================== 1. IN-APP INSTANT DICTIONARY ====================
  function findLocalDictionaryHits(langId, query) {
    const q = query.trim().toLowerCase();
    if (!q || !bridge) return [];
    const all = bridge.getAllVocab();
    return all
      .filter((v) => v.langId === langId && (v.target.toLowerCase().includes(q) || v.meaning.toLowerCase().includes(q) || v.translit.toLowerCase().includes(q)))
      .slice(0, 6);
  }

  function renderDictPanel(host) {
    const ar = isAr();
    const lang = langObj(refLangId);
    const resolvedWord = (dictResult && dictResult.word) || dictLastQuery;
    const localHits = dictLastQuery ? findLocalDictionaryHits(refLangId, dictLastQuery) : [];

    host.innerHTML = `
      ${renderLangPills(refLangId, "selectRefLang")}
      <div class="practice-card">
        <div class="section-head">
          <div class="section-title">${ar ? "القاموس والترجمة الفورية (عربي / إنجليزي ↔ اللغات الخمس + السيليبلز + المرادفات)" : "Bidirectional Dictionary (EN / AR ↔ 5 Languages • Syllables, IPA, Synonyms & Antonyms)"}</div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:8px;">
          <input id="dictLookupInput" class="input-field" style="flex:1 1 240px; font-size:0.95rem;" placeholder="${ar ? "اكتب أي كلمة بالعربي أو الإنجليزي أو اللغة المختارة (مثل: book أو كتاب أو rain)..." : "Type any word in English, Arabic, or target language (e.g. book, rain, كتاب, libro)..."}" value="${esc(dictLastQuery)}" onkeydown="if(event.key==='Enter') runInAppLookup()" />
          <button type="button" class="navy" onclick="runInAppLookup()">${dictLoading ? "..." : (ar ? "🔍 ترجمة وبحث" : "🔍 Translate & Look Up")}</button>
        </div>
        ${renderVirtualKeyboard(refLangId, "dictLookupInput")}
      </div>

      ${dictLoading ? `<div class="empty-state">${ar ? "جاري الترجمة وجلب السيليبلز والمرادفات والأمثلة الصوتية..." : "Translating & fetching syllables, IPA, synonyms, antonyms & examples..."}</div>` : ""}

      ${!dictLoading && dictLastQuery && dictResult ? `
        <div class="grid-2">
          <div class="practice-card">
            <div class="section-head">
              <div>
                <span class="slot-tag">${esc(langLabel(refLangId))}${dictResult.query && dictResult.query.toLowerCase() !== resolvedWord.toLowerCase() ? ` • "${esc(dictResult.query)}" →` : ""}</span>
                <h3 class="ltr-text" style="font-size:1.55rem; margin-top:2px;">${esc(resolvedWord)}</h3>
                ${dictResult.pinyin ? `<div class="translit ltr-text" style="font-size:0.95rem;">Pinyin: ${esc(dictResult.pinyin)}</div>` : ""}
              </div>
              <div style="display:flex; gap:6px; flex-wrap:wrap;">
                <button type="button" class="mini navy" onclick="speakPhraseRaw('${esc(resolvedWord).replace(/'/g, "\\'")}', '${lang.langCode}', 1.0)">▶ 1.0x</button>
                <button type="button" class="mini" onclick="speakPhraseRaw('${esc(resolvedWord).replace(/'/g, "\\'")}', '${lang.langCode}', 0.65)">0.65x</button>
                <button type="button" class="mini" onclick="openYouglishModal('${lang.id}', '${esc(resolvedWord).replace(/'/g, "\\'")}')">YouGlish</button>
                <button type="button" class="mini active-mode" onclick="saveLookupToSrs('${lang.id}')">+ ${ar ? "حفظ في SRS" : "Save to SRS"}</button>
              </div>
            </div>

            <!-- Real Translations Banner (Arabic + English) -->
            <div class="note-box" style="margin-top:8px; display:grid; gap:4px;">
              ${dictResult.arabicMeaning ? `<div><strong>${ar ? "الترجمة العربية:" : "Arabic:"}</strong> ${esc(dictResult.arabicMeaning)}</div>` : ""}
              ${dictResult.englishMeaning ? `<div><strong>${ar ? "المعنى بالإنجليزية:" : "English:"}</strong> ${esc(dictResult.englishMeaning)}</div>` : ""}
              ${dictResult.ipa ? `<div><strong>IPA:</strong> <span class="letter-ipa ltr-text">${esc(dictResult.ipa)}</span></div>` : ""}
            </div>

            <!-- Visual Syllable Breakdown (السيليبلز والنبر) -->
            ${dictResult.syllables && dictResult.syllables.length ? `
              <div style="margin-top:12px;">
                <div class="section-title" style="margin-bottom:6px;">${ar ? `تقطيع المقاطع الصوتية — السيليبلز (${dictResult.syllables.length} مقاطع)` : `Syllables & Stress (${dictResult.syllables.length} syllable${dictResult.syllables.length === 1 ? "" : "s"})`}</div>
                <div class="syl-row ltr-text">
                  ${dictResult.syllables.map((s, idx) => `<span class="syl-chip ${idx === dictResult.stress ? "stressed" : ""}">${esc(s)}</span>${idx < dictResult.syllables.length - 1 ? `<span class="syl-dot">·</span>` : ""}`).join("")}
                </div>
              </div>
            ` : ""}

            <!-- Synonyms & Antonyms (المرادفات والمتضادات) -->
            <div style="margin-top:14px; display:grid; gap:10px;">
              <div>
                <div class="section-title" style="margin-bottom:5px;">${ar ? "المرادفات (Synonyms)" : "Synonyms"}</div>
                ${dictResult.synonyms && dictResult.synonyms.length ? `
                  <div class="word-bank ltr-text" style="margin:0;">
                    ${dictResult.synonyms.map((syn) => `<button type="button" class="mini active-mode" onclick="runInAppLookup('${esc(syn).replace(/'/g, "\\'")}', '${lang.id}')">${esc(syn)}</button>`).join("")}
                  </div>
                ` : `<span class="subtitle">${ar ? "لا توجد مرادفات مسجلة لهذه الكلمة." : "No direct synonyms listed."}</span>`}
              </div>
              <div>
                <div class="section-title" style="margin-bottom:5px;">${ar ? "المتضادات (Antonyms)" : "Antonyms"}</div>
                ${dictResult.antonyms && dictResult.antonyms.length ? `
                  <div class="word-bank ltr-text" style="margin:0;">
                    ${dictResult.antonyms.map((ant) => `<button type="button" class="mini danger-soft" onclick="runInAppLookup('${esc(ant).replace(/'/g, "\\'")}', '${lang.id}')">${esc(ant)}</button>`).join("")}
                  </div>
                ` : `<span class="subtitle">${ar ? "لا توجد متضادات مباشرة لهذه الكلمة." : "No direct antonyms listed."}</span>`}
              </div>
            </div>

            ${dictResult.definitions && dictResult.definitions.length ? `
              <div class="section-title" style="margin-top:14px; margin-bottom:6px;">${ar ? "التعريفات التفصيلية (Wiktionary)" : "Detailed Definitions (Wiktionary)"}</div>
              <div style="display:grid; gap:8px;">
                ${dictResult.definitions.map((d) => `
                  <div style="background:var(--paper); border:1px solid var(--gold-border); border-radius:9px; padding:10px;">
                    <span class="mini-pill" style="margin-bottom:6px; display:inline-block;">${esc(d.pos)}</span>
                    <ol style="padding-inline-start:18px; font-size:0.85rem; display:grid; gap:4px;">
                      ${d.meanings.map((m) => `<li>${esc(m)}</li>`).join("")}
                    </ol>
                  </div>
                `).join("")}
              </div>
            ` : ""}

            ${localHits.length ? `
              <div class="section-title" style="margin-top:14px; margin-bottom:6px;">${ar ? "نتائج مطابقة من منهج المنصة:" : "Matches in Platform Curriculum:"}</div>
              <div style="display:grid; gap:6px;">
                ${localHits.map((h) => `
                  <div style="background:var(--paper); border:1px solid var(--gold-border); border-radius:8px; padding:8px 10px; display:flex; justify-content:space-between; gap:8px; align-items:center;">
                    <div>
                      <strong class="ltr-text">${esc(h.target)}</strong> <span class="translit ltr-text">(${esc(h.translit)})</span>
                      <div class="meaning">${esc(h.meaning)}</div>
                    </div>
                    <button type="button" class="mini" onclick="speakBankItem('${h.key}', 1.0)">▶</button>
                  </div>
                `).join("")}
              </div>
            ` : ""}
          </div>

          <div class="practice-card">
            <div class="section-head">
              <div class="section-title">${ar ? "أمثلة حقيقية من Tatoeba (اضغط ▶ للاستماع الفوري)" : "Real-World Bilingual Examples (Tatoeba)"}</div>
            </div>
            ${dictResult.examples && dictResult.examples.length ? `
              <div style="display:grid; gap:9px;">
                ${dictResult.examples.map((ex) => `
                  <div style="background:var(--paper); border:1px solid var(--gold-border); border-radius:9px; padding:10px;">
                    <div style="display:flex; justify-content:space-between; gap:8px; align-items:flex-start;">
                      <div class="target-word ltr-text" style="font-size:0.95rem;">${esc(ex.target)}</div>
                      <button type="button" class="mini" onmouseenter="preloadHoverAudio('${esc(ex.target).replace(/'/g, "\\'")}', '${lang.langCode}')" onclick="speakPhraseRaw('${esc(ex.target).replace(/'/g, "\\'")}', '${lang.langCode}', 0.92)">▶</button>
                    </div>
                    ${ex.english ? `<div class="meaning" style="margin-top:4px;">${esc(ex.english)}</div>` : ""}
                    ${ex.hasHumanAudio ? `<span class="mini-pill quiz-ok" style="margin-top:5px; display:inline-block;">🎙 Human Recording Available</span>` : ""}
                  </div>
                `).join("")}
              </div>
            ` : `<div class="empty-state">${ar ? "لا توجد أمثلة مطابقة في Tatoeba." : "No Tatoeba example sentences found for this word."}</div>`}
          </div>
        </div>
      ` : !dictLoading ? `
        <div class="empty-state">${ar ? "اكتب أي كلمة بالعربي (مثل: كتاب / مطر) أو بالإنجليزي (مثل: book / rain / happy) أو بلغة الهدف لتحصل على الترجمة الفعلية + السيليبلز + IPA + المرادفات والمتضادات + الصوت الفوري." : "Type any word in English (e.g. book, rain, happy), Arabic (كتاب، مطر), or target language for instant real translation, syllables, IPA, synonyms, antonyms, and 0ms audio."}</div>
      ` : ""}
    `;
  }

  window.runInAppLookup = async function runInAppLookup(overrideWord, overrideLang) {
    const inp = document.getElementById("dictLookupInput");
    const word = (overrideWord !== undefined ? overrideWord : (inp ? inp.value : "")).trim();
    if (!word) return;
    if (overrideLang) refLangId = overrideLang;
    dictLastQuery = word;
    dictLoading = true;
    dictResult = null;
    renderReferenceHub();

    try {
      const res = await fetch(`/api/lookup?lang=${encodeURIComponent(refLangId)}&word=${encodeURIComponent(word)}`);
      if (res.ok) dictResult = await res.json();
    } catch (e) {}
    dictLoading = false;
    renderReferenceHub();

    // Immediately preload translated target word + examples into RAM for 0.0ms click playback!
    if (dictResult && dictResult.word) {
      const lang = langObj(refLangId);
      const preloadList = [{ text: dictResult.word, lang: lang.langCode }];
      (dictResult.examples || []).slice(0, 3).forEach((ex) => preloadList.push({ text: ex.target, lang: lang.langCode }));
      AUDIO.preloadBatch(preloadList);
    }
  };

  window.saveLookupToSrs = function saveLookupToSrs(langId) {
    if (!dictResult || !dictResult.word || !bridge) return;
    const target = dictResult.word;
    const translit = dictResult.pinyin || dictResult.ipa || (dictResult.syllables || []).join("·") || target;
    const meaning = [dictResult.englishMeaning, dictResult.arabicMeaning].filter(Boolean).join(" / ") || "Saved from Dictionary";
    const ex = dictResult.examples && dictResult.examples[0] ? dictResult.examples[0].target : "";
    bridge.addPhraseToBankAndSrs(langId, target, translit, meaning, ex);
  };

  // ==================== 2. GRAMMAR ENCYCLOPEDIA & VERB CONJUGATOR ====================
  window.selectConjVerb = function selectConjVerb(idx) {
    selectedVerbIdx = Number(idx) || 0;
    renderReferenceHub();
  };

  function renderGrammarPanel(host) {
    const ar = isAr();
    const conj = REF.CONJUGATIONS[refLangId] || REF.CONJUGATIONS.de;
    const gram = REF.GRAMMAR_GUIDES[refLangId] || REF.GRAMMAR_GUIDES.de;
    if (selectedVerbIdx >= conj.verbs.length) selectedVerbIdx = 0;
    const activeVerb = conj.verbs[selectedVerbIdx];

    host.innerHTML = `
      ${renderLangPills(refLangId, "selectRefLang")}
      <div class="practice-card">
        <div class="section-head">
          <div class="section-title">${ar ? "مُصرّف الأفعال التفاعلي" : "Interactive Verb Conjugator"}</div>
        </div>
        <div class="week-bar">
          ${conj.verbs.map((v, i) => `<button type="button" class="week-pill ltr-text ${i === selectedVerbIdx ? "active" : ""}" onclick="selectConjVerb(${i})">${esc(v.verb)} (${esc(v.meaning)})</button>`).join("")}
        </div>
        <div class="table-scroll">
          <table class="ref-table">
            <thead>
              <tr>
                <th>${ar ? "الضمير / الصيغة" : "Pronoun / Form"}</th>
                <th>${ar ? "التصريف" : "Conjugation"}</th>
                <th>${ar ? "استماع" : "Audio"}</th>
              </tr>
            </thead>
            <tbody>
              ${conj.pronouns.map((p, i) => {
                const form = activeVerb.present[i] || "—";
                const speakSample = refLangId === "zh" ? form : `${p.split(" ")[0].split("/")[0]} ${form}`;
                return `
                  <tr>
                    <td><strong>${esc(p)}</strong></td>
                    <td class="ltr-text" style="font-weight:700; color:var(--ink);">${esc(form)}</td>
                    <td>${form !== "—" && !form.startsWith("—") ? `<button type="button" class="mini" onclick="speakPhraseRaw('${esc(speakSample).replace(/'/g, "\\'")}', '${conj.langCode}', 0.9)">▶</button>` : ""}</td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
        <div class="grid-2" style="margin-top:12px;">
          <div class="note-box" style="margin-bottom:0;"><strong>${ar ? "الماضي:" : "Past:"}</strong> <span class="ltr-text">${esc(activeVerb.past)}</span><br/><strong>${ar ? "المستقبل:" : "Future:"}</strong> <span class="ltr-text">${esc(activeVerb.future)}</span></div>
          <div class="note-box" style="margin-bottom:0; display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <div><strong>${ar ? "مثال في سياق:" : "In Context:"}</strong><div class="ltr-text" style="margin-top:2px;">${esc(activeVerb.example)}</div></div>
            <button type="button" class="mini navy" onclick="speakPhraseRaw('${esc(activeVerb.example).replace(/'/g, "\\'")}', '${conj.langCode}', 0.9)">▶</button>
          </div>
        </div>
      </div>

      <div class="practice-card">
        <div class="section-head"><div class="section-title">${esc(gram.tableTitle)}</div></div>
        <div class="table-scroll">
          <table class="ref-table">
            <thead>
              <tr>${gram.tableHeaders.map((h) => `<th>${esc(h)}</th>`).join("")}</tr>
            </thead>
            <tbody>
              ${gram.tableRows.map((row) => `<tr>${row.map((cell, ci) => `<td class="${ci > 0 ? "ltr-text" : ""}">${ci === 0 ? `<strong>${esc(cell)}</strong>` : esc(cell)}</td>`).join("")}</tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid">
        ${gram.rules.map((r) => `
          <div class="card">
            <div>
              <h3>${esc(r.title)}</h3>
              <p class="role" style="margin-top:6px;">${esc(r.desc)}</p>
              <div class="compare-box ok" style="margin-top:10px;">
                <div><strong>✓</strong> <span class="ltr-text">${esc(r.right)}</span></div>
                <button type="button" class="mini" onclick="speakPhraseRaw('${esc(r.right).replace(/'/g, "\\'")}', '${gram.langCode}', 0.9)">▶</button>
              </div>
              <div class="compare-box bad" style="margin-top:6px;">
                <div><strong>✗</strong> <span class="ltr-text">${esc(r.wrong)}</span></div>
              </div>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  // ==================== 3. 5-LANGUAGE POLYGLOT MATRIX, TRUE COGNATES & ALL FALSE FRIENDS ====================
  window.setMatrixCategory = function setMatrixCategory(cat) {
    matrixCategory = cat;
    renderReferenceHub();
  };

  window.setMatrixSearch = function setMatrixSearch(val) {
    matrixSearch = val || "";
    renderReferenceHub();
  };

  window.setFalseFriendFilter = function setFalseFriendFilter(f) {
    falseFriendFilter = f;
    renderReferenceHub();
  };

  window.preloadHoverAudio = function preloadHoverAudio(text, langCode) {
    const clean = String(text || "").replace(/\s*\([^)]*\)/g, "").trim();
    if (clean) AUDIO.preloadOne(clean, langCode);
  };

  function renderMatrixPanel(host) {
    const ar = isAr();
    const langCodes = { de: "de-DE", zh: "zh-CN", ru: "ru-RU", fr: "fr-FR", it: "it-IT" };
    const cats = [
      ["all", ar ? `الكل (${REF.POLYGLOT_MATRIX.length})` : `All (${REF.POLYGLOT_MATRIX.length})`],
      ["greetings", ar ? "التحيات" : "Greetings"],
      ["travel", ar ? "السفر والمدينة" : "Travel & City"],
      ["food", ar ? "الطعام والتسوق" : "Food & Shopping"],
      ["time", ar ? "الوقت والطقس" : "Time & Weather"],
      ["people", ar ? "العائلة والمشاعر" : "People & Feelings"],
      ["actions", ar ? "الأفعال والروابط" : "Core Actions"]
    ];
    const q = matrixSearch.trim().toLowerCase();
    const rows = REF.POLYGLOT_MATRIX.filter((r) => {
      if (matrixCategory !== "all" && r.cat !== matrixCategory) return false;
      if (q && !`${r.concept} ${r.de} ${r.zh} ${r.ru} ${r.fr} ${r.it}`.toLowerCase().includes(q)) return false;
      return true;
    });

    const ffList = REF.FALSE_FRIENDS.filter((ff) => falseFriendFilter === "all" || ff.pair === falseFriendFilter);

    host.innerHTML = `
      <div class="practice-card">
        <div class="section-head">
          <div class="section-title">${ar ? `مصفوفة المقارنة الخماسية (${rows.length} صف — تشغيل فوري 0.0ms عند النقر)` : `5-Language Side-by-Side Matrix (${rows.length} rows • Preloaded 0ms Instant Audio)`}</div>
        </div>
        <div class="bank-filters" style="margin-bottom:10px;">
          <input type="search" class="search-input" placeholder="${ar ? "ابحث في المصفوفة بأي لغة..." : "Filter matrix in any language..."}" value="${esc(matrixSearch)}" oninput="setMatrixSearch(this.value)" />
        </div>
        <div class="week-bar">
          ${cats.map(([cid, lbl]) => `<button type="button" class="week-pill ${cid === matrixCategory ? "active" : ""}" onclick="setMatrixCategory('${cid}')">${esc(lbl)}</button>`).join("")}
        </div>
        <div class="table-scroll">
          <table class="ref-table matrix-table">
            <thead>
              <tr>
                <th>${ar ? "المفهوم" : "Concept"}</th>
                <th>🇩🇪 ${esc(langLabel("de"))}</th>
                <th>🇨🇳 ${esc(langLabel("zh"))}</th>
                <th>🇷🇺 ${esc(langLabel("ru"))}</th>
                <th>🇫🇷 ${esc(langLabel("fr"))}</th>
                <th>🇮🇹 ${esc(langLabel("it"))}</th>
              </tr>
            </thead>
            <tbody>
              ${rows.map((row) => `
                <tr>
                  <td><strong>${esc(row.concept)}</strong></td>
                  ${["de", "zh", "ru", "fr", "it"].map((lid) => `
                    <td class="matrix-cell ltr-text" onmouseenter="preloadHoverAudio('${esc(row[lid]).replace(/'/g, "\\'")}', '${langCodes[lid]}')" onclick="speakPhraseRaw('${esc(row[lid]).replace(/'/g, "\\'")}', '${langCodes[lid]}', 1.0)" title="0ms Instant Audio">
                      ${esc(row[lid])}
                    </td>
                  `).join("")}
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="practice-card">
        <div class="section-head">
          <div class="section-title">${ar ? `✓ المتشابهات الحقيقية عبر اللغات (${REF.TRUE_COGNATES.length} كلمة مشتركة — اضغط لأي لغة للاستماع)` : `✓ True Cognates & Shared Words Across All 5 Languages (${REF.TRUE_COGNATES.length})`}</div>
        </div>
        <div class="table-scroll">
          <table class="ref-table matrix-table">
            <thead>
              <tr>
                <th>${ar ? "المعنى" : "Meaning"}</th>
                <th>🇩🇪 German</th>
                <th>🇨🇳 Mandarin</th>
                <th>🇷🇺 Russian</th>
                <th>🇫🇷 French</th>
                <th>🇮🇹 Italian</th>
              </tr>
            </thead>
            <tbody>
              ${REF.TRUE_COGNATES.map((row) => `
                <tr>
                  <td><strong>${esc(row.meaning)}</strong></td>
                  ${["de", "zh", "ru", "fr", "it"].map((lid) => {
                    const speakClean = String(row[lid]).replace(/\s*\([^)]*\)/g, "").trim();
                    return `<td class="matrix-cell ltr-text" onmouseenter="preloadHoverAudio('${esc(speakClean).replace(/'/g, "\\'")}', '${langCodes[lid]}')" onclick="speakPhraseRaw('${esc(speakClean).replace(/'/g, "\\'")}', '${langCodes[lid]}', 1.0)">${esc(row[lid])}</td>`;
                  }).join("")}
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="section-head">
        <div class="section-title">${ar ? `⚠️ جميع المتشابهات المخادعة (False Friends — ${ffList.length} زوجًا)` : `⚠️ All Cross-Language False Friends (${ffList.length} pairs)`}</div>
        <div class="week-bar" style="margin:0;">
          ${[["all", ar ? "الكل (18)" : "All (18)"], ["FR ↔ IT", "FR ↔ IT"], ["DE ↔ EN", "DE ↔ EN"], ["RU ↔ EN", "RU ↔ EN"], ["RU ↔ Latin", "RU ↔ Latin"]].map(([f, lbl]) =>
            `<button type="button" class="week-pill ${f === falseFriendFilter ? "active" : ""}" onclick="setFalseFriendFilter('${f}')">${esc(lbl)}</button>`
          ).join("")}
        </div>
      </div>
      <div class="grid">
        ${ffList.map((ff) => `
          <div class="card romance-guard">
            <div>
              <span class="slot-tag">${esc(ff.pair)}</span>
              <div style="font-weight:700; margin-top:4px;" class="ltr-text">${esc(ff.wordA)}</div>
              <div style="font-weight:700; color:var(--crimson); margin-top:2px;" class="ltr-text">${esc(ff.wordB)}</div>
              <p class="role" style="margin-top:8px;">${esc(ff.tip)}</p>
            </div>
          </div>
        `).join("")}
      </div>
    `;

    // Pre-decode top visible Matrix rows into Web Audio RAM buffers in background for 0.0ms click response!
    const preloadItems = [];
    rows.slice(0, 5).forEach((r) => {
      ["de", "zh", "ru", "fr", "it"].forEach((lid) => preloadItems.push({ text: r[lid], lang: langCodes[lid] }));
    });
    AUDIO.preloadBatch(preloadItems);
  }

  // ==================== 4. INTERACTIVE CLICK-TO-TRANSLATE READER ====================
  window.selectReaderText = function selectReaderText(id) {
    customReaderMode = false;
    activeReaderId = id;
    readerLookupWord = null;
    readerLookupData = null;
    renderReferenceHub();
  };

  window.toggleCustomReader = function toggleCustomReader() {
    customReaderMode = !customReaderMode;
    readerLookupWord = null;
    readerLookupData = null;
    renderReferenceHub();
  };

  window.applyCustomReaderText = function applyCustomReaderText() {
    const sel = document.getElementById("customReaderLangSel");
    const ta = document.getElementById("customReaderInput");
    if (sel) customReaderLang = sel.value;
    if (ta) customReaderText = ta.value.trim();
    readerLookupWord = null;
    readerLookupData = null;
    renderReferenceHub();
  };

  function tokenizeReaderText(text, langId) {
    // Keep punctuation attached cleanly while making every word clickable
    const parts = text.split(/(\s+)/);
    const knownSet = new Set();
    if (bridge) {
      const st = bridge.getState();
      bridge.getAllVocab().forEach((v) => {
        if (v.langId === langId && st.srs[v.key]) {
          knownSet.add(v.target.toLowerCase());
        }
      });
    }
    return parts.map((chunk) => {
      if (!chunk || /^\s+$/.test(chunk)) return chunk;
      const cleanWord = chunk.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
      if (!cleanWord) return esc(chunk);
      const saved = knownSet.has(cleanWord.toLowerCase());
      const active = readerLookupWord && readerLookupWord.toLowerCase() === cleanWord.toLowerCase();
      return `<span class="reader-word ${saved ? "in-srs" : ""} ${active ? "selected" : ""}" onclick="inspectReaderWord('${langId}', '${esc(cleanWord).replace(/'/g, "\\'")}')">${esc(chunk)}</span>`;
    }).join("");
  }

  window.inspectReaderWord = async function inspectReaderWord(langId, word) {
    const lang = langObj(langId);
    readerLookupWord = word;
    readerLookupLoading = true;
    readerLookupData = null;
    renderReferenceHub();

    AUDIO.speak(word, lang.langCode, 0.92, { langLabel: langLabel(langId) });
    try {
      const res = await fetch(`/api/lookup?lang=${encodeURIComponent(langId)}&word=${encodeURIComponent(word)}`);
      if (res.ok) readerLookupData = await res.json();
    } catch (e) {}
    readerLookupLoading = false;
    renderReferenceHub();
  };

  window.saveReaderWordToSrs = function saveReaderWordToSrs(langId) {
    if (!readerLookupWord || !bridge) return;
    let meaning = "Saved from Interactive Reader";
    if (readerLookupData && readerLookupData.definitions && readerLookupData.definitions[0] && readerLookupData.definitions[0].meanings[0]) {
      meaning = readerLookupData.definitions[0].meanings[0].slice(0, 120);
    } else {
      const hits = findLocalDictionaryHits(langId, readerLookupWord);
      if (hits[0]) meaning = hits[0].meaning;
    }
    bridge.addPhraseToBankAndSrs(langId, readerLookupWord, readerLookupWord, meaning, "");
    renderReferenceHub();
  };

  function renderReaderPanel(host) {
    const ar = isAr();
    const story = REF.READER_TEXTS.find((r) => r.id === activeReaderId) || REF.READER_TEXTS[0];
    const activeLangId = customReaderMode ? customReaderLang : story.langId;
    const activeLang = langObj(activeLangId);
    const activeText = customReaderMode ? customReaderText : story.text;
    const localHits = readerLookupWord ? findLocalDictionaryHits(activeLangId, readerLookupWord) : [];

    host.innerHTML = `
      <div class="week-bar">
        ${REF.READER_TEXTS.map((r) => `<button type="button" class="week-pill ${!customReaderMode && r.id === story.id ? "active" : ""}" onclick="selectReaderText('${r.id}')">${esc(langLabel(r.langId))}: ${esc(r.title)}</button>`).join("")}
        <button type="button" class="week-pill ${customReaderMode ? "active" : ""}" onclick="toggleCustomReader()">+ ${ar ? "الصق نصًا من عندك" : "Paste Your Own Text"}</button>
      </div>

      ${customReaderMode ? `
        <div class="practice-card">
          <div class="form-grid">
            <label class="field-label">${ar ? "لغة النص" : "Text Language"}
              <select id="customReaderLangSel" class="filter-select">
                ${LANGUAGES.map((l) => `<option value="${l.id}" ${l.id === customReaderLang ? "selected" : ""}>${esc(langLabel(l.id))}</option>`).join("")}
              </select>
            </label>
          </div>
          <textarea id="customReaderInput" class="input-field ltr-text" rows="4" style="width:100%; resize:vertical;" placeholder="${ar ? "الصق أي فقرة بالألمانية أو الفرنسية أو الإيطالية أو الروسية أو الصينية هنا..." : "Paste any article, paragraph, or dialogue here..."}">${esc(customReaderText)}</textarea>
          <div style="margin-top:8px;">
            <button type="button" class="navy" onclick="applyCustomReaderText()">${ar ? "فتح في القارئ التفاعلي" : "Load Into Interactive Reader"}</button>
          </div>
        </div>
      ` : ""}

      <div class="reader-layout">
        <div class="practice-card" style="margin-bottom:0;">
          <div class="section-head">
            <div>
              <span class="slot-tag">${customReaderMode ? "CUSTOM READER" : esc(story.level)} • ${esc(langLabel(activeLangId))}</span>
              <h3 class="ltr-text">${customReaderMode ? (ar ? "النص المخصّص" : "Your Custom Text") : esc(story.title)}</h3>
            </div>
            ${activeText ? `<button type="button" class="mini navy" onclick="speakPhraseRaw('${esc(activeText.slice(0, 480)).replace(/'/g, "\\'")}', '${activeLang.langCode}', 0.9)">▶ ${ar ? "استمع للنص" : "Listen Full Text"}</button>` : ""}
          </div>
          <p class="subtitle" style="margin-bottom:12px;">${ar ? "اضغط على أي كلمة في النص لسماع نطقها البشري ورؤية معناها وإضافتها للـ SRS فورًا:" : "Click ANY word to hear its pronunciation, see live definitions, and save to SRS:"}</p>
          <div class="reader-body ltr-text">
            ${activeText ? tokenizeReaderText(activeText, activeLangId) : `<div class="empty-state">${ar ? "الصق نصًا بالأعلى واضغط فتح في القارئ." : "Paste a text above and click Load."}</div>`}
          </div>
        </div>

        <div class="practice-card" style="margin-bottom:0;">
          <div class="section-head"><div class="section-title">${ar ? "بطاقة الكلمة الفورية" : "Instant Word Inspector"}</div></div>
          ${!readerLookupWord ? `<div class="empty-state">${ar ? "اضغط على أي كلمة في النص لتظهر ترجمتها هنا فورًا." : "Click any word in the text on the left to inspect it instantly."}</div>` : `
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
              <strong class="ltr-text" style="font-size:1.3rem;">${esc(readerLookupWord)}</strong>
              <div style="display:flex; gap:5px;">
                <button type="button" class="mini navy" onclick="speakPhraseRaw('${esc(readerLookupWord).replace(/'/g, "\\'")}', '${activeLang.langCode}', 0.95)">▶</button>
                <button type="button" class="mini" onclick="openYouglishModal('${activeLangId}', '${esc(readerLookupWord).replace(/'/g, "\\'")}')">YouGlish</button>
                <button type="button" class="mini active-mode" onclick="saveReaderWordToSrs('${activeLangId}')">+ SRS</button>
              </div>
            </div>
            ${readerLookupLoading ? `<p class="subtitle">Looking up...</p>` : `
              ${localHits.length ? `<div class="note-box">${localHits.slice(0, 2).map((h) => `<div><strong class="ltr-text">${esc(h.target)}</strong> (${esc(h.translit)}): ${esc(h.meaning)}</div>`).join("")}</div>` : ""}
              ${readerLookupData && readerLookupData.definitions && readerLookupData.definitions.length ? `
                <div style="display:grid; gap:8px; margin-bottom:10px;">
                  ${readerLookupData.definitions.slice(0, 2).map((d) => `
                    <div style="background:var(--paper); border:1px solid var(--gold-border); border-radius:8px; padding:8px 10px;">
                      <span class="mini-pill">${esc(d.pos)}</span>
                      <div style="font-size:0.84rem; margin-top:4px;">${esc(d.meanings.slice(0, 2).join(" • "))}</div>
                    </div>
                  `).join("")}
                </div>
              ` : ""}
              ${readerLookupData && readerLookupData.examples && readerLookupData.examples.length ? `
                <div class="section-title" style="margin-bottom:5px;">Example</div>
                <div style="background:var(--paper); border:1px solid var(--gold-border); border-radius:8px; padding:8px 10px; font-size:0.83rem;">
                  <div class="ltr-text" style="font-weight:700;">${esc(readerLookupData.examples[0].target)}</div>
                  <div class="meaning">${esc(readerLookupData.examples[0].english)}</div>
                </div>
              ` : ""}
            `}
          `}
        </div>
      </div>
    `;
  }

  // ==================== 5. WRITING CANVAS & PERSONAL POLYGLOT NOTEBOOK ====================
  window.selectCanvasLang = function selectCanvasLang(lid) {
    canvasLang = lid;
    canvasCharIdx = 0;
    canvasStrokes = [];
    renderReferenceHub();
  };

  window.selectCanvasChar = function selectCanvasChar(idx) {
    canvasCharIdx = idx;
    canvasStrokes = [];
    renderReferenceHub();
  };

  window.toggleCanvasGhost = function toggleCanvasGhost() {
    showGhostGuide = !showGhostGuide;
    redrawCanvas();
  };

  window.undoCanvasStroke = function undoCanvasStroke() {
    canvasStrokes.pop();
    redrawCanvas();
  };

  window.clearCanvas = function clearCanvas() {
    canvasStrokes = [];
    redrawCanvas();
  };

  window.selectNotebookLang = function selectNotebookLang(lid) {
    notebookLang = lid;
    renderReferenceHub();
  };

  window.saveNotebookText = function saveNotebookText() {
    if (!bridge) return;
    const ta = document.getElementById("polyglotNotebookArea");
    if (!ta) return;
    const st = bridge.getState();
    if (!st.notebooks) st.notebooks = {};
    st.notebooks[notebookLang] = ta.value;
    bridge.saveState();
    const status = document.getElementById("notebookSavedStatus");
    if (status) status.textContent = isAr() ? "✓ تم الحفظ تلقائيًا" : "✓ Saved automatically";
  };

  function renderCanvasAndNotebookPanel(host) {
    const ar = isAr();
    const chars = REF.CANVAS_CHARS[canvasLang] || REF.CANVAS_CHARS.zh;
    if (canvasCharIdx >= chars.length) canvasCharIdx = 0;
    const activeChar = chars[canvasCharIdx];
    const langCode = canvasLang === "ru" ? "ru-RU" : "zh-CN";
    const st = bridge ? bridge.getState() : { notebooks: {} };
    const noteText = (st.notebooks && st.notebooks[notebookLang]) || "";

    host.innerHTML = `
      <div class="grid-2">
        <div class="practice-card" style="margin-bottom:0;">
          <div class="section-head">
            <div class="section-title">${ar ? "✍️ لوحة رسم وكتابة الحروف (Hanzi & Cyrillic)" : "✍️ Interactive Writing Canvas (Hanzi & Cyrillic)"}</div>
            <div style="display:flex; gap:6px;">
              <button type="button" class="mini ${canvasLang === "zh" ? "navy" : ""}" onclick="selectCanvasLang('zh')">中文 Hanzi</button>
              <button type="button" class="mini ${canvasLang === "ru" ? "navy" : ""}" onclick="selectCanvasLang('ru')">РУ Cyrillic</button>
            </div>
          </div>

          <div class="week-bar" style="margin-bottom:10px;">
            ${chars.map((c, i) => `<button type="button" class="mini ltr-text ${i === canvasCharIdx ? "navy" : ""}" onclick="selectCanvasChar(${i})">${esc(c.char)}</button>`).join("")}
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px; flex-wrap:wrap;">
            <div>
              <strong class="ltr-text" style="font-size:1.15rem;">${esc(activeChar.char)} (${esc(activeChar.pinyin)})</strong>
              <div class="subtitle">${esc(activeChar.meaning)} • ${activeChar.strokes} ${ar ? "خطوط" : "strokes"}</div>
            </div>
            <button type="button" class="mini navy" onclick="speakPhraseRaw('${esc(activeChar.char)}', '${langCode}', 0.8)">▶ ${ar ? "نطق" : "Listen"}</button>
          </div>

          <div class="canvas-stage">
            <canvas id="writingCanvas" width="320" height="320"></canvas>
          </div>
          <div style="display:flex; gap:7px; flex-wrap:wrap; justify-content:center; margin-top:10px;">
            <button type="button" class="mini" onclick="toggleCanvasGhost()">${ar ? "إظهار/إخفاء الدليل" : "Toggle Guide"}</button>
            <button type="button" class="mini" onclick="undoCanvasStroke()">↶ ${ar ? "تراجع" : "Undo"}</button>
            <button type="button" class="mini danger-soft" onclick="clearCanvas()">✕ ${ar ? "مسح" : "Clear"}</button>
          </div>
        </div>

        <div class="practice-card" style="margin-bottom:0; display:flex; flex-direction:column;">
          <div class="section-head">
            <div class="section-title">${ar ? "📓 دفتر ملاحظاتك الشخصي (مقسّم حسب اللغة)" : "📓 Personal Polyglot Notebook"}</div>
            <span id="notebookSavedStatus" class="status-txt done" style="font-size:0.75rem;">✓ Synced with Backup</span>
          </div>
          ${renderLangPills(notebookLang, "selectNotebookLang")}
          ${renderVirtualKeyboard(notebookLang, "polyglotNotebookArea")}
          <textarea id="polyglotNotebookArea" class="input-field" rows="12" style="width:100%; flex:1; margin-top:8px; resize:vertical; line-height:1.6;" placeholder="${ar ? "اكتب ملخصاتك، ملاحظاتك، الكلمات الجديدة، أو القواعد التي تهمك في هذه اللغة... يُحفظ تلقائيًا!" : "Write your grammar notes, tricky phrases, mnemonic tricks, or study journal for this language... auto-saved!"}" oninput="saveNotebookText()">${esc(noteText)}</textarea>
        </div>
      </div>
    `;

    initCanvasDrawing();
    redrawCanvas();
  }

  function initCanvasDrawing() {
    const canvas = document.getElementById("writingCanvas");
    if (!canvas) return;

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      return { x: (e.clientX - rect.left) * scaleX, y: (e.clientY - rect.top) * scaleY };
    }

    canvas.onpointerdown = (e) => {
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      currentStroke = [getPos(e)];
      canvasStrokes.push(currentStroke);
      redrawCanvas();
    };
    canvas.onpointermove = (e) => {
      if (!currentStroke) return;
      e.preventDefault();
      currentStroke.push(getPos(e));
      redrawCanvas();
    };
    canvas.onpointerup = () => { currentStroke = null; };
    canvas.onpointercancel = () => { currentStroke = null; };
  }

  function redrawCanvas() {
    const canvas = document.getElementById("writingCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Calligraphy guide box (Tian Zi Ge)
    ctx.strokeStyle = "rgba(184, 137, 45, 0.35)";
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(w / 2, 0); ctx.lineTo(w / 2, h);
    ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2);
    ctx.moveTo(0, 0); ctx.lineTo(w, h);
    ctx.moveTo(w, 0); ctx.lineTo(0, h);
    ctx.stroke();
    ctx.setLineDash([]);

    // Ghost watermark
    if (showGhostGuide) {
      const chars = REF.CANVAS_CHARS[canvasLang] || REF.CANVAS_CHARS.zh;
      const ch = chars[canvasCharIdx] ? chars[canvasCharIdx].char : "";
      ctx.fillStyle = "rgba(139, 38, 53, 0.14)";
      ctx.font = "210px Georgia, 'PingFang SC', 'Noto Sans SC', serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(ch, w / 2, h / 2 + 12);
    }

    // User ink strokes
    ctx.strokeStyle = document.documentElement.getAttribute("data-theme") === "dark" ? "#eef2f7" : "#14213d";
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (const stroke of canvasStrokes) {
      if (!stroke.length) continue;
      ctx.beginPath();
      ctx.moveTo(stroke[0].x, stroke[0].y);
      for (let i = 1; i < stroke.length; i++) ctx.lineTo(stroke[i].x, stroke[i].y);
      ctx.stroke();
    }
  }

  // ==================== 6. FLOATING ASK TUTOR DRAWER ====================
  window.toggleTutorDrawer = function toggleTutorDrawer() {
    tutorOpen = !tutorOpen;
    const drawer = document.getElementById("tutorDrawer");
    if (drawer) drawer.classList.toggle("open", tutorOpen);
    if (tutorOpen) renderTutorMessages();
  };

  function renderTutorMessages() {
    const box = document.getElementById("tutorChatBody");
    if (!box) return;
    const ar = isAr();
    if (!tutorMessages.length) {
      box.innerHTML = `<div class="empty-state" style="padding:18px; font-size:0.84rem;">${ar
        ? "اسألني أي سؤال لغوي! أبحث أولًا في موسوعة القواعد والمصرّف والمنصة (بدون إنترنت)، وإذا أضفت مفتاح Gemini أجيبك بحرية كاملة."
        : "Ask any language question! I search the built-in Grammar Encyclopedia, Verb Conjugator, False Friends & Dictionary first — and use Gemini API if configured."}</div>`;
      return;
    }
    box.innerHTML = tutorMessages.map((m) => `
      <div class="chat-bubble ${m.role}" style="font-size:0.84rem; white-space:pre-wrap;">${esc(m.text)}</div>
    `).join("");
    box.scrollTop = box.scrollHeight;
  }

  function answerLocally(query) {
    const q = query.toLowerCase();
    const hits = [];

    // 1) Check built-in vocab across all 5 languages
    if (bridge) {
      const vocabHits = bridge.getAllVocab().filter((v) =>
        v.target.toLowerCase().includes(q) || v.meaning.toLowerCase().includes(q)
      ).slice(0, 3);
      vocabHits.forEach((v) => hits.push(`• [${v.langId.toUpperCase()}] ${v.target} (${v.translit}) = ${v.meaning}`));
    }

    // 2) Check grammar guides & conjugations
    for (const [lid, g] of Object.entries(REF.GRAMMAR_GUIDES)) {
      for (const r of g.rules) {
        if (r.title.toLowerCase().includes(q) || r.desc.toLowerCase().includes(q) || r.right.toLowerCase().includes(q)) {
          hits.push(`• [${lid.toUpperCase()} Grammar] ${r.title}: ${r.desc}\n  ✓ ${r.right}  |  ✗ ${r.wrong}`);
        }
      }
    }
    for (const [lid, c] of Object.entries(REF.CONJUGATIONS)) {
      for (const v of c.verbs) {
        if (v.verb.toLowerCase().includes(q) || v.meaning.toLowerCase().includes(q)) {
          hits.push(`• [${lid.toUpperCase()} Verb] ${v.verb} (${v.meaning}): ${v.present.join(" / ")} | Past: ${v.past}`);
        }
      }
    }
    // 3) Check false friends
    for (const ff of REF.FALSE_FRIENDS) {
      if (ff.wordA.toLowerCase().includes(q) || ff.wordB.toLowerCase().includes(q) || ff.tip.toLowerCase().includes(q)) {
        hits.push(`• [False Friend ${ff.pair}] ${ff.wordA} vs ${ff.wordB} — ${ff.tip}`);
      }
    }
    return hits.slice(0, 5);
  }

  window.sendTutorQuestion = async function sendTutorQuestion() {
    const inp = document.getElementById("tutorInput");
    const q = inp ? inp.value.trim() : "";
    if (!q || tutorBusy) return;
    inp.value = "";
    tutorMessages.push({ role: "user", text: q });
    tutorBusy = true;
    renderTutorMessages();

    const st = bridge ? bridge.getState() : null;
    try {
      const oRes = await fetch("http://localhost:11434/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "llama3.2",
          system: "أنت معلم مَدار الفوري المتخصص في تعليم اللغات (الألمانية A1-A2 والإنجليزية C1). أجب بلغة السؤال نفسها بوضوح واختصار. إذا سُئلت بالعربية فاشرح القاعدة أو المعنى بالعربية الفصحى المبسطة مع كتابة الأمثلة باللغة الأجنبية في سطر مستقل وتوضيح النطق.",
          prompt: q,
          stream: false
        })
      });
      if (oRes.ok) {
        const oData = await oRes.json();
        if (oData && oData.response && oData.response.trim()) {
          tutorMessages.push({ role: "bot", text: oData.response.trim() });
          tutorBusy = false;
          renderTutorMessages();
          return;
        }
      }
    } catch (e) {}

    const geminiKey = st && st.profile && st.profile.geminiApiKey;

    if (geminiKey) {
      try {
        const prompt = `You are Quinque Linguae's built-in polyglot tutor for German, Mandarin Chinese, Russian, French, and Italian. Reply concisely and clearly in the same language the user asked in (Arabic or English), with examples and pronunciation. User question: ${q}`;
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(geminiKey)}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        });
        const json = await res.json();
        const reply = json && json.candidates && json.candidates[0] && json.candidates[0].content && json.candidates[0].content.parts[0].text;
        if (reply) {
          tutorMessages.push({ role: "bot", text: reply.trim() });
          tutorBusy = false;
          renderTutorMessages();
          return;
        }
      } catch (e) {}
    }

    // Offline / Built-in Knowledge Engine + Live Dictionary Fallback
    const localHits = answerLocally(q);
    if (localHits.length) {
      tutorMessages.push({ role: "bot", text: localHits.join("\n\n") });
    } else {
      // Try live /api/lookup for single words across the active reference language
      try {
        const res = await fetch(`/api/lookup?lang=${encodeURIComponent(refLangId)}&word=${encodeURIComponent(q)}`);
        const data = res.ok ? await res.json() : null;
        if (data && data.definitions && data.definitions.length) {
          const summary = data.definitions.slice(0, 2).map((d) => `[${d.pos}] ${d.meanings.slice(0, 2).join("; ")}`).join("\n");
          tutorMessages.push({ role: "bot", text: `${q}:\n${summary}` });
        } else {
          tutorMessages.push({
            role: "bot",
            text: isAr()
              ? `لم أجد تطابقًا مباشرًا في القواعد المحلية لـ "${q}". جرّب البحث بالكلمة في تبويب "القاموس الفوري"، أو أضف مفتاح Gemini المجاني في الإحصائيات والاستوديو للأسئلة الحرة.`
              : `No direct local grammar match for "${q}". Try the Instant Dictionary tab, or add a free Gemini API key in Analytics & Studio for open-ended tutoring.`
          });
        }
      } catch (e) {
        tutorMessages.push({ role: "bot", text: "Try searching in the Instant Dictionary or Grammar Reference tab." });
      }
    }

    tutorBusy = false;
    renderTutorMessages();
  };

  window.QuinqueSuite = {
    init(b) { bridge = b; },
    renderReferenceHub,
    renderVirtualKeyboard
  };
})();
