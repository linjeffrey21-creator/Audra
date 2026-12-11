import { AudraEngine, GRADE_META, TREATMENTS, stiLabel, lookupAddressAcoustics } from './acoustics.js?v=11';

const engine = new AudraEngine();

const modelSpec = document.getElementById('modelSpec');
const liveAnnouncer = document.getElementById('liveAnnouncer');

const sidebarMasteryPct = document.getElementById('sidebarMasteryPct');
const sidebarMasteryFill = document.getElementById('sidebarMasteryFill');
const sidebarMasteryNote = document.getElementById('sidebarMasteryNote');

const btnSweep = document.getElementById('btnSweep');
const sweepLabel = document.getElementById('sweepLabel');
const sweepWarning = document.getElementById('sweepWarning');
const sweepAcknowledged = document.getElementById('sweepAcknowledged');
const confirmSweep = document.getElementById('confirmSweep');
let sweepRequested = false;
const btnClap = document.getElementById('btnClap');
const clapLabel = document.getElementById('clapLabel');
const clapStatus = document.getElementById('clapStatus');
const sourceTag = document.getElementById('sourceTag');
const vuBar = document.getElementById('vuBar');

const addrInput = document.getElementById('addrInput');
const btnAddrLookup = document.getElementById('btnAddrLookup');
const addrStatus = document.getElementById('addrStatus');

const presetSelect = document.getElementById('presetSelect');
const btnCustomRoom = document.getElementById('btnCustomRoom');
const customRoomPanel = document.getElementById('customRoomPanel');
const customVolBadge = document.getElementById('customVolBadge');
const crName = document.getElementById('crName');
const crLen = document.getElementById('crLen');
const crWid = document.getElementById('crWid');
const crHgt = document.getElementById('crHgt');
const crFloor = document.getElementById('crFloor');
const crWall = document.getElementById('crWall');
const crCeil = document.getElementById('crCeil');
const crNoise = document.getElementById('crNoise');
const navTabs = Array.from(document.querySelectorAll('.nav-tab'));
const tabPanels = {
  audit: document.getElementById('panel-audit'),
  fixes: document.getElementById('panel-fixes'),
  research: document.getElementById('panel-research'),
  report: document.getElementById('panel-report'),
};

const gradeBanner = document.getElementById('gradeBanner');
const gradeBadge = document.getElementById('gradeBadge');
const gradeConf = document.getElementById('gradeConf');
const gradeTitle = document.getElementById('gradeTitle');
const gradeSummary = document.getElementById('gradeSummary');
const gradeImpact = document.getElementById('gradeImpact');

const kpiRt60 = document.getElementById('kpiRt60');
const kpiRt60Delta = document.getElementById('kpiRt60Delta');
const kpiSti = document.getElementById('kpiSti');
const kpiStiLabel = document.getElementById('kpiStiLabel');
const kpiC50 = document.getElementById('kpiC50');
const kpiD50 = document.getElementById('kpiD50');
const kpiD50Delta = document.getElementById('kpiD50Delta');

const decayCanvas = document.getElementById('decayCanvas');
const ctx = decayCanvas.getContext('2d');

const octLowFill = document.getElementById('octLowFill');
const octMidFill = document.getElementById('octMidFill');
const octHighFill = document.getElementById('octHighFill');
const octLowVal = document.getElementById('octLowVal');
const octMidVal = document.getElementById('octMidVal');
const octHighVal = document.getElementById('octHighVal');

const volSlider = document.getElementById('volSlider');
const volReadout = document.getElementById('volReadout');
const treatmentList = document.getElementById('treatmentList');
const fixBaseRt = document.getElementById('fixBaseRt');
const fixNewRt = document.getElementById('fixNewRt');
const fixNewSti = document.getElementById('fixNewSti');
const fixCostTag = document.getElementById('fixCostTag');
const fixSummary = document.getElementById('fixSummary');
const mlList = document.getElementById('mlList');
const mlGuardrail = document.getElementById('mlGuardrail');
const mlAttrList = document.getElementById('mlAttrList');
const reportPre = document.getElementById('reportPre');

const btnJumpFixes = document.getElementById('btnJumpFixes');
const btnCopyReport = document.getElementById('btnCopyReport');
const btnPrintReport = document.getElementById('btnPrintReport');
const btnContrast = document.getElementById('btnContrast');
const btnSpeak = document.getElementById('btnSpeak');
const scaleButtons = Array.from(document.querySelectorAll('[data-scale]'));

