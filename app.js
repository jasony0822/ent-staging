let currentSiteId = 'oral';
let selectedCell = { mIdx: 0, t: 'T1', n: 'N0', m: 'M0', extra: null };
let currentDiagramStage = 'ALL';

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
  if (val === 'III' || val === 'IIIA') return 'st-IIIA';
  if (val === 'IIIB') return 'st-IIIB';
  if (val === 'IVA') return 'st-IVA';
  if (val === 'IVB') return 'st-IVB';
  return 'st-NEU';
}

function renderHeatmapHTML(cancerId, activeSel = null) {
  const defs = MATRIX_DEFS[cancerId] || [];
  return defs.map((mat, mIdx) => {
    const gridStyle = `grid-template-columns: minmax(30px, 50px) repeat(${mat.cols.length}, minmax(0, 1fr));`;
    const headHtml = `<div class="hm-head">T\\N</div>` + mat.cols.map(c => `<div class="hm-head">${c}</div>`).join('');
    const rowsHtml = mat.rows.map(r => {
      const cells = r.cells.map((val, cIdx) => {
        const rawN = mat.cols[cIdx].split(' ')[0];
        const isSel = activeSel && activeSel.m === 'M0' && activeSel.mIdx === mIdx && activeSel.t === r.t && activeSel.n === rawN;
        const clickAttr = val === '—' ? '' : `onclick="selectMatrixCell(${mIdx}, '${r.t}', '${rawN}', 'M0')"`;
        const txHtml = val === '—' ? '' : `<div class="tx-row">${renderTxSequence(getCellTxSeq(cancerId, r.t, rawN, 'M0', mIdx))}</div>`;
        let dispVal = val;
        if (cancerId === 'onb') dispVal = val === 'IA' ? 'A' : (val === 'II' ? 'B' : (val === 'III' ? 'C' : (val === 'IVB' ? 'D' : val)));
        else if (cancerId === 'eac' && val === 'IVA') dispVal = 'IV';
        return `<div class="hm-tile ${tileClass(val)} ${isSel ? 'selected' : ''}" ${clickAttr}><div>${dispVal}</div>${txHtml}</div>`;
      }).join('');
      return `<div class="hm-row-label">${r.t}</div>${cells}`;
    }).join('');

    const m1Cols = `grid-template-columns: repeat(${mat.m1.length}, 1fr);`;
    const m1Html = mat.m1.map(item => {
      const isSel = activeSel && activeSel.m === item.m && activeSel.mIdx === mIdx;
      const clickAttr = `onclick="selectMatrixCell(${mIdx}, 'T1', 'N0', '${item.m}')"`;
      const txHtml = `<span class="tx-row" style="margin-top:0;">${renderTxSequence(getCellTxSeq(cancerId, 'T1', 'N0', item.m, mIdx))}</span>`;
      return `<div class="hm-m1-banner ${isSel ? 'selected' : ''}" ${clickAttr}><span>${item.label}</span>${txHtml}</div>`;
    }).join('');

    return `
      <div class="matrix-card">
        <div class="matrix-title"><span>${mat.title}</span></div>
        <div class="hm-grid" style="${gridStyle}">${headHtml}${rowsHtml}</div>
        <div class="hm-m1-row" style="${m1Cols}">${m1Html}</div>
        <div class="hm-caption">${mat.caption}</div>
      </div>
    `;
  }).join('');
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

function openSite(id) {
  currentSiteId = id;
  currentDiagramStage = 'ALL';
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
  if (history.replaceState) history.replaceState(null, '', '#site=' + id);
  renderSiteChips();
  renderSiteDetail();
}

function setDiagramStage(stage) {
  currentDiagramStage = stage;
  const box = document.getElementById('detailAtlasBox');
  if (box) box.innerHTML = renderAtlasDiagram(currentSiteId, currentDiagramStage);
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
    else extra = n === 'pN3' ? 'path_n3' : (n === 'pN2' ? 'path_n2' : 'path_n1');
  } else if (currentSiteId === 'thyroid') {
    const mat = MATRIX_DEFS.thyroid[mIdx];
    if (mat && mat.extraId) extra = mat.extraId;
  }
  const extraSel = document.getElementById('detailExtra');
  if (extraSel && extra) extraSel.value = extra;
  selectedCell = { mIdx, t, n, m, extra };
  renderMatrixSection();
  if (m === 'M0') {
    currentDiagramStage = (currentSiteId === 'onb') ? (t === 'A' ? 'T1' : (t === 'B' ? 'T2' : 'T3')) :
      (currentSiteId === 'cup' ? (t === 'EBV(+)' ? 'T1' : (t === 'HPV(+)' ? 'T2' : 'T3')) : t);
    const box = document.getElementById('detailAtlasBox');
    if (box) box.innerHTML = renderAtlasDiagram(currentSiteId, currentDiagramStage);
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
    <div class="matrices-stack">${renderHeatmapHTML(currentSiteId, selectedCell)}</div>
    <div class="tx-panel">
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px;">
        <div style="font-size:1.05rem; font-weight:800; color:var(--accent);">
          선택 조합: ${selectedCell.m === 'M0' ? `${selectedCell.t} · ${selectedCell.n} · M0` : `Any T · Any N · ${selectedCell.m}`} → ${res.st}
        </div>
        <span class="pill">타일을 클릭해 병기와 치료를 바로 확인하세요</span>
      </div>
      <div style="margin-top:8px; font-size:0.93rem;"><strong>NCCN 2026 (v3.2026 반영) 권고 치료:</strong> ${res.tx}</div>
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
      <div class="sec-title">T · N 세부 정의 &amp; NCCN 2026 (v3.2026 반영) 치료 원칙</div>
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

window.addEventListener('DOMContentLoaded', () => {
  try {
    const h = window.location.hash;
    if (h && h.startsWith('#site=')) {
      const id = h.replace('#site=', '').trim();
      if (ENT_CANCERS.some(c => c.id === id)) {
        openSite(id);
        return;
      }
    }
    openSite('oral');
  } catch (err) {
    const box = document.getElementById('detailContent');
    if (box) {
      box.innerHTML = `<div class="card" style="border-color:#ef4444;color:#fca5a5;"><strong>로딩 오류:</strong> ${err.message}<br>브라우저 새로고침(캐시 지우기)을 시도해 주세요.</div>`;
    }
  }
});
