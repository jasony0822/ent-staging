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

let nSummaryRendered = false;

function renderNSummaryPanel() {
  const panel = document.getElementById('nSummaryPanel');
  if (!panel) return;
  panel.innerHTML = `
    <div class="sec-title">
      <span>전체 암종 N staging 한눈에 비교 (AJCC 8·9판 / 특수 병기)</span>
      <button class="ctrl-btn" onclick="toggleNSummary()">닫기 ✕</button>
    </div>

    <div class="n-summary-sub">1. 전체 암종 N 병기 체계 한눈에 보기 (7개 그룹)</div>
    <div class="table-wrap">
      <table class="n-summary-table">
        <thead>
          <tr>
            <th style="width:22%;">분류 (적용 암종)</th>
            <th style="width:18%;">판정 기준 축</th>
            <th style="width:16%;">N1</th>
            <th style="width:18%;">N2</th>
            <th style="width:14%;">N3</th>
            <th style="width:12%;">핵심 특징</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <span class="n-summary-group-name">① 표준 두경부 (AJCC 8판)</span>
              <span class="n-summary-group-sub">구강·p16(-)구인두·하인두·후두(상/문/하)·상악동·비강/사골·비바이러스 CUP</span>
            </td>
            <td>크기(3/6cm) + 개수/측성 + <strong>ENE</strong></td>
            <td>동측 단일 ≤3 cm, ENE(-)</td>
            <td><strong>a:</strong> 단일 &gt;3–6cm <em>(pN은 ≤3cm ENE+ 포함)</em><br><strong>b:</strong> 동측 다발 ≤6cm<br><strong>c:</strong> 양/반대 ≤6cm</td>
            <td><strong>a:</strong> &gt;6 cm, ENE(-)<br><strong>b:</strong> ENE(+) <em>(cN 전부, pN은 &gt;3cm·다발·반대)</em></td>
            <td><strong>cN vs pN 차이</strong>(≤3cm 단일 ENE+) 최다 함정</td>
          </tr>
          <tr>
            <td>
              <span class="n-summary-group-name">② 비인두암 (AJCC 9판)</span>
              <span class="n-summary-group-sub">비인두 · EBV(+) CUP</span>
            </td>
            <td><strong>인두후(RP)</strong> + 측성 + 6cm + <strong>윤상연골 하연</strong> + adv rENE</td>
            <td>편측 경부 또는 <strong>편·양측 인두후 LN</strong> (≤6cm, 윤상연골 위)</td>
            <td><strong>양측 경부 LN</strong> (≤6cm, 윤상연골 위)</td>
            <td><strong>&gt;6 cm</strong>, <strong>윤상연골 하연↓</strong>, 또는 <strong>adv rENE(+)</strong></td>
            <td>3cm 기준 없음! <strong>양측 인두후도 N1</strong></td>
          </tr>
          <tr>
            <td>
              <span class="n-summary-group-name">③ p16(+) 구인두 (AJCC 9판, 2026)</span>
              <span class="n-summary-group-sub">p16(+) 구인두 · HPV(+) CUP</span>
            </td>
            <td><strong>cN:</strong> 측성·6cm + <strong>iENE(1단계↑)</strong><br><strong>pN:</strong> <strong>개수(1/2–4/&gt;4)</strong> + <strong>pENE</strong></td>
            <td><strong>cN1:</strong> 동측 ≤6cm, iENE(-)<br><strong>pN1a:</strong> 1개 ENE(-)<br><strong>pN1b:</strong> 2–4개 ENE(-)</td>
            <td><strong>cN2:</strong> 양/반대 ≤6cm 또는 cN1+iENE(+)<br><strong>pN2:</strong> &gt;4개 ENE(-) 또는 1–4개 ENE(+)</td>
            <td><strong>cN3:</strong> &gt;6cm 또는 cN2+iENE(+)<br><strong>pN3:</strong> <strong>&gt;4개 AND pENE(+)</strong> <em>(신설)</em></td>
            <td>cN <strong>iENE 1단계↑</strong>, pN <strong>pN1a/b·pN3</strong> 신설</td>
          </tr>
          <tr>
            <td>
              <span class="n-summary-group-name">④ 타액선암 (AJCC 9판, 2026)</span>
              <span class="n-summary-group-sub">주·소타액선 통합</span>
            </td>
            <td><strong>개수(1–3 vs ≥4)</strong> + <strong>ENE</strong> <em>(크기·측성 무관)</em></td>
            <td><strong>1–3개</strong>, ENE(-)</td>
            <td><strong>≥4개</strong> 또는 <strong>iENE/pENE(+)</strong></td>
            <td><strong>없음 (N3 폐지)</strong></td>
            <td>pN0 최소 6개 LN 검사, Stage IV = M1 전용</td>
          </tr>
          <tr>
            <td>
              <span class="n-summary-group-name">⑤ 갑상선암 (AJCC 8판)</span>
              <span class="n-summary-group-sub">DTC · MTC · ATC</span>
            </td>
            <td><strong>해부학 구획(Level)</strong> <em>(크기·개수·ENE 무관)</em></td>
            <td><strong>N1a:</strong> 중심(Level VI·VII)<br><strong>N1b:</strong> 측경부(I–V)·인두후</td>
            <td>없음</td>
            <td>없음</td>
            <td><strong>중심(N1a) vs 측경부(N1b)</strong>만 구분</td>
          </tr>
          <tr>
            <td>
              <span class="n-summary-group-name">⑥ 단순 이분법</span>
              <span class="n-summary-group-sub">점막 흑색종 · ONB</span>
            </td>
            <td><strong>전이 유무만</strong></td>
            <td><strong>N1:</strong> 경부 LN 전이 있음 <em>(ONB는 즉시 Kadish D)</em></td>
            <td>없음</td>
            <td>없음</td>
            <td>크기·개수·측성·ENE 모두 무관</td>
          </tr>
          <tr>
            <td>
              <span class="n-summary-group-name">⑦ 외이도·측두골암</span>
              <span class="n-summary-group-sub">Modified Pittsburgh</span>
            </td>
            <td>크기(3/6cm) + 측성 <em>(ENE 미반영)</em></td>
            <td>단일 동측 &lt;3 cm</td>
            <td>a(3–6) / b(다발) / c(양·반대)</td>
            <td>&gt;6 cm</td>
            <td><strong>T1N1만 III기</strong>, <strong>T2–4 N1부터 IV기</strong></td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="n-summary-sub">2. 가장 헷갈리는 2가지 정밀 비교</div>
    <div class="n-summary-dual">
      <div class="n-summary-box">
        <div class="n-summary-box-title">(A) 표준 두경부암 (AJCC 8판): 임상 cN vs 병리 pN</div>
        <div class="table-wrap">
          <table class="n-summary-table compact-tbl">
            <thead>
              <tr>
                <th>림프절 소견</th>
                <th>ENE(-)</th>
                <th>임상 cENE(+)</th>
                <th>병리 pENE(+)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>단일 동측 ≤3 cm</strong></td>
                <td><span class="n-summary-badge tn-1">N1</span></td>
                <td><span class="n-summary-badge tn-4b">cN3b</span></td>
                <td><span class="n-summary-badge tn-2">pN2a ★함정</span></td>
              </tr>
              <tr>
                <td>단일 동측 &gt;3–6 cm</td>
                <td><span class="n-summary-badge tn-2">N2a</span></td>
                <td><span class="n-summary-badge tn-4b">cN3b</span></td>
                <td><span class="n-summary-badge tn-4b">pN3b</span></td>
              </tr>
              <tr>
                <td>다발 동측 ≤6 cm</td>
                <td><span class="n-summary-badge tn-2">N2b</span></td>
                <td><span class="n-summary-badge tn-4b">cN3b</span></td>
                <td><span class="n-summary-badge tn-4b">pN3b</span></td>
              </tr>
              <tr>
                <td>양측 / 반대측 ≤6 cm</td>
                <td><span class="n-summary-badge tn-2">N2c</span></td>
                <td><span class="n-summary-badge tn-4b">cN3b</span></td>
                <td><span class="n-summary-badge tn-4b">pN3b</span></td>
              </tr>
              <tr>
                <td>임의 &gt;6 cm</td>
                <td><span class="n-summary-badge tn-3">N3a</span></td>
                <td><span class="n-summary-badge tn-4b">cN3b</span></td>
                <td><span class="n-summary-badge tn-4b">pN3b</span></td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="n-summary-note">※ 유일한 차이: <strong>단일 동측 ≤3 cm + ENE(+)</strong>일 때 임상 cENE(+)는 <strong>cN3b</strong>, 병리 pENE(+)는 <strong>pN2a</strong>.</div>
      </div>

      <div class="n-summary-box">
        <div class="n-summary-box-title">(B) p16(+) 구인두암 (AJCC 9판, 2026): cN vs pN</div>
        <div class="table-wrap">
          <table class="n-summary-table compact-tbl">
            <thead>
              <tr>
                <th style="width:52px;">구분</th>
                <th>임상 cN (iENE+ 시 1단계↑)</th>
                <th>병리 pN (개수 × pENE)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><span class="n-summary-badge tn-0">N0</span></td>
                <td>전이 없음</td>
                <td>0개</td>
              </tr>
              <tr>
                <td><span class="n-summary-badge tn-1">N1</span></td>
                <td>동측 ≤6 cm (단일/다발 무관), iENE(-)</td>
                <td><strong>pN1a:</strong> 1개 pENE(-)<br><strong>pN1b:</strong> 2–4개 pENE(-)</td>
              </tr>
              <tr>
                <td><span class="n-summary-badge tn-2">N2</span></td>
                <td>양/반대 ≤6 cm (iENE-) <strong>또는</strong> 동측 ≤6 cm + <strong>iENE(+)</strong></td>
                <td><strong>&gt;4개 pENE(-)</strong> 또는 <strong>1–4개 pENE(+)</strong></td>
              </tr>
              <tr>
                <td><span class="n-summary-badge tn-4a">N3</span></td>
                <td>&gt;6 cm <strong>또는</strong> 양/반대 ≤6 cm + <strong>iENE(+)</strong></td>
                <td><strong>&gt;4개 AND pENE(+)</strong> <em>(신설)</em></td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="n-summary-note">※ 9판 핵심: cN1+iENE(+) → cN2, cN2+iENE(+) → cN3. 병리 pN3(개수&gt;4 + pENE+) 신설.</div>
      </div>
    </div>

    <div class="n-summary-sub">3. 시험·임상 단골 함정 5가지</div>
    <div class="trap-grid">
      <div class="trap-box"><strong>1. ≤3 cm 단일 동측 + ENE(+)</strong>표준 두경부암에서 임상(cN)은 <strong>cN3b</strong>, 병리(pN)는 <strong>pN2a</strong>입니다.</div>
      <div class="trap-box"><strong>2. 비인두암 인두후 LN(RP)</strong>양측이어도 크기 ≤6 cm·adv rENE(-)이면 <strong>N1</strong>입니다(양측 <em>경부</em> LN만 N2).</div>
      <div class="trap-box"><strong>3. 비인두암 3 cm 기준 없음</strong>&gt;6 cm, 윤상연골 하연 하방, 진행성 영상학적 ENE(근육·피부·신경혈관 침범)가 <strong>N3</strong>입니다.</div>
      <div class="trap-box"><strong>4. 타액선암 9판(2026) 대개편</strong>크기·측성·<strong>N3 모두 폐지</strong> → 1–3개 ENE(-)=N1, ≥4개 또는 ENE(+)=N2.</div>
      <div class="trap-box"><strong>5. 외이도암 (Mod. Pittsburgh)</strong><strong>T1N1만 Stage III</strong>이고, <strong>T2N1부터는 즉시 Stage IV</strong>입니다.</div>
    </div>
  `;
  nSummaryRendered = true;
}

function toggleNSummary(forceOpen) {
  const panel = document.getElementById('nSummaryPanel');
  const btn = document.getElementById('nSummaryBtn');
  if (!panel || !btn) return;
  const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : panel.style.display === 'none';
  if (shouldOpen && !nSummaryRendered) renderNSummaryPanel();
  panel.style.display = shouldOpen ? 'block' : 'none';
  btn.classList.toggle('active', shouldOpen);
  btn.textContent = shouldOpen ? 'N 병기 총정리 닫기' : 'N 병기 총정리';
  if (shouldOpen) window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.addEventListener('DOMContentLoaded', () => {
  try {
    const h = window.location.hash;
    const params = new URLSearchParams(window.location.search);
    if (h === '#n-summary' || params.get('open') === 'n') {
      openSite('oral');
      toggleNSummary(true);
      return;
    }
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