let baseMeasurement = null;
let activeView = null;
let selectedTreatments = new Set();

function announce(msg) {
  liveAnnouncer.textContent = '';
  requestAnimationFrame(() => { liveAnnouncer.textContent = msg; });
}

function switchTab(tabId) {
  navTabs.forEach((btn) => {
    const on = btn.dataset.tab === tabId;
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-selected', String(on));
  });
  Object.entries(tabPanels).forEach(([id, el]) => {
    if (id === tabId) el.removeAttribute('hidden');
    else el.setAttribute('hidden', '');
  });
  if (tabId === 'audit' && baseMeasurement && activeView) {
    drawDecayGraph(baseMeasurement, activeView);
  }
}

navTabs.forEach((btn) => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));
btnJumpFixes.addEventListener('click', () => switchTab('fixes'));

function buildTreatmentsUI() {
  treatmentList.innerHTML = TREATMENTS.map((t) => `
    <div class="product-card" data-card="${t.id}">
      <input type="checkbox" id="tr-${t.id}" data-tid="${t.id}" aria-label="Apply ${t.name}" />
      ${t.img ? `<img class="product-photo" src="${t.img}" alt="${t.name}" width="90" height="90" loading="lazy" />` : `<div class="product-schematic" aria-label="Treatment diagram, not a product photograph"><svg viewBox="0 0 90 90" aria-hidden="true"><rect x="15" y="15" width="60" height="55" rx="2" fill="#e1e8ef" stroke="#344c67" stroke-width="2"/>${t.id === 'max_wall' ? '<path d="M25 70v10m40-10v10M20 80h12m26 0h12" stroke="#344c67" stroke-width="3"/>' : '<path d="M23 23v39m11-39v39m11-39v39m11-39v39m11-39v39" stroke="#8197ac" stroke-width="5"/>'}</svg></div>`}
      <div class="product-body">
        <label class="product-top" for="tr-${t.id}">
          <span>${t.name}</span>
          <span class="product-price">${t.cost}</span>
        </label>
        <p class="product-desc">${t.detail}</p>
        <div class="product-foot">
          <span class="nrc-tag">${t.nrc}</span>
          <span class="brand-tag">${t.brand}</span>
          <a class="product-link" href="${t.url}" target="_blank" rel="noopener noreferrer">View Product &rarr;</a>
        </div>
        ${t.basis ? `<details class="product-evidence"><summary>Modeled amount &amp; data</summary><p>${t.basis}</p><a href="${t.source}" target="_blank" rel="noopener noreferrer">Manufacturer absorption data ↗</a></details>` : ''}
      </div>
    </div>
  `).join('');

  treatmentList.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
    cb.addEventListener('change', () => {
      const tid = cb.dataset.tid;
      const card = treatmentList.querySelector(`.product-card[data-card="${tid}"]`);
      if (cb.checked) {
        selectedTreatments.add(tid);
        card && card.classList.add('selected');
      } else {
        selectedTreatments.delete(tid);
        card && card.classList.remove('selected');
      }
      recomputeAndRender();
    });
  });
}

function buildMlUI(classes) {
  const shortNames = {
    ansi_pass: 'ANSI S12.60 Pass',
    borderline_fatigue: 'Borderline Fatigue',
    fail_consonant_masking: 'Fail High Reverb',
    critical_echo_chamber: 'Critical Echo',
  };
  mlList.innerHTML = classes.map((cls) => `
    <div class="ml-row" data-cls="${cls}">
      <span>${shortNames[cls] || cls}</span>
      <div class="bar-track"><div class="bar-fill" id="mlf-${cls}"></div></div>
      <span class="ml-pct" id="mlp-${cls}">0%</span>
    </div>
  `).join('');
}

