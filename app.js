let currentView = 'compare';
let currentSiteId = 'opx_pos';
let selectedCell = { mIdx: 0, t: 'T2', n: 'N1', m: 'M0', extra: null };
let currentDiagramStage = 'ALL';
let currentDiagramView = 'axial';
let quizScore = 0;
const quizAnswered = new Set();

function switchView(view) {
  currentView = view;
  document.querySelectorAll('.view-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('view-' + view).classList.add('active');
  document.getElementById('tab-' + view).classList.add('active');
}

function toggleTheme() {
  document.body.classList.toggle('light');
  document.getElementById('themeBtn').textContent =
    document.body.classList.contains('light') ? '다크 모드' : '라이트 모드';
}

function toggleBlind() {
  document.body.classList.toggle('blind-mode');
  const on = document.body.classList.contains('blind-mode');
  const btn = document.getElementById('blindBtn');
  btn.textContent = on ? '암기 가리기 ON' : '암기 가리기 OFF';
  btn.classList.toggle('active', on);
}

function toggleTxIcons() {
  document.body.classList.toggle('hide-tx-icons');
  const off = document.body.classList.contains('hide-tx-icons');
  const btn = document.getElementById('txIconBtn');
  btn.textContent = off ? '치료 아이콘 OFF' : '치료 아이콘 ON';
  btn.classList.toggle('active', !off);
}

function tileClass(val) {
  if (val === '—') return 'st-none';
  if (val === 'I' || val === 'IA') return 'st-IA';
  if (val === 'IB') return 'st-IB';
  if (val === 'II') return 'st-II';
  if (val === 'III') return 'st-III';
  if (val === 'IVA') return 'st-IVA';
  if (val === 'IVB') return 'st-IVB';
  return 'st-NEU';
}

function renderHeatmapHTML(cancerId, compact = false, activeSel = null) {
  const defs = MATRIX_DEFS[cancerId] || [];
  const toShow = compact ? [defs[0]] : defs;
  return toShow.map((mat, mIdx) => {
    const colCount = mat.cols.length + 1;
    const gridStyle = `grid-template-columns: ${compact ? '42px' : '54px'} repeat(${mat.cols.length}, 1fr);`;
    const headHtml = `<div class="hm-head">T\\N</div>` + mat.cols.map(c => `<div class="hm-head">${c}</div>`).join('');
    const rowsHtml = mat.rows.map(r => {
      const cells = r.cells.map((val, cIdx) => {
        const rawN = mat.cols[cIdx].split(' ')[0];
        const isSel = activeSel && activeSel.m === 'M0' && activeSel.mIdx === mIdx && activeSel.t === r.t && activeSel.n === rawN;
        const clickAttr = val === '—' ? '' : (compact ? `onclick="openSite('${cancerId}')"` : `onclick="selectMatrixCell(${mIdx}, '${r.t}', '${rawN}', 'M0')"`);
        const txHtml = val === '—' ? '' : `<div class="tx-row">${renderTxSequence(getCellTxSeq(cancerId, r.t, rawN, 'M0', mIdx))}</div>`;
        let dispVal = val;
        if (cancerId === 'onb') dispVal = val === 'IA' ? 'A' : (val === 'II' ? 'B' : (val === 'III' ? 'C' : (val === 'IVB' ? 'D' : val)));
        else if (cancerId === 'eac' && val === 'IVA') dispVal = 'IV';
        return `<div class="hm-tile ${tileClass(val)} ${compact ? 'compact' : ''} ${isSel ? 'selected' : ''}" ${clickAttr}><div>${dispVal}</div>${txHtml}</div>`;
      }).join('');
      return `<div class="hm-row-label">${r.t}</div>${cells}`;
    }).join('');

    const m1Cols = `grid-template-columns: repeat(${mat.m1.length}, 1fr);`;
    const m1Html = mat.m1.map(item => {
      const isSel = activeSel && activeSel.m === item.m && activeSel.mIdx === mIdx;
      const clickAttr = compact ? `onclick="openSite('${cancerId}')"` : `onclick="selectMatrixCell(${mIdx}, 'T1', 'N0', '${item.m}')"`;
      const txHtml = `<span class="tx-row" style="margin-top:0;">${renderTxSequence(getCellTxSeq(cancerId, 'T1', 'N0', item.m, mIdx))}</span>`;
      return `<div class="hm-m1-banner ${compact ? 'compact' : ''} ${isSel ? 'selected' : ''}" ${clickAttr}><span>${item.label}</span>${txHtml}</div>`;
    }).join('');

    return `
      <div class="matrix-card" style="${compact ? 'padding:10px; margin-top:8px;' : ''}">
        <div class="matrix-title" style="${compact ? 'font-size:0.84rem; margin-bottom:6px;' : ''}">
          <span>${mat.title}</span>
        </div>
        <div class="hm-grid" style="${gridStyle}">${headHtml}${rowsHtml}</div>
        <div class="hm-m1-row" style="${m1Cols}">${m1Html}</div>
        <div class="hm-caption">${mat.caption}</div>
      </div>
    `;
  }).join('');
}

// --- Compare View ---
function initCompareSelectors() {
  const ids = ['cmp1', 'cmp2', 'cmp3'];
  const defaults = ['opx_pos', 'opx_neg', 'npc'];
  ids.forEach((selId, idx) => {
    const sel = document.getElementById(selId);
    sel.innerHTML = ENT_CANCERS.map(c => `<option value="${c.id}">${c.name} (${c.edition})</option>`).join('');
    sel.value = defaults[idx];
  });
  renderCompareCols();
  renderMatrix();
  renderFiveNSystemsCompare();
  const leg = document.getElementById('compareTxLegend');
  if (leg) leg.innerHTML = renderTxLegendHTML();
}

function applyPreset(a, b, c) {
  document.getElementById('cmp1').value = a;
  document.getElementById('cmp2').value = b;
  document.getElementById('cmp3').value = c;
  renderCompareCols();
}

function renderCompareCols() {
  const picks = ['cmp1', 'cmp2', 'cmp3'].map(id => {
    const val = document.getElementById(id).value;
    return ENT_CANCERS.find(c => c.id === val);
  });
  document.getElementById('compareCols').innerHTML = picks.map(c => `
    <div class="compare-col">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
        <h3>${c.name}</h3>
        <span class="pill pill-accent">${c.edition}</span>
      </div>
      <div style="font-size:0.78rem; color:var(--muted);">${c.en}</div>
      ${renderHeatmapHTML(c.id, true)}
      <div class="compare-block">
        <strong>왜 이렇게 설계됐는가 (핵심 논리)</strong>
        <div class="blind-target">${c.logic[0]}</div>
      </div>
      <div class="compare-block">
        <strong>T · N 기준 요약</strong>
        <div class="blind-target">• T: ${c.summaryAxis.tRule}<br>• N: ${c.summaryAxis.nRule}</div>
      </div>
      <div class="compare-block">
        <strong>NCCN 2026 치료 패러다임</strong>
        <div class="blind-target">${c.summaryAxis.txParadigm}</div>
      </div>
      <div style="margin-top:10px;">
        <button class="ctrl-btn" style="width:100%;" onclick="openSite('${c.id}')">${c.name} 상세 &amp; 타일 클릭 학습 →</button>
      </div>
    </div>
  `).join('');
}

function renderTNCard(spec) {
  if (!spec) return '';
  const colCount = spec.cols.length;
  const labelW = colCount === 1 ? '1.65fr' : (colCount === 2 ? '1.35fr' : '1.15fr');
  const gridStyle = `grid-template-columns: ${labelW} repeat(${colCount}, 1fr);`;
  const head = `<div class="tn-head" style="text-align:left;">구분</div>` +
    spec.cols.map(c => `<div class="tn-head">${c}</div>`).join('');
  const rows = spec.rows.map(r => {
    const cells = r.cells.map(cell =>
      `<div class="tn-tile ${cell.cls}">${cell.code}${cell.note ? `<span class="tn-note">${cell.note}</span>` : ''}</div>`
    ).join('');
    return `<div class="tn-row-label">${r.label}</div>${cells}`;
  }).join('');
  const banners = (spec.banners || []).map(b =>
    `<div class="tn-banner ${b.cls}"><strong>${b.code}</strong><span>${b.text}</span></div>`
  ).join('');
  return `
    <div class="tn-card">
      <div class="tn-card-title">${spec.title}</div>
      <div class="tn-card-sub">${spec.subtitle || ''}</div>
      <div class="tn-grid" style="${gridStyle}">${head}${rows}</div>
      ${banners}
      ${spec.footer ? `<div class="tn-footer">${spec.footer}</div>` : ''}
    </div>`;
}

function renderFiveNSystemsCompare() {
  const el = document.getElementById('fiveNCompare');
  if (!el) return;
  const cards = [
    TN_VISUALS.oral.n,
    TN_VISUALS.npc.n,
    TN_VISUALS.opx_pos.n,
    TN_VISUALS.thyroid.n,
    TN_VISUALS.eac.n
  ];
  el.innerHTML = `<div class="n-compare-grid">${cards.map(c => renderTNCard(c)).join('')}</div>`;
}

function renderMatrix() {
  const q = (document.getElementById('matrixFilter').value || '').toLowerCase();
  const rows = ENT_CANCERS.filter(c =>
    !q || (c.name + c.en + c.summaryAxis.tRule + c.summaryAxis.nRule + c.summaryAxis.stageIV + c.summaryAxis.txParadigm).toLowerCase().includes(q)
  );
  document.getElementById('matrixBody').innerHTML = rows.map(c => `
    <tr class="clickable-row" onclick="openSite('${c.id}')">
      <td><strong>${c.name}</strong><br><span style="font-size:0.76rem; color:var(--muted);">${c.edition}</span></td>
      <td class="blind-target">${c.summaryAxis.tRule}</td>
      <td class="blind-target">${c.summaryAxis.nRule}</td>
      <td class="blind-target">${c.summaryAxis.stageIV}</td>
      <td class="blind-target">${c.summaryAxis.txParadigm}</td>
    </tr>
  `).join('');
}

// --- Detail View ---
function openSite(id) {
  currentSiteId = id;
  currentDiagramStage = 'ALL';
  currentDiagramView = 'axial';
  const c = ENT_CANCERS.find(x => x.id === id);
  const defMat = MATRIX_DEFS[id][0];
  const initT = (id === 'npc' || id === 'opx_pos') ? 'T1' : defMat.rows[0].t;
  selectedCell = {
    mIdx: 0,
    t: initT,
    n: defMat.cols[0].split(' ')[0],
    m: 'M0',
    extra: c.calc.extras[0].id
  };
  switchView('detail');
  renderSiteChips();
  renderSiteDetail();
}

function setDiagramStage(stage) {
  currentDiagramStage = stage;
  const box = document.getElementById('detailAtlasBox');
  if (box) box.innerHTML = renderAtlasDiagram(currentSiteId, currentDiagramStage, currentDiagramView);
}

function setDiagramView(variant) {
  currentDiagramView = variant;
  const box = document.getElementById('detailAtlasBox');
  if (box) box.innerHTML = renderAtlasDiagram(currentSiteId, currentDiagramStage, currentDiagramView);
}

function renderSiteChips() {
  document.getElementById('siteChips').innerHTML = ENT_CANCERS.map(c =>
    `<button class="chip ${c.id === currentSiteId ? 'active' : ''}" onclick="openSite('${c.id}')">${c.name}</button>`
  ).join('');
}

function selectMatrixCell(mIdx, t, n, m) {
  const c = ENT_CANCERS.find(x => x.id === currentSiteId);
  let extra = document.getElementById('detailExtra') ? document.getElementById('detailExtra').value : c.calc.extras[0].id;
  if (currentSiteId === 'opx_pos') {
    if (mIdx === 0) extra = 'clin';
    else extra = n === 'pN2' ? 'path_gt4' : 'path_le4';
  } else if (currentSiteId === 'thyroid') {
    const mat = MATRIX_DEFS.thyroid[mIdx];
    if (mat && mat.extraId) extra = mat.extraId;
  }
  selectedCell = { mIdx, t, n, m, extra };
  renderMatrixSection();
  // Bidirectional sync with anatomy atlas overlay
  if (m === 'M0') {
    currentDiagramStage = (currentSiteId === 'onb') ? (t === 'A' ? 'T1' : (t === 'B' ? 'T2' : 'T3')) :
      (currentSiteId === 'cup' ? (t === 'EBV(+)' ? 'T1' : (t === 'HPV(+)' ? 'T2' : 'T3')) : t);
    const box = document.getElementById('detailAtlasBox');
    if (box) box.innerHTML = renderAtlasDiagram(currentSiteId, currentDiagramStage, currentDiagramView);
  }
}

function renderMatrixSection() {
  const c = ENT_CANCERS.find(x => x.id === currentSiteId);
  const matArea = document.getElementById('detailMatrixArea');
  if (!matArea) return;

  const extraSel = document.getElementById('detailExtra');
  const exVal = extraSel ? extraSel.value : selectedCell.extra;
  const cleanN = selectedCell.n.replace('pN', 'N');
  const res = c.calc.compute(selectedCell.t, cleanN, selectedCell.m, exVal);

  matArea.innerHTML = `
    <div class="matrices-stack">${renderHeatmapHTML(currentSiteId, false, selectedCell)}</div>
    <div class="tx-panel">
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px;">
        <div style="font-size:1.05rem; font-weight:800; color:var(--accent);">
          선택 조합: ${selectedCell.m === 'M0' ? `${selectedCell.t} · ${selectedCell.n} · M0` : `Any T · Any N · ${selectedCell.m}`} → ${res.st}
        </div>
        <span class="pill">타일을 클릭해 병기와 치료를 바로 확인하세요</span>
      </div>
      <div style="margin-top:8px; font-size:0.93rem;"><strong>NCCN v1.2026 권고 치료:</strong> ${res.tx}</div>
    </div>
  `;
}

function renderSiteDetail() {
  const c = ENT_CANCERS.find(x => x.id === currentSiteId);
  document.getElementById('detailContent').innerHTML = `
    <div class="card">
      <div class="sec-title">
        <span>${c.name} (${c.en}) — 직관적 병기 히트맵</span>
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <label style="font-size:0.78rem; color:var(--muted);">${c.calc.extraLabel}:</label>
          <select id="detailExtra" onchange="selectedCell.extra=this.value; renderMatrixSection();" style="width:auto; padding:5px 10px; font-size:0.82rem;">
            ${c.calc.extras.map(e => `<option value="${e.id}">${e.label}</option>`).join('')}
          </select>
          <span class="pill pill-accent">${c.edition}</span>
        </div>
      </div>
      <div class="legend-bar">
        <span class="legend-dot st-IA">I / IA</span>
        <span class="legend-dot st-IB">IB</span>
        <span class="legend-dot st-II">II</span>
        <span class="legend-dot st-III">III</span>
        <span class="legend-dot st-IVA">IVA (M0)</span>
        <span class="legend-dot st-IVB">IVB (M0)</span>
        <span class="legend-dot" style="background:#ede9fe; color:#5b21b6;">M1 (원격전이)</span>
      </div>
      ${renderTxLegendHTML()}
      <div id="detailMatrixArea"></div>
    </div>

    <div class="card">
      <div class="sec-title">1. T staging · 2. N staging 한눈에 시각화 (파스텔 매트릭스)</div>
      <div class="tn-dual-grid">
        ${renderTNCard(TN_VISUALS[c.id]?.t)}
        ${renderTNCard(TN_VISUALS[c.id]?.n)}
      </div>
    </div>

    <div class="card">
      <div class="sec-title">해부학 병기별 침범 영역 모식도 (양측 단면 동시 표시 · 병기 클릭 시 강조)</div>
      <div id="detailAtlasBox">${renderAtlasDiagram(c.id, currentDiagramStage)}</div>
    </div>

    <div class="card">
      <div class="sec-title">왜 이렇게 병기가 설계되었는가? (논리적 추론)</div>
      <ul class="logic-list">
        ${c.logic.map(l => `<li class="logic-item">${l}</li>`).join('')}
      </ul>
    </div>

    <div class="card">
      <div class="sec-title">T · N 세부 정의 &amp; NCCN v1.2026 치료 원칙</div>
      <div class="table-wrap">
        <table>
          <thead><tr><th style="width:110px;">구분</th><th>정의 (${c.edition})</th></tr></thead>
          <tbody>
            ${c.tTable.map(r => `<tr><td><strong>${r[0]}</strong></td><td class="blind-target">${r[1]}</td></tr>`).join('')}
            <tr><td><strong>N 병기</strong></td><td class="blind-target">${c.nNote}</td></tr>
          </tbody>
        </table>
      </div>
      <div class="table-wrap" style="margin-top:12px;">
        <table>
          <thead><tr><th style="width:220px;">임상 상황 / 병기</th><th>표준 치료 원칙</th></tr></thead>
          <tbody>
            ${c.txTable.map(r => `<tr><td><strong>${r[0]}</strong></td><td class="blind-target">${r[1]}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
      <div class="trap-grid" style="margin-top:14px;">
        ${c.traps.map(tr => `<div class="trap-box"><strong>주의: ${tr.title}</strong>${tr.desc}</div>`).join('')}
      </div>
    </div>
  `;
  renderMatrixSection();
}

// --- Quiz View ---
function renderQuiz() {
  document.getElementById('quizList').innerHTML = CROSS_QUIZ.map((item, idx) => `
    <div class="quiz-card" id="qc-${idx}">
      <div class="quiz-q">${item.q}</div>
      <div class="quiz-opts">
        ${item.opts.map((o, oi) => `<button class="quiz-opt" onclick="answerQuiz(${idx}, ${oi}, this)">${o}</button>`).join('')}
      </div>
      <div class="quiz-exp" id="qexp-${idx}"><strong>논리 해설:</strong> ${item.exp}</div>
    </div>
  `).join('');
}

function answerQuiz(qIdx, oIdx, btn) {
  if (quizAnswered.has(qIdx)) return;
  quizAnswered.add(qIdx);
  const item = CROSS_QUIZ[qIdx];
  const btns = document.querySelectorAll(`#qc-${qIdx} .quiz-opt`);
  btns[item.ans].classList.add('correct');
  if (oIdx === item.ans) quizScore++;
  else btn.classList.add('wrong');
  document.getElementById(`qexp-${qIdx}`).classList.add('show');
  document.getElementById('quizScore').textContent = `점수: ${quizScore} / ${CROSS_QUIZ.length}`;
}

window.addEventListener('DOMContentLoaded', () => {
  initCompareSelectors();
  renderSiteChips();
  renderSiteDetail();
  renderQuiz();

  const h = window.location.hash;
  if (h && h.startsWith('#site=')) {
    const id = h.replace('#site=', '').trim();
    if (ENT_CANCERS.some(c => c.id === id)) openSite(id);
  }
});
