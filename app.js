(function () {
  "use strict";

  const DATA = window.APP_DATA;
  if (!DATA) return;

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));
  const escapeHtml = (value = "") => String(value).replace(/[&<>'"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#039;", '"': "&quot;" }[char]));
  const unique = values => [...new Set(values.filter(Boolean))];

  const stepDefinitions = [
    { title: "Projekt", kicker: "Ausgangslage", description: "Damit wir Shop-, Website- und Builder-Probleme passend gewichten.", fields: ["projectType", "criticality"] },
    { title: "Bereich", kicker: "Problem eingrenzen", description: "In welchem Teil der Website tritt der Fehler hauptsächlich auf?", fields: ["area"] },
    { title: "Fehlerbild", kicker: "Symptom erfassen", description: "Wählen Sie die Beobachtung, die am ehesten zu Ihrem Problem passt.", fields: ["symptom", "description"] },
    { title: "Änderungen", kicker: "Zeitlichen Zusammenhang prüfen", description: "Kurz vorher ausgeführte Änderungen sind oft der stärkste Hinweis.", fields: ["changes", "onset"] },
    { title: "Zugriff", kicker: "Sicher handeln", description: "Backup, Zugänge und Erfahrung bestimmen, welche Schritte sinnvoll sind.", fields: ["access", "backup", "experience"] },
    { title: "WooCommerce", kicker: "Shop-Details", description: "Bei Shop-Problemen helfen Angaben zu Checkout, Zahlung, Versand und Produkten.", fields: [] },
    { title: "E-Mail", kicker: "Versandweg prüfen", description: "Formular- und Bestellmail-Probleme benötigen einige gezielte Angaben.", fields: [] },
    { title: "Performance", kicker: "Ladezeit eingrenzen", description: "Langsame Bereiche und aktive Optimierungen liefern wichtige Hinweise.", fields: [] },
    { title: "Sicherheit", kicker: "Risiko ausschließen", description: "Konkrete Hinweise auf Manipulationen sollten immer priorisiert werden.", fields: ["security"] },
    { title: "Übersicht", kicker: "Angaben kontrollieren", description: "Prüfen Sie die wichtigsten Antworten vor der Auswertung.", fields: [] }
  ];

  const emptyAnswers = () => ({
    projectType: "", criticality: "", area: "", symptom: "", description: "", changes: [], onset: "",
    access: [], backup: "", experience: "", shopAreas: [], paymentProvider: "", productScope: "",
    emailTypes: [], emailBehavior: "", smtp: "", slowAreas: [], slowSince: "", optimizations: [], security: []
  });

  let state = { currentStep: 0, answers: emptyAnswers(), result: null, updatedAt: null };
  let savedSnapshot = null;
  let toastTimer;

  const elements = {
    form: $("#wizard-form"), content: $("#wizard-content"), stepList: $("#step-list"), progress: $("#progress-bar"),
    kicker: $("#step-kicker"), back: $("#back-button"), next: $("#next-button"), restart: $("#restart-button"),
    error: $("#form-error"), saveState: $("#save-state"), sessionBanner: $("#session-banner"),
    results: $("#ergebnis"), resultsContent: $("#results-content"), toast: $("#toast")
  };

  function init() {
    renderStepList();
    renderFaq();
    bindStaticEvents();
    detectSavedSession();
    renderStep();
    if (!savedSnapshot) updateSaveIndicator("local");
    $("#current-year").textContent = new Date().getFullYear();
  }

  function updateSaveIndicator(status) {
    const labels = {
      local: "Nur lokal verarbeitet",
      available: "Gespeicherte Sitzung vorhanden",
      saved: "Lokal gespeichert",
      unavailable: "Speichern nicht verfügbar"
    };
    elements.saveState.innerHTML = `<span aria-hidden="true">●</span> ${labels[status] || labels.local}`;
  }

  function bindStaticEvents() {
    elements.form.addEventListener("submit", handleNext);
    elements.back.addEventListener("click", goBack);
    elements.restart.addEventListener("click", () => restart(true));
    elements.content.addEventListener("change", handleFieldChange);
    elements.content.addEventListener("input", handleFieldInput);
    $("#resume-session").addEventListener("click", resumeSession);
    $("#discard-session").addEventListener("click", discardSession);
    $("#clear-storage-footer").addEventListener("click", clearStorageFromFooter);
    elements.resultsContent.addEventListener("click", handleResultAction);
  }

  function detectSavedSession() {
    try {
      const raw = localStorage.getItem(DATA.config.storageKey);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.answers) return;
      savedSnapshot = parsed;
      elements.sessionBanner.hidden = false;
      updateSaveIndicator("available");
    } catch (_) {
      removeStoredSession();
    }
  }

  function removeStoredSession() {
    try {
      localStorage.removeItem(DATA.config.storageKey);
    } catch (_) {
      /* Manche Privat- oder Datei-Modi blockieren localStorage vollständig. */
    }
  }

  function resumeSession() {
    if (!savedSnapshot) return;
    const hadResult = Boolean(savedSnapshot.result);
    state = {
      currentStep: Math.min(Number(savedSnapshot.currentStep) || 0, stepDefinitions.length - 1),
      answers: sanitizeAnswers(savedSnapshot.answers),
      result: null,
      updatedAt: savedSnapshot.updatedAt || null
    };
    elements.sessionBanner.hidden = true;
    renderStep();
    if (hadResult) {
      state.result = diagnose();
      renderResults(state.result, false);
      saveState();
    }
    showToast("Gespeicherte Sitzung fortgesetzt.");
  }

  function sanitizeAnswers(rawAnswers = {}) {
    const clean = emptyAnswers();
    Object.entries(DATA.questions).forEach(([key, question]) => {
      const allowed = new Set(question.options.map(option => option[0]));
      if (question.type === "multi") {
        const values = Array.isArray(rawAnswers[key]) ? rawAnswers[key] : [];
        clean[key] = unique(values.filter(value => allowed.has(value)));
      } else if (allowed.has(rawAnswers[key])) {
        clean[key] = rawAnswers[key];
      }
    });
    clean.description = typeof rawAnswers.description === "string" ? rawAnswers.description.slice(0, 600) : "";
    return clean;
  }

  function discardSession() {
    removeStoredSession();
    savedSnapshot = null;
    elements.sessionBanner.hidden = true;
    updateSaveIndicator("local");
    showToast("Gespeicherte Sitzung wurde gelöscht.");
  }

  function saveState() {
    state.updatedAt = new Date().toISOString();
    try {
      localStorage.setItem(DATA.config.storageKey, JSON.stringify({ ...state, appVersion: DATA.config.version }));
      updateSaveIndicator("saved");
    } catch (_) {
      updateSaveIndicator("unavailable");
    }
  }

  function clearStorageFromFooter() {
    removeStoredSession();
    savedSnapshot = null;
    updateSaveIndicator("local");
    showToast("Alle lokal gespeicherten Eingaben wurden gelöscht.");
  }

  function restart(ask = false) {
    if (ask && hasAnyAnswer() && !window.confirm("Möchten Sie alle Antworten und das Ergebnis wirklich löschen?")) return;
    state = { currentStep: 0, answers: emptyAnswers(), result: null, updatedAt: null };
    savedSnapshot = null;
    removeStoredSession();
    elements.results.hidden = true;
    elements.sessionBanner.hidden = true;
    updateSaveIndicator("local");
    renderStep();
    $("#assistent").scrollIntoView({ behavior: "smooth", block: "start" });
    showToast("Der Check wurde neu gestartet.");
  }

  function hasAnyAnswer() {
    return Object.values(state.answers).some(value => Array.isArray(value) ? value.length : Boolean(value));
  }

  function renderStepList() {
    elements.stepList.innerHTML = stepDefinitions.map((item, index) => `
      <li data-step="${index}"><span class="step-number">${index + 1}</span><span>${escapeHtml(item.title)}</span></li>
    `).join("");
  }

  function renderStep() {
    const current = stepDefinitions[state.currentStep];
    $$("li", elements.stepList).forEach((item, index) => {
      item.classList.toggle("active", index === state.currentStep);
      item.classList.toggle("complete", index < state.currentStep);
      item.querySelector(".step-number").textContent = index < state.currentStep ? "✓" : index + 1;
      if (index === state.currentStep) item.setAttribute("aria-current", "step"); else item.removeAttribute("aria-current");
    });
    elements.kicker.textContent = `Schritt ${state.currentStep + 1} von ${stepDefinitions.length}`;
    elements.progress.style.width = `${((state.currentStep + 1) / stepDefinitions.length) * 100}%`;
    elements.back.disabled = state.currentStep === 0;
    elements.next.innerHTML = state.currentStep === stepDefinitions.length - 1 ? "Fehler einschätzen →" : "Weiter →";
    elements.error.hidden = true;

    let body = `<div class="question-head"><span class="question-index">${escapeHtml(current.kicker)}</span><h2>${escapeHtml(current.title === "Projekt" ? "Welche Website ist betroffen?" : current.title)}</h2><p>${escapeHtml(current.description)}</p></div>`;
    if (state.currentStep === 5) body += renderConditionalDetails("commerce");
    else if (state.currentStep === 6) body += renderConditionalDetails("email");
    else if (state.currentStep === 7) body += renderConditionalDetails("performance");
    else if (state.currentStep === 9) body += renderSummary();
    else body += current.fields.map(key => key === "description" ? renderDescription() : renderQuestion(key)).join("");
    elements.content.innerHTML = body;
  }

  function renderQuestion(key, hint = "") {
    const question = DATA.questions[key];
    if (!question) return "";
    const values = Array.isArray(state.answers[key]) ? state.answers[key] : [state.answers[key]];
    const inputType = question.type === "multi" ? "checkbox" : "radio";
    const gridClass = question.options.length > 10 ? "option-grid three" : "option-grid";
    return `
      <fieldset class="field-group" data-field="${key}">
        <legend class="field-label">${escapeHtml(question.label)}${question.required ? ' <span aria-hidden="true">*</span>' : ""}</legend>
        ${hint ? `<p class="field-hint">${escapeHtml(hint)}</p>` : ""}
        <div class="${gridClass}">
          ${question.options.map(option => {
            const [value, label, description] = option;
            const checked = values.includes(value) ? " checked" : "";
            return `<label class="option-card ${question.type === "multi" ? "multi" : "single"}">
              <input type="${inputType}" name="${key}${question.type === "multi" ? "[]" : ""}" value="${escapeHtml(value)}"${checked}>
              <span class="option-indicator" aria-hidden="true"></span>
              <span class="option-copy"><strong>${escapeHtml(label)}</strong>${description ? `<small>${escapeHtml(description)}</small>` : ""}</span>
            </label>`;
          }).join("")}
        </div>
      </fieldset>`;
  }

  function renderDescription() {
    const value = state.answers.description || "";
    return `<div class="field-group" data-field="description">
      <label class="field-label" for="description">Kurzbeschreibung des Fehlers <span class="field-hint-inline">(optional)</span></label>
      <p class="field-hint">Keine Passwörter, API-Schlüssel oder personenbezogenen Daten eintragen.</p>
      <textarea class="textarea" id="description" name="description" maxlength="600" placeholder="Beispiel: Nach dem Plugin-Update erscheint im Frontend nur noch eine weiße Seite, das Backend ist aber erreichbar.">${escapeHtml(value)}</textarea>
      <span class="character-count" id="character-count">${value.length} / 600</span>
    </div>`;
  }

  function renderConditionalDetails(type) {
    if (type === "commerce" && isCommerceRelated()) {
      return `<div class="summary-note"><strong>WooCommerce erkannt:</strong> Testen Sie Änderungen an Checkout, Zahlung und Versand möglichst mit einem Testprodukt und außerhalb aktiver Verkaufszeiten.</div>` +
        renderQuestion("shopAreas", "Mehrfachauswahl möglich.") + renderQuestion("paymentProvider") + renderQuestion("productScope");
    }
    if (type === "email" && isEmailRelated()) {
      return `<div class="summary-note"><strong>E-Mail/Formular erkannt:</strong> SMTP- und Empfängerdaten niemals öffentlich teilen.</div>` +
        renderQuestion("emailTypes", "Mehrfachauswahl möglich.") + renderQuestion("emailBehavior") + renderQuestion("smtp");
    }
    if (type === "performance" && isPerformanceRelated()) {
      return `<div class="summary-note"><strong>Performance erkannt:</strong> Frontend, Backend und Checkout sollten getrennt betrachtet werden.</div>` +
        renderQuestion("slowAreas", "Mehrfachauswahl möglich.") + renderQuestion("slowSince") + renderQuestion("optimizations", "Mehrfachauswahl möglich.");
    }
    const label = type === "commerce" ? "WooCommerce" : type === "email" ? "E-Mail und Formular" : "Performance";
    return `<div class="summary-note"><strong>Keine ${label}-Zusatzfragen nötig.</strong> Ihre bisherigen Angaben zeigen aktuell keinen Schwerpunkt in diesem Bereich. Sie können direkt fortfahren.</div>`;
  }

  function isCommerceRelated() {
    const a = state.answers;
    return ["woocommerce", "woocommerce-payment"].includes(a.projectType) ||
      ["woocommerce", "products", "cart", "checkout", "payment", "shipping", "wc-email", "account"].includes(a.area) ||
      ["checkout-broken", "payment-missing", "payment-fails", "shipping-missing", "mail-missing", "products-wrong", "cart-empties"].includes(a.symptom);
  }

  function isEmailRelated() {
    const a = state.answers;
    return ["contact-form", "wc-email"].includes(a.area) || ["form-not-sending", "mail-missing"].includes(a.symptom) || (a.shopAreas || []).includes("emails");
  }

  function isPerformanceRelated() {
    const a = state.answers;
    return a.area === "performance" || ["site-slow", "backend-slow"].includes(a.symptom);
  }

  function conditionalFieldKeys() {
    if (state.currentStep === 5 && isCommerceRelated()) return ["shopAreas", "paymentProvider", "productScope"];
    if (state.currentStep === 6 && isEmailRelated()) return ["emailTypes", "emailBehavior", "smtp"];
    if (state.currentStep === 7 && isPerformanceRelated()) return ["slowAreas", "slowSince", "optimizations"];
    return [];
  }

  function renderSummary() {
    const rows = [
      ["Projektart", labelFor("projectType")], ["Dringlichkeit", labelFor("criticality")], ["Betroffener Bereich", labelFor("area")],
      ["Fehlersymptom", labelFor("symptom")], ["Letzte Änderungen", labelsFor("changes")], ["Erstes Auftreten", labelFor("onset")],
      ["Backup-Status", labelFor("backup")], ["Technische Erfahrung", labelFor("experience")]
    ];
    return `<div class="summary-list">${rows.map(([key, value]) => `<div class="summary-row"><small>${escapeHtml(key)}</small><strong>${escapeHtml(value || "Keine Angabe")}</strong></div>`).join("")}</div>
      <div class="summary-note">Die folgende Einschätzung basiert ausschließlich auf Ihren Antworten. Sie ist keine automatische Prüfung Ihrer Website und keine Garantie für die tatsächliche Ursache.</div>`;
  }

  function handleFieldChange(event) {
    const input = event.target;
    if (!input.matches("input")) return;
    const key = input.name.replace("[]", "");
    const question = DATA.questions[key];
    if (!question) return;
    if (question.type === "multi") {
      const group = $$(`input[name="${key}[]"]`, elements.content);
      const exclusive = ["none", "none-known", "unknown"];
      if (input.checked && exclusive.includes(input.value)) {
        group.forEach(item => { if (item !== input) item.checked = false; });
      } else if (input.checked) {
        group.forEach(item => { if (exclusive.includes(item.value)) item.checked = false; });
      }
      state.answers[key] = group.filter(item => item.checked).map(item => item.value);
    } else {
      state.answers[key] = input.value;
    }
    elements.error.hidden = true;
    saveState();
  }

  function handleFieldInput(event) {
    if (event.target.name !== "description") return;
    const value = event.target.value.slice(0, 600);
    if (event.target.value !== value) event.target.value = value;
    state.answers.description = value;
    const counter = $("#character-count");
    if (counter) counter.textContent = `${value.length} / 600`;
    saveState();
  }

  function handleNext(event) {
    event.preventDefault();
    if (!validateCurrentStep()) return;
    pruneIrrelevantAnswers();
    if (state.currentStep === stepDefinitions.length - 1) {
      const result = diagnose();
      state.result = result;
      saveState();
      renderResults(result, true);
      return;
    }
    state.currentStep += 1;
    saveState();
    renderStep();
    focusWizardHeading();
  }

  function pruneIrrelevantAnswers() {
    if (state.currentStep === 5 && !isCommerceRelated()) {
      state.answers.shopAreas = [];
      state.answers.paymentProvider = "";
      state.answers.productScope = "";
    }
    if (state.currentStep === 6 && !isEmailRelated()) {
      state.answers.emailTypes = [];
      state.answers.emailBehavior = "";
      state.answers.smtp = "";
    }
    if (state.currentStep === 7 && !isPerformanceRelated()) {
      state.answers.slowAreas = [];
      state.answers.slowSince = "";
      state.answers.optimizations = [];
    }
  }

  function goBack() {
    if (state.currentStep <= 0) return;
    state.currentStep -= 1;
    renderStep();
    saveState();
    focusWizardHeading();
  }

  function focusWizardHeading() {
    const heading = $(".question-head h2", elements.content);
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
    $("#wizard-shell").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function validateCurrentStep() {
    let fields = stepDefinitions[state.currentStep].fields.filter(key => key !== "description");
    if ([5, 6, 7].includes(state.currentStep)) fields = conditionalFieldKeys();
    if (state.currentStep === 9) return true;
    const missing = fields.filter(key => {
      const value = state.answers[key];
      return Array.isArray(value) ? value.length === 0 : !value;
    });
    if (!missing.length) return true;
    const firstQuestion = DATA.questions[missing[0]];
    elements.error.textContent = `Bitte beantworten Sie: „${firstQuestion.label}“`;
    elements.error.hidden = false;
    const field = $(`[data-field="${missing[0]}"]`, elements.content);
    if (field) field.scrollIntoView({ behavior: "smooth", block: "center" });
    return false;
  }

  function optionLabel(key, value) {
    const question = DATA.questions[key];
    if (!question) return value || "";
    const found = question.options.find(item => item[0] === value);
    return found ? found[1] : value || "";
  }

  function labelFor(key) { return optionLabel(key, state.answers[key]); }
  function labelsFor(key) {
    const values = Array.isArray(state.answers[key]) ? state.answers[key] : [state.answers[key]];
    return values.filter(Boolean).map(value => optionLabel(key, value)).join(", ");
  }

  function diagnose() {
    const a = state.answers;
    const securitySignals = (a.security || []).filter(value => !["none", "unknown"].includes(value));
    const scored = DATA.profiles.map(profile => {
      let score = 0;
      const reasons = [];
      if (profile.match.symptoms?.includes(a.symptom)) { score += 7; reasons.push(`Symptom „${labelFor("symptom")}“`); }
      if (profile.match.areas?.includes(a.area)) { score += 5; reasons.push(`Bereich „${labelFor("area")}“`); }
      const matchingChanges = (a.changes || []).filter(value => profile.match.changes?.includes(value));
      if (matchingChanges.length) { score += Math.min(6, matchingChanges.length * 3); reasons.push("zeitlicher Zusammenhang mit einer Änderung"); }
      if (profile.match.projects?.includes(a.projectType)) { score += 3; reasons.push(`Projektart „${labelFor("projectType")}“`); }
      if (profile.match.securitySignals && securitySignals.length) { score += 30 + securitySignals.length * 2; reasons.push("konkrete Sicherheitshinweise"); }

      const shopAreas = a.shopAreas || [];
      if (profile.id === "wc-checkout" && shopAreas.some(v => ["cart", "checkout"].includes(v))) score += 5;
      if (profile.id === "wc-payment" && (shopAreas.includes("payment") || !["", "none", "unknown"].includes(a.paymentProvider))) score += 5;
      if (profile.id === "wc-shipping" && shopAreas.includes("shipping")) score += 5;
      if (profile.id === "wc-email" && ((a.emailTypes || []).some(v => ["customer-order", "admin-order"].includes(v)) || shopAreas.includes("emails"))) score += 6;
      if (profile.id === "contact-form" && (a.emailTypes || []).includes("contact")) score += 6;
      if (profile.id === "performance" && (a.slowAreas || []).length) score += 4;
      if (profile.id === "critical-after-update" && a.onset === "after-update") score += 4;
      if (profile.id === "database-connection" && a.symptom === "database-error") score += 8;
      if (profile.id === "maintenance-stuck" && a.symptom === "maintenance") score += 8;
      if (profile.id === "permalink-404" && a.symptom === "404") score += 8;
      return { profile, score, reasons };
    }).sort((x, y) => y.score - x.score);

    if (scored[0].score === 0) {
      const fallback = scored.find(item => item.profile.id === "plugin-conflict");
      fallback.score = 1;
      fallback.reasons.push("allgemeines funktionales Fehlerbild");
      scored.sort((x, y) => y.score - x.score);
    }

    const urgency = determineUrgency(securitySignals);
    const primaryRisk = determineRisk(scored[0].profile.riskLevel, urgency);
    const topScore = scored[0].score;
    const matchPercent = Math.min(94, Math.max(48, 44 + topScore * 3));
    return {
      primary: scored[0],
      alternatives: scored.slice(1, 4).filter(item => item.score > 0),
      urgency,
      risk: primaryRisk,
      matchPercent,
      generatedAt: new Date().toISOString()
    };
  }

  function determineUrgency(securitySignals) {
    const a = state.answers;
    if (securitySignals.length) return "security";
    if (["site-offline", "shop-blocked"].includes(a.criticality)) return "critical";
    if (a.criticality === "backend-unreachable" || ["database-error", "checkout-broken", "payment-fails"].includes(a.symptom)) return "high";
    if (a.criticality === "function-broken" || ["contact-form", "wc-email", "payment", "shipping", "checkout"].includes(a.area)) return "medium";
    return "low";
  }

  function determineRisk(profileRisk, urgency) {
    if (["security", "critical"].includes(urgency) || state.answers.backup === "no") return "red";
    if (profileRisk === "red" || ["unknown", "probably"].includes(state.answers.backup) || ["unsure", "none"].includes(state.answers.experience)) return "yellow";
    return profileRisk;
  }

  function renderResults(result, shouldScroll) {
    const p = result.primary.profile;
    const urgency = DATA.urgencyLevels[result.urgency];
    const risk = DATA.riskLevels[result.risk];
    const reasons = result.primary.reasons.length ? result.primary.reasons.join(", ") : "Ihrem allgemeinen Fehlerbild";
    const report = buildReport(result);
    const highCta = ["high", "critical", "security"].includes(result.urgency) ? `
      <div class="critical-cta"><p><strong>${result.urgency === "security" ? "Sicherheitsverdacht nicht aufschieben:" : "Geschäftskritischer Fehler:"}</strong> Vermeiden Sie riskante Live-Änderungen ohne geprüftes Backup.</p><a class="button button-primary button-small" href="${DATA.config.serviceUrl}" target="_blank" rel="noopener">Professionelle Hilfe anfragen</a></div>` : "";

    elements.resultsContent.innerHTML = `
      <div class="results-hero">
        <div class="result-topline">
          <div><span class="eyebrow light">Ihre strukturierte Einschätzung</span><h2>${escapeHtml(p.title)}</h2><p>${escapeHtml(p.shortDescription)} Besonders gut passt dies zu ${escapeHtml(reasons)}. Prüfen Sie zuerst die grünen Maßnahmen und ändern Sie immer nur eine Sache gleichzeitig.</p>
            <div class="result-badges"><span class="badge badge-${result.urgency}">${escapeHtml(urgency.label)}</span><span class="badge badge-${result.risk}">${escapeHtml(risk.label)} · ${escapeHtml(risk.title)}</span></div>
          </div>
          <div class="score-ring" style="--score:${result.matchPercent}%"><span>${result.matchPercent}%<small>Übereinstimmung</small></span></div>
        </div>
        <div class="result-meta">
          <div><small>Betroffener Bereich</small><strong>${escapeHtml(labelFor("area"))}</strong></div>
          <div><small>Backup</small><strong>${escapeHtml(labelFor("backup"))}</strong></div>
          <div><small>Erfahrung</small><strong>${escapeHtml(labelFor("experience"))}</strong></div>
          <div><small>Reaktionszeit</small><strong>${escapeHtml(urgency.reaction)}</strong></div>
        </div>
      </div>
      ${highCta}

      <section class="result-section-card">
        <div class="result-section-head"><div><span class="question-index">Priorität</span><h3>Dringlichkeitsbewertung</h3><p>Die Stufe berücksichtigt Ausfall, Shop-Funktion und Sicherheitszeichen.</p></div><span class="badge badge-${result.urgency}">${escapeHtml(urgency.label)}</span></div>
        <div class="urgency-card"><div class="urgency-icon">!</div><div><strong>${escapeHtml(urgency.label)}</strong><p>${escapeHtml(urgency.text)}</p></div><div class="urgency-time">${escapeHtml(urgency.reaction)}</div></div>
      </section>

      <section class="result-section-card">
        <div class="result-section-head"><div><span class="question-index">Einordnung</span><h3>Wahrscheinlichste Ursachen</h3><p>Diese Ursachen passen am besten zu Ihren Antworten; sie sind nicht technisch bestätigt.</p></div></div>
        <div class="cause-grid">${p.likelyCauses.slice(0, 6).map((item, index) => `<article class="cause-card"><span class="cause-number">0${index + 1}</span><h4>${escapeHtml(item.title)}</h4><p>${escapeHtml(item.explanation)} <strong>Warum passend:</strong> ${escapeHtml(reasons)}.</p><div class="cause-check"><strong>So prüfen:</strong> ${escapeHtml(item.check)}</div></article>`).join("")}</div>
        ${result.alternatives.length ? `<div class="alternatives"><strong>Weitere mögliche Kategorien:</strong>${result.alternatives.map(item => `<span class="alternative-chip">${escapeHtml(item.profile.title)}</span>`).join("")}</div>` : ""}
      </section>

      <section class="result-section-card">
        <div class="result-section-head"><div><span class="question-index">Zuerst erledigen</span><h3>Sichere Sofortmaßnahmen</h3><p>Beginnen Sie oben und prüfen Sie nach jedem Schritt, ob sich das Fehlerbild verändert.</p></div></div>
        <div class="action-list">${p.safeFirstSteps.map((item, index) => `<article class="action-card"><span class="action-count">${index + 1}</span><div><h4>${escapeHtml(item.title)}</h4><p><strong>Ziel:</strong> ${escapeHtml(item.instruction)}</p></div><div class="action-meta"><span class="badge badge-${item.risk}">${escapeHtml(DATA.riskLevels[item.risk].label)} · ${escapeHtml(DATA.riskLevels[item.risk].title)}</span><small>Aufwand: ${escapeHtml(item.effort)}</small></div></article>`).join("")}</div>
      </section>

      <section class="result-section-card">
        <div class="result-section-head"><div><span class="question-index">Prüfplan</span><h3>Schritt-für-Schritt-Anleitung</h3><p>Vor gelben oder roten Schritten immer Backup und Rückweg sicherstellen.</p></div><span class="badge badge-${result.risk}">${escapeHtml(risk.label)} · ${escapeHtml(risk.title)}</span></div>
        <ol class="instruction-list">${p.detailedSteps.map(text => `<li><p>${escapeHtml(text)}</p></li>`).join("")}</ol>
      </section>

      <section class="result-section-card">
        <div class="result-section-head"><div><span class="question-index">Wichtige Grenzen</span><h3>Was Sie vermeiden sollten</h3><p>Diese Warnungen sind auf die vermutete Fehlerkategorie abgestimmt.</p></div></div>
        <ul class="warning-list">${p.avoid.map(text => `<li>${escapeHtml(text)}</li>`).join("")}</ul>
      </section>

      <section class="result-section-card help-card">
        <div><span class="eyebrow light">Fachliche Unterstützung</span><h3>Wann professionelle Hilfe sinnvoll ist</h3><p>${escapeHtml(p.whenToGetHelp.join(" "))}</p><ul>${p.whenToGetHelp.map(text => `<li>${escapeHtml(text)}</li>`).join("")}</ul></div>
        <a class="button button-light" href="${DATA.config.serviceUrl}" target="_blank" rel="noopener">${escapeHtml(p.serviceCtaText)} →</a>
      </section>

      <section class="result-section-card" id="fehlerbericht">
        <div class="result-section-head"><div><span class="question-index">Zum Weitergeben</span><h3>Fehlerbericht kopieren</h3><p>Der Klartext bündelt Ihre Angaben. Prüfen und anonymisieren Sie ihn vor dem Versand.</p></div></div>
        <div class="report-grid">
          <textarea class="report-box" id="report-text" readonly aria-label="Automatisch erstellter Fehlerbericht">${escapeHtml(report)}</textarea>
          <pre class="report-print" aria-hidden="true">${escapeHtml(report)}</pre>
          <aside class="report-side"><h4>Gut vorbereitet Hilfe anfragen</h4><p>Der Bericht hilft einem Dienstleister, den Fehler schneller einzuordnen. Ergänzen Sie bei Bedarf Screenshots und Logauszüge – aber niemals Passwörter, API-Schlüssel oder unnötige Kundendaten.</p><ul class="check-list">${p.reportHints.map(text => `<li>${escapeHtml(text)}</li>`).join("")}</ul><div class="report-actions"><button class="button button-primary" type="button" data-action="copy-report">Fehlerbericht kopieren</button><button class="button button-ghost" type="button" data-action="print">Bericht drucken</button><a class="button button-ghost" href="${DATA.config.serviceUrl}" target="_blank" rel="noopener">Mit Bericht Hilfe anfragen</a></div></aside>
        </div>
      </section>

      <div class="result-footer-actions"><button type="button" class="button button-ghost" data-action="edit">← Antworten bearbeiten</button><button type="button" class="button button-ghost" data-action="print">Ergebnis drucken</button><button type="button" class="button button-danger-ghost" data-action="restart">Check neu starten</button></div>
    `;
    elements.results.hidden = false;
    if (shouldScroll) elements.results.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function buildReport(result) {
    const p = result.primary.profile;
    const urgency = DATA.urgencyLevels[result.urgency];
    const optional = (key, fallback = "Nicht relevant / keine Angabe") => labelsFor(key) || fallback;
    return `WordPress/WooCommerce Fehlerbericht

Erstellt: ${new Intl.DateTimeFormat("de-DE", { dateStyle: "medium", timeStyle: "short" }).format(new Date(result.generatedAt))}
Hinweis: Interaktive Ersteinschätzung – keine automatische technische Prüfung.

Projektart: ${labelFor("projectType")}
Betroffener Bereich: ${labelFor("area")}
Fehlersymptom: ${labelFor("symptom")}
Kurzbeschreibung: ${state.answers.description || "Keine Angabe"}
Erste Auftretung: ${labelFor("onset")}
Letzte Änderungen: ${optional("changes")}
Backup-Status: ${labelFor("backup")}
Verfügbare Zugänge: ${optional("access")}
Technischer Erfahrungsstand: ${labelFor("experience")}
WooCommerce-Bereich: ${optional("shopAreas")}
Zahlungsanbieter: ${labelFor("paymentProvider") || "Nicht relevant / keine Angabe"}
E-Mail/Formularproblem: ${optional("emailTypes")}; Verhalten: ${labelFor("emailBehavior") || "keine Angabe"}; SMTP: ${labelFor("smtp") || "keine Angabe"}
Performance-Problem: ${optional("slowAreas")}; seit: ${labelFor("slowSince") || "keine Angabe"}; Optimierungen: ${optional("optimizations")}
Sicherheitsverdacht: ${optional("security")}

Dringlichkeit: ${urgency.label} – ${urgency.reaction}
Risikostufe: ${DATA.riskLevels[result.risk].label} – ${DATA.riskLevels[result.risk].title}
Vermutete Fehlerkategorie: ${p.title}

Wahrscheinlichste Ursachen:
${p.likelyCauses.slice(0, 5).map((item, i) => `${i + 1}. ${item.title}: ${item.explanation}`).join("\n")}

Bereits empfohlene erste Schritte:
${p.safeFirstSteps.map((item, i) => `${i + 1}. ${item.title} [${DATA.riskLevels[item.risk].label}]: ${item.instruction}`).join("\n")}

Hinweise für Dienstleister:
${p.reportHints.map(item => `- ${item}`).join("\n")}

Bitte keine Passwörter, API-Schlüssel oder unnötige personenbezogene Daten mitsenden.`;
  }

  function handleResultAction(event) {
    const trigger = event.target.closest("[data-action]");
    if (!trigger) return;
    const action = trigger.dataset.action;
    if (action === "copy-report") copyReport();
    if (action === "print") window.print();
    if (action === "edit") {
      state.currentStep = 0;
      renderStep();
      saveState();
      $("#assistent").scrollIntoView({ behavior: "smooth", block: "start" });
    }
    if (action === "restart") restart(true);
  }

  async function copyReport() {
    const report = $("#report-text");
    if (!report) return;
    let copied = false;
    report.focus();
    report.select();
    try {
      copied = document.execCommand("copy");
    } catch (_) {
      copied = false;
    }
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(report.value);
        copied = true;
      }
    } catch (_) {
      /* Der synchrone Fallback kann in Datei- und Privatmodi weiterhin funktionieren. */
    }
    report.setSelectionRange(0, 0);
    report.blur();
    showToast(copied ? "Fehlerbericht wurde kopiert." : "Bericht markiert – bitte manuell kopieren.");
  }

  function showToast(message) {
    clearTimeout(toastTimer);
    elements.toast.textContent = message;
    elements.toast.classList.add("show");
    toastTimer = setTimeout(() => elements.toast.classList.remove("show"), 2800);
  }

  function renderFaq() {
    const list = $("#faq-list");
    list.innerHTML = DATA.faq.map((item, index) => `
      <article class="faq-item">
        <h3><button class="faq-question" type="button" aria-expanded="${index === 0}" aria-controls="faq-answer-${index}" id="faq-button-${index}"><span>${escapeHtml(item[0])}</span><span aria-hidden="true">+</span></button></h3>
        <div class="faq-answer" id="faq-answer-${index}" role="region" aria-labelledby="faq-button-${index}"${index === 0 ? "" : " hidden"}><p>${item[1]}</p></div>
      </article>`).join("");
    list.addEventListener("click", event => {
      const button = event.target.closest(".faq-question");
      if (!button) return;
      const expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!expanded));
      $("#" + button.getAttribute("aria-controls")).hidden = expanded;
    });
    const schema = {
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: DATA.faq.map(item => ({ "@type": "Question", name: item[0], acceptedAnswer: { "@type": "Answer", text: stripHtml(item[1]) } }))
    };
    $("#faq-schema").textContent = JSON.stringify(schema);
  }

  function stripHtml(html) {
    const wrapper = document.createElement("div");
    wrapper.innerHTML = html;
    return wrapper.textContent || "";
  }

  init();
})();