async function loadResearchEval() {
  try {
    const res = await fetch('model/eval_results.json?v=3');
    if (!res.ok) return;
    const ev = await res.json();
    const tbody = document.querySelector('#modelCompareTable tbody');
    const order = ['rt60_threshold_baseline', 'linear_softmax', 'single_mlp_v1', 'audra_ensemble'];
    tbody.innerHTML = order.map((k) => {
      const m = ev.models[k];
      if (!m) return '';
      const eceCell = typeof m.ece === 'number' ? m.ece.toFixed(4) : '—';
      return `
        <tr class="${k === 'audra_ensemble' ? 'deployed-row' : ''}">
          <td>${m.label}</td>
          <td>${(m.accuracy * 100).toFixed(1)}%</td>
          <td>${m.macro_f1.toFixed(3)}</td>
          <td>${eceCell}</td>
          <td>${m.correct}/${m.total}</td>
        </tr>
      `;
    }).join('');

    const ens = ev.models.audra_ensemble;
    modelSpec.textContent = `5x Ensemble · ${(ens.accuracy * 100).toFixed(1)}% Acc`;

    const cmBody = document.querySelector('#cmTable tbody');
    const rowNames = ['Pass', 'Borderline', 'Fail', 'Critical'];
    cmBody.innerHTML = ens.confusion_matrix.map((row, r) => `
      <tr>
        <td><strong>${rowNames[r]}</strong></td>
        ${row.map((val, c) => `<td class="${r === c ? 'cm-diag' : ''}">${val}</td>`).join('')}
      </tr>
    `).join('');

    const uNote = document.getElementById('uncertaintyNote');
    if (uNote && ens.mean_uncertainty_correct && ens.mean_uncertainty_error) {
      const ratio = (ens.mean_uncertainty_error / ens.mean_uncertainty_correct).toFixed(1);
      uNote.innerHTML = `<strong>Epistemic Uncertainty Guardrail:</strong> Ensemble disagreement is <strong>${ratio}&times; higher</strong> on errors (std <code>${ens.mean_uncertainty_error.toFixed(4)}</code>) than on correct predictions (std <code>${ens.mean_uncertainty_correct.toFixed(4)}</code>), enabling automatic boundary warnings. Brier score: <code>${ens.brier_score.toFixed(4)}</code>.`;
    }

    const repBody = document.querySelector('#repCasesTable tbody');
    const niceCls = {
      ansi_pass: 'ANSI Pass',
      borderline_fatigue: 'Borderline',
      fail_consonant_masking: 'Fail Reverb',
      critical_echo_chamber: 'Critical Echo',
    };
    if (repBody && Array.isArray(ev.representative_cases)) {
      repBody.innerHTML = ev.representative_cases.map((rc) => `
        <tr>
          <td><strong>${rc.name}</strong></td>
          <td><code>RT60 ${rc.input.rt60_mid.toFixed(2)}s · ${rc.input.noise_db.toFixed(0)} dBA · STI ${rc.input.sti.toFixed(2)}</code></td>
          <td>${niceCls[rc.predicted] || rc.predicted}</td>
          <td>${(rc.confidence * 100).toFixed(1)}% (&plusmn;${(rc.ensemble_std * 100).toFixed(1)}%)</td>
        </tr>
      `).join('');
    }

    const fmList = document.getElementById('failureModesList');
    if (fmList && Array.isArray(ev.failure_modes)) {
      fmList.innerHTML = ev.failure_modes.map((fm) => `
        <li><strong>${fm.title}:</strong> ${fm.mitigation}</li>
      `).join('');
    }
  } catch (err) {
    console.error('Eval load error:', err);
  }
}

function drawDecayGraph(base, current) {
  const w = decayCanvas.width;
  const h = decayCanvas.height;
  const isHC = document.body.classList.contains('high-contrast');

  const padL = 56, padR = 20, padT = 18, padB = 34;
  const pw = w - padL - padR;
  const ph = h - padT - padB;
  const maxT = 1.8;

  ctx.fillStyle = isHC ? '#0D0D0D' : '#FFFFFF';
  ctx.fillRect(0, 0, w, h);

  const tx = (t) => padL + (Math.min(maxT, t) / maxT) * pw;
  const ty = (db) => padT + (Math.min(0, Math.max(-62, db)) / -62) * ph;

  ctx.strokeStyle = isHC ? '#333333' : '#E5E8EC';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let db = 0; db >= -60; db -= 15) {
    const y = ty(db);
    ctx.moveTo(padL, y);
    ctx.lineTo(w - padR, y);
  }
  for (let t = 0; t <= 1.81; t += 0.3) {
    const x = tx(t);
    ctx.moveTo(x, padT);
    ctx.lineTo(x, h - padB);
  }
  ctx.stroke();

  const xAnsi = tx(0.60);
  ctx.strokeStyle = isHC ? '#5EFFA8' : '#0F8250';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(xAnsi, padT);
  ctx.lineTo(xAnsi, h - padB);
  ctx.stroke();

  ctx.fillStyle = isHC ? '#5EFFA8' : '#0F8250';
  ctx.font = '700 12px Lato, sans-serif';
  ctx.fillText('0.60 s ANSI S12.60 LIMIT', xAnsi + 8, padT + 16);

  ctx.strokeStyle = isHC ? '#AAAAAA' : '#7B8291';
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 4]);
  ctx.beginPath();
  base.curve.forEach((pt, i) => {
    const x = tx(pt.t), y = ty(pt.db);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();
  ctx.setLineDash([]);

  const tier = GRADE_META[current.ml.topClass].tier;
  const lineCol =
    tier === 'pass'
      ? (isHC ? '#5EFFA8' : '#0F8250')
      : tier === 'warn'
        ? (isHC ? '#FFE600' : '#B85A00')
        : (isHC ? '#FF6B6B' : '#C92A2A');

  ctx.strokeStyle = lineCol;
  ctx.lineWidth = 3;
  ctx.beginPath();
  current.curve.forEach((pt, i) => {
    const x = tx(pt.t), y = ty(pt.db);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  ctx.strokeStyle = isHC ? '#FFFFFF' : '#21242C';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(padL, padT);
  ctx.lineTo(padL, h - padB);
  ctx.lineTo(w - padR, h - padB);
  ctx.stroke();

  ctx.fillStyle = isHC ? '#FFFFFF' : '#5F6672';
  ctx.font = '700 12px Lato, sans-serif';
  for (let db = 0; db >= -60; db -= 15) ctx.fillText(`${db} dB`, 8, ty(db) + 4);
  for (let t = 0; t <= 1.81; t += 0.3) ctx.fillText(`${t.toFixed(1)}s`, tx(t) - 12, h - 10);
}

function recomputeAndRender() {
  if (!baseMeasurement) return;
  const vol = parseInt(volSlider.value, 10);
  volReadout.textContent = `${vol} m³`;

  const view = engine.applySabineRemediation(baseMeasurement, selectedTreatments, vol);
  activeView = view;

  const meta = GRADE_META[view.ml.topClass];
  const cleanBadge = meta.badge.replace('—', '').replace(/\s+/g, ' ').trim();
  gradeBanner.dataset.tier = meta.tier;
  gradeBadge.textContent = cleanBadge;
  gradeConf.textContent = `5-Model Ensemble: ${Math.round(view.ml.topConfidence * 100)}% (±${(view.ml.ensembleStd * 100).toFixed(1)}% std · ${view.ml.agreeCount}/${view.ml.memberCount} agree)`;
  gradeTitle.textContent = meta.title;
  gradeSummary.textContent = meta.summary;
  gradeImpact.textContent = meta.impact;

  // Update Khan-style sidebar mastery progress bar
  const masteryPct = Math.max(8, Math.min(100, Math.round(view.sti * 100)));
  sidebarMasteryPct.textContent = `${masteryPct}%`;
  sidebarMasteryFill.style.width = `${masteryPct}%`;
  sidebarMasteryNote.textContent = `Current RT60: ${view.rt60_mid.toFixed(2)} s (Target <= 0.60 s)`;

  kpiRt60.textContent = `${view.rt60_mid.toFixed(2)} s`;
  kpiRt60Delta.textContent =
    view.deltaRt60 > 0.01
      ? `-${view.deltaRt60.toFixed(2)} s vs ${baseMeasurement.rt60_mid.toFixed(2)} s`
      : 'Limit <= 0.60 s';

  kpiSti.textContent = view.sti.toFixed(2);
  kpiStiLabel.textContent = `${stiLabel(view.sti)} (Target >= 0.68)`;

  kpiC50.textContent = `${view.c50_db >= 0 ? '+' : ''}${view.c50_db.toFixed(1)} dB`;
  kpiD50.textContent = `${Math.round(view.d50_pct)}%`;
  kpiD50Delta.textContent =
    view.deltaD50 > 0.5 ? `+${Math.round(view.deltaD50)}% clarity gain` : 'Early 50 ms ratio';

  const barPct = (rt) => `${Math.min(100, Math.round((rt / 2.2) * 100))}%`;
  octLowFill.style.width = barPct(view.rt60_low);
  octMidFill.style.width = barPct(view.rt60_mid);
  octHighFill.style.width = barPct(view.rt60_high);
  octLowVal.textContent = `${view.rt60_low.toFixed(2)} s`;
  octMidVal.textContent = `${view.rt60_mid.toFixed(2)} s`;
  octHighVal.textContent = `${view.rt60_high.toFixed(2)} s`;

  fixBaseRt.textContent = `${baseMeasurement.rt60_mid.toFixed(2)} s`;
  fixNewRt.textContent = `${view.rt60_mid.toFixed(2)} s`;
  fixNewSti.textContent = `${view.sti.toFixed(2)} (${stiLabel(view.sti)})`;
  const budgetText = `$${view.totalCost}${view.unpricedCount ? ` + ${view.unpricedCount} quote${view.unpricedCount > 1 ? 's' : ''}` : ''}`;
  fixCostTag.textContent = budgetText;

  if (view.appliedTreatments.length === 0) {
    fixSummary.textContent = `Baseline Room: RT60 ${baseMeasurement.rt60_mid.toFixed(2)} s, STI ${baseMeasurement.sti.toFixed(2)} (${stiLabel(baseMeasurement.sti)}). Select treatments below to simulate Sabine absorption.`;
  } else {
    fixSummary.textContent = `Applied ${view.appliedTreatments.length} fixes: RT60 drops from ${baseMeasurement.rt60_mid.toFixed(2)} s to ${view.rt60_mid.toFixed(2)} s (-${view.deltaRt60.toFixed(2)} s), STI rises from ${baseMeasurement.sti.toFixed(2)} to ${view.sti.toFixed(2)} (${cleanBadge}).`;
  }

  view.ml.classes.forEach((cls, i) => {
    const pct = Math.round(view.ml.probs[i] * 100);
    const f = document.getElementById(`mlf-${cls}`);
    const p = document.getElementById(`mlp-${cls}`);
    const row = mlList.querySelector(`.ml-row[data-cls="${cls}"]`);
    if (f) f.style.width = `${pct}%`;
    if (p) p.textContent = `${pct}%`;
    if (row) row.classList.toggle('top', cls === view.ml.topClass);
  });

  if (mlGuardrail) {
    if (view.ml.isBorderline) {
      mlGuardrail.hidden = false;
      mlGuardrail.textContent = `Boundary Uncertainty Alert (${view.ml.agreeCount}/${view.ml.memberCount} models agree, ±${(view.ml.ensembleStd * 100).toFixed(1)}% std): This room sits near an ANSI cutoff. Re-test with a quiet sweep.`;
    } else {
      mlGuardrail.hidden = true;
    }
  }

  if (mlAttrList && Array.isArray(view.ml.attributions)) {
    mlAttrList.innerHTML = view.ml.attributions.map((a) => {
      const hurting = a.impact > 0.02;
      const helping = a.impact < -0.02;
      const tagClass = hurting ? 'attr-hurt' : helping ? 'attr-help' : 'attr-neutral';
      const tagText = hurting
        ? `-${Math.round(a.impact * 100)}% clarity`
        : helping
          ? `+${Math.round(Math.abs(a.impact) * 100)}% clarity`
          : 'Near target';
      return `
        <div class="ml-attr-row">
          <span class="ml-attr-name">${a.label} <code>${a.valueText}</code></span>
          <span class="ml-attr-tag ${tagClass}">${tagText}</span>
        </div>
      `;
    }).join('');
  }

  drawDecayGraph(baseMeasurement, view);

  const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const fixesText = view.appliedTreatments.length
    ? view.appliedTreatments.map((t) => `- ${t.name} [${t.nrc}, ${t.cost}] -> ${t.url}`).join('\n')
    : '- No acoustic treatments selected yet';

  reportPre.textContent =
`AUDRA - ANSI/ASA S12.60-2010 CLASSROOM ACOUSTICS MEMORANDUM
Date: ${today}
Source: ${view.sourceLabel} (Est. Volume: ${vol} m³)
MLP Accessibility Verdict: ${cleanBadge} (${Math.round(view.ml.topConfidence * 100)}% confidence)

MEASURED / SIMULATED ACOUSTIC PARAMETERS
- Mid-Band RT60 (1 kHz):    ${view.rt60_mid.toFixed(2)} s   [ANSI S12.60 Limit: <= 0.60 s]
- Octave Decay (250 / 4k):  ${view.rt60_low.toFixed(2)} s / ${view.rt60_high.toFixed(2)} s
- IEC 60268-16 STI Index:   ${view.sti.toFixed(2)} (${stiLabel(view.sti)})
- Speech Clarity (C50):     ${view.c50_db >= 0 ? '+' : ''}${view.c50_db.toFixed(1)} dB
- Definition (D50):         ${Math.round(view.d50_pct)}% early speech energy
- Background Noise Floor:   ${Math.round(view.noise_db)} dBA

RECOMMENDED SABINE ABSORPTION PLAN (Priced subtotal: ${budgetText})
${fixesText}

CLINICAL & ACCESSIBILITY FINDING
${meta.summary}
${meta.impact}`;

  announce(`Grade updated: ${cleanBadge}. RT60 is ${view.rt60_mid.toFixed(2)} seconds, Speech Transmission Index is ${view.sti.toFixed(2)}.`);
}

function loadPreset(presetId) {
  if (presetId === 'custom' || presetId === 'live') return;
  engine.stopMic();
  btnSweep.classList.remove('armed');
  sweepRequested = false;
  sweepLabel.textContent = 'Measure My Room';
  btnClap.classList.remove('armed');
  clapLabel.textContent = 'No speakers? Use 1-clap test instead';
  clapStatus.textContent = 'Choose Measure My Room for two quiet sweeps, or explore an example room without sound.';
  vuBar.style.width = '0%';

  customRoomPanel.setAttribute('hidden', '');
  btnCustomRoom.classList.remove('active');
  btnCustomRoom.setAttribute('aria-pressed', 'false');

  selectedTreatments.clear();
  treatmentList.querySelectorAll('input[type="checkbox"]').forEach((c) => (c.checked = false));
  treatmentList.querySelectorAll('.product-card').forEach((c) => c.classList.remove('selected'));

  baseMeasurement = engine.computeFromPreset(presetId);
  volSlider.value = baseMeasurement.volumeM3;
  sourceTag.textContent = baseMeasurement.sourceLabel.replace(/^PRESET:\s*/i, '');
  presetSelect.value = presetId;
  recomputeAndRender();
}

function loadCustomRoom(resetFixes = false) {
  engine.stopMic();
  sweepRequested = false;
  btnSweep.classList.remove('armed');
  sweepLabel.textContent = 'Measure My Room';
  btnClap.classList.remove('armed');
  clapLabel.textContent = 'No speakers? Use 1-clap test instead';
  vuBar.style.width = '0%';

  customRoomPanel.removeAttribute('hidden');
  btnCustomRoom.classList.add('active');
  btnCustomRoom.setAttribute('aria-pressed', 'true');
  presetSelect.value = 'custom';

  if (resetFixes) {
    selectedTreatments.clear();
    treatmentList.querySelectorAll('input[type="checkbox"]').forEach((c) => (c.checked = false));
    treatmentList.querySelectorAll('.product-card').forEach((c) => c.classList.remove('selected'));
  }

  const cfg = {
    name: crName.value,
    lengthFt: parseFloat(crLen.value) || 14,
    widthFt: parseFloat(crWid.value) || 12,
    heightFt: parseFloat(crHgt.value) || 9,
    floorMat: crFloor.value,
    wallMat: crWall.value,
    ceilMat: crCeil.value,
    noiseDb: parseFloat(crNoise.value) || 42,
  };
  baseMeasurement = engine.computeFromCustomRoom(cfg);
  volSlider.value = baseMeasurement.volumeM3;
  customVolBadge.textContent = `Volume: ${baseMeasurement.volumeM3} m³`;
  sourceTag.textContent = baseMeasurement.sourceLabel;
  clapStatus.textContent = 'Modeling your custom room live — or click Arm 1-Clap Sensor to measure with your mic.';
  recomputeAndRender();
}

btnCustomRoom.addEventListener('click', () => loadCustomRoom(true));
[crName, crLen, crWid, crHgt, crFloor, crWall, crCeil, crNoise].forEach((el) => {
  el.addEventListener('input', () => loadCustomRoom(false));
  el.addEventListener('change', () => loadCustomRoom(false));
});

async function handleAddressLookup() {
  const q = addrInput.value.trim();
  if (!q) return;
  btnAddrLookup.disabled = true;
  btnAddrLookup.textContent = 'Looking up...';
  addrStatus.removeAttribute('hidden');
  addrStatus.classList.remove('err');
  addrStatus.textContent = 'Querying OpenStreetMap building footprint and nearby road traffic noise...';

  try {
    const res = await lookupAddressAcoustics(q);
    crName.value = res.name;
    crLen.value = res.lengthFt;
    crWid.value = res.widthFt;
    crHgt.value = res.heightFt;
    crFloor.value = res.floorMat;
    crWall.value = res.wallMat;
    crCeil.value = res.ceilMat;
    // Snap noise select to nearest option or add exact modeled dBA option
    let matched = false;
    for (const opt of crNoise.options) {
      if (parseInt(opt.value, 10) === res.noiseDb) { matched = true; break; }
    }
    if (!matched) {
      const o = document.createElement('option');
      o.value = String(res.noiseDb);
      o.textContent = `OSM Road Estimate (${res.noiseDb} dBA)`;
      crNoise.appendChild(o);
    }
    crNoise.value = String(res.noiseDb);
    addrStatus.textContent = res.summary;
    loadCustomRoom(false);
    announce(`Address loaded: ${res.summary}`);
  } catch (err) {
    addrStatus.classList.add('err');
    addrStatus.textContent = err.message || 'Could not look up that address.';
  } finally {
    btnAddrLookup.disabled = false;
    btnAddrLookup.textContent = 'Lookup Address';
  }
}

btnAddrLookup.addEventListener('click', handleAddressLookup);
addrInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    handleAddressLookup();
  }
});

function cancelSweep() {
  sweepRequested = false;
  engine.stopMic();
  btnSweep.classList.remove('armed');
  sweepLabel.textContent = 'Measure My Room';
  clapStatus.textContent = 'Sound test stopped. Ready when you are.';
  vuBar.style.width = '0%';
}

sweepAcknowledged.addEventListener('change', () => {
  confirmSweep.disabled = !sweepAcknowledged.checked;
});
sweepWarning.addEventListener('close', () => {
  if (sweepWarning.returnValue === 'start' && sweepAcknowledged.checked) startQuietSweep();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && sweepRequested) cancelSweep();
});
btnSweep.addEventListener('click', () => {
  if (sweepRequested || engine.capturing || engine.armed) {
    cancelSweep();
    return;
  }
  sweepWarning.returnValue = '';
  sweepAcknowledged.checked = false;
  confirmSweep.disabled = true;
  sweepWarning.showModal();
});

function startQuietSweep() {
  sweepRequested = true;
  btnSweep.classList.add('armed');
  sweepLabel.textContent = 'Stop sound test';
  clapStatus.textContent = 'Preparing two quiet sweeps (180 Hz–7.5 kHz). Click Stop sound test or press Escape at any time.';
  announce('Preparing two quiet acoustic sweeps. Press Escape to stop. Keep quiet for about five seconds.');

  engine.runExponentialSweep(
    (pct, level) => {
      vuBar.style.width = `${Math.round(pct * 100)}%`;
      if (pct > 0.72) clapStatus.textContent = 'Recording reverberation tail and running FFT deconvolution...';
    },
    (result) => {
      sweepRequested = false;
      btnSweep.classList.remove('armed');
      sweepLabel.textContent = 'Measure My Room';
      clapStatus.textContent = 'Farina (2000) ESS sweep complete — exact Room Impulse Response deconvolved via FFT.';
      vuBar.style.width = '0%';
      customRoomPanel.setAttribute('hidden', '');
      btnCustomRoom.classList.remove('active');
      selectedTreatments.clear();
      treatmentList.querySelectorAll('input[type="checkbox"]').forEach((c) => (c.checked = false));
      treatmentList.querySelectorAll('.product-card').forEach((c) => c.classList.remove('selected'));
      presetSelect.value = 'live';
      baseMeasurement = result;
      volSlider.value = result.volumeM3;
      sourceTag.textContent = result.sourceLabel;
      switchTab('audit');
      recomputeAndRender();
    },
    (err) => {
      sweepRequested = false;
      btnSweep.classList.remove('armed');
      sweepLabel.textContent = 'Measure My Room';
      clapStatus.textContent = err?.message || 'Microphone unavailable. Use Enter Address or Room Size on the left.';
    }
  );
}

presetSelect.addEventListener('change', () => loadPreset(presetSelect.value));
volSlider.addEventListener('input', () => recomputeAndRender());

btnClap.addEventListener('click', () => {
  if (sweepRequested) {
    cancelSweep();
    return;
  }
  if (engine.armed || engine.capturing) {
    engine.stopMic();
    btnClap.classList.remove('armed');
    clapLabel.textContent = 'No speakers? Use 1-clap test instead';
    clapStatus.textContent = 'Cancelled. Ready to measure again.';
    vuBar.style.width = '0%';
    return;
  }

  btnClap.classList.add('armed');
  clapLabel.textContent = 'Listening - Clap Now! (click to cancel)';
  clapStatus.textContent = 'Armed: clap sharply once (sustained sounds, voice, and burps are automatically ignored)';
  announce('Microphone armed. Clap loudly once to measure your room.');

  engine.armLiveClap(
    (level, capturing) => {
      vuBar.style.width = `${Math.min(100, Math.round(level * 100))}%`;
      if (capturing) clapStatus.textContent = 'Clap detected. Recording 1.4 s decay tail...';
    },
    (result) => {
      btnClap.classList.remove('armed');
      clapLabel.textContent = 'No speakers? Use 1-clap test instead';
      clapStatus.textContent = 'Live clap captured and ISO 3382 Schroeder decay computed';
      vuBar.style.width = '0%';
      selectedTreatments.clear();
      treatmentList.querySelectorAll('input[type="checkbox"]').forEach((c) => (c.checked = false));
      treatmentList.querySelectorAll('.product-card').forEach((c) => c.classList.remove('selected'));
      presetSelect.value = 'live';
      baseMeasurement = result;
      volSlider.value = result.volumeM3;
      sourceTag.textContent = result.sourceLabel;
      switchTab('audit');
      recomputeAndRender();
    },
    () => {
      btnClap.classList.remove('armed');
      clapLabel.textContent = 'No speakers? Use 1-clap test instead';
      clapStatus.textContent = 'Microphone unavailable. Use Enter Address or Room Size on the left.';
    },
    (rejectReason) => {
      clapStatus.textContent = rejectReason;
      announce(rejectReason);
    }
  );
});

scaleButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const pct = parseInt(btn.dataset.scale, 10);
    document.documentElement.style.setProperty('--font-scale', String(pct / 100));
    scaleButtons.forEach((b) => {
      const on = b === btn;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  });
});

btnContrast.addEventListener('click', () => {
  const on = document.body.classList.toggle('high-contrast');
  btnContrast.classList.toggle('active', on);
  btnContrast.setAttribute('aria-pressed', String(on));
  if (baseMeasurement && activeView) drawDecayGraph(baseMeasurement, activeView);
});

btnSpeak.addEventListener('click', () => {
  if (!activeView || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const meta = GRADE_META[activeView.ml.topClass];
  const text = `Audra verdict: ${meta.badge}. ${meta.title}. Mid-band RT60 is ${activeView.rt60_mid.toFixed(2)} seconds. Speech Transmission Index is ${activeView.sti.toFixed(2)}, rated ${stiLabel(activeView.sti)}. ${meta.summary}`;
  const u = new SpeechSynthesisUtterance(text);
  u.rate = 0.96;
  window.speechSynthesis.speak(u);
});

btnCopyReport.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(reportPre.textContent);
    btnCopyReport.textContent = 'Copied!';
    setTimeout(() => (btnCopyReport.textContent = 'Copy Report'), 1500);
  } catch {
    btnCopyReport.textContent = 'Select & Copy';
  }
});

btnPrintReport.addEventListener('click', () => window.print());

async function boot() {
  await engine.loadModel();
  buildTreatmentsUI();
  buildMlUI(engine.model.classes);
  await loadResearchEval();
  loadPreset('concrete_classroom');
}

boot().catch((err) => {
  modelSpec.textContent = 'Model Error';
  console.error(err);
});
