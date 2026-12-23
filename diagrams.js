// Clean inline SVG generators showing anatomical invasion layers (T1->T4) for each ENT cancer
function renderCancerDiagram(id) {
  const wrap = (title, body) => `
    <svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg">
      <rect width="560" height="320" fill="#0f172a" rx="10"/>
      <text x="16" y="24" fill="#94a3b8" font-size="12" font-weight="700">${title}</text>
      ${body}
      <rect x="16" y="286" width="528" height="22" rx="5" fill="#1e293b"/>
      <text x="26" y="301" fill="#4ade80" font-size="10.5" font-weight="700">■ T1</text>
      <text x="76" y="301" fill="#facc15" font-size="10.5" font-weight="700">■ T2</text>
      <text x="126" y="301" fill="#fb923c" font-size="10.5" font-weight="700">■ T3</text>
      <text x="176" y="301" fill="#f87171" font-size="10.5" font-weight="700">■ T4a (절제 가능 진행)</text>
      <text x="336" y="301" fill="#c084fc" font-size="10.5" font-weight="700">■ T4b (초진행/절제불가 경계)</text>
    </svg>`;

  if (id === 'oral') {
    return wrap('구강암: 깊이(DOI) + 피질골 관통 + 저작공간 침범 모식도', `
      <rect x="36" y="52" width="488" height="36" rx="6" fill="#1e3a8a" stroke="#22c55e" stroke-width="2"/>
      <text x="280" y="74" fill="#86efac" font-size="12" text-anchor="middle" font-weight="700">표층 점막 (DOI ≤5 mm &amp; ≤2 cm → T1)</text>
      <rect x="36" y="96" width="488" height="36" rx="6" fill="#334155" stroke="#eab308" stroke-width="2"/>
      <text x="280" y="118" fill="#fef08a" font-size="12" text-anchor="middle" font-weight="700">중간 침윤 (DOI &gt;5~10 mm 또는 2~4 cm → T2)</text>
      <rect x="36" y="140" width="488" height="36" rx="6" fill="#431407" stroke="#f97316" stroke-width="2"/>
      <text x="280" y="162" fill="#fdba74" font-size="12" text-anchor="middle" font-weight="700">심부 침윤 (DOI &gt;10 mm [2~4cm] 또는 &gt;4cm [DOI≤10] → T3)</text>
      <rect x="36" y="184" width="488" height="40" rx="6" fill="#7f1d1d" stroke="#ef4444" stroke-width="2"/>
      <text x="280" y="208" fill="#fecaca" font-size="11.5" text-anchor="middle" font-weight="700">하악/상악 피질골 관통 · 상악동 · 피부 · &gt;4cm &amp; DOI&gt;10mm (T4a)</text>
      <rect x="36" y="232" width="488" height="40" rx="6" fill="#3b0764" stroke="#a855f7" stroke-width="2"/>
      <text x="280" y="256" fill="#e9d5ff" font-size="11.5" text-anchor="middle" font-weight="700">저작공간(Masticator space) · 익돌판 · 두개저 · 내경동맥 감쌈 (T4b)</text>
    `);
  }
  if (id === 'npc') {
    return wrap('비인두암 (9판): 동심원적 해부학 장벽 침범 (Axial)', `
      <rect x="30" y="46" width="500" height="226" rx="14" fill="#7f1d1d" stroke="#ef4444" stroke-width="2"/>
      <text x="280" y="68" fill="#fecaca" font-size="11.5" text-anchor="middle" font-weight="700">T4: 두개내 · 뇌신경(CN) · 하인두 · 안와 · 이하선 · 외측익돌근 전외측면 너머</text>
      <rect x="64" y="80" width="432" height="176" rx="12" fill="#431407" stroke="#f97316" stroke-width="2"/>
      <text x="280" y="102" fill="#fdba74" font-size="11.5" text-anchor="middle" font-weight="700">T3: 두개저 골구조 · 경추 · 익돌판(뼈) · 부비동 침범</text>
      <rect x="104" y="114" width="352" height="126" rx="10" fill="#334155" stroke="#eab308" stroke-width="2"/>
      <text x="280" y="136" fill="#fef08a" font-size="11.5" text-anchor="middle" font-weight="700">T2: 인두곁공간(PPS) · 내/외측익돌근 · 척추전근</text>
      <rect x="156" y="150" width="248" height="72" rx="8" fill="#1e3a8a" stroke="#22c55e" stroke-width="2.5"/>
      <text x="280" y="182" fill="#f8fafc" font-size="12.5" text-anchor="middle" font-weight="800">T1: 비인두 (Rosenmüller fossa)</text>
      <text x="280" y="202" fill="#86efac" font-size="11" text-anchor="middle">± 비강 / 구인두 (PPS 침범 없음)</text>
    `);
  }
  if (id === 'opx_pos' || id === 'opx_neg') {
    const isPos = id === 'opx_pos';
    return wrap(`구인두암 (${isPos ? 'p16+ T4 통합' : 'p16- T4a/T4b 분리'}) 해부학 경계`, `
      <rect x="36" y="54" width="230" height="84" rx="10" fill="#1e3a8a" stroke="#22c55e" stroke-width="2"/>
      <text x="151" y="88" fill="#f8fafc" font-size="12" text-anchor="middle" font-weight="800">편도 / 설근부 / 연구개</text>
      <text x="151" y="108" fill="#86efac" font-size="11" text-anchor="middle">T1(≤2cm) · T2(&gt;2~4cm)</text>
      <rect x="294" y="54" width="230" height="84" rx="10" fill="#431407" stroke="#f97316" stroke-width="2"/>
      <text x="409" y="88" fill="#fdba74" font-size="12" text-anchor="middle" font-weight="800">&gt;4cm 또는 후두개 설측면</text>
      <text x="409" y="108" fill="#fed7aa" font-size="11" text-anchor="middle">T3 (후두 침범 아님 주의!)</text>
      <rect x="36" y="152" width="488" height="52" rx="10" fill="#7f1d1d" stroke="#ef4444" stroke-width="2"/>
      <text x="280" y="182" fill="#fecaca" font-size="11.5" text-anchor="middle" font-weight="700">${isPos ? 'T4: 후두 · 외재설근 · 내측익돌근 · 경구개 · 하악 또는 그 너머' : 'T4a: 후두 · 외재설근 · 내측익돌근 · 경구개 · 하악 침범'}</text>
      <rect x="36" y="216" width="488" height="52" rx="10" fill="${isPos ? '#1e293b' : '#3b0764'}" stroke="${isPos ? '#38bdf8' : '#a855f7'}" stroke-width="2"/>
      <text x="280" y="246" fill="${isPos ? '#bae6fd' : '#e9d5ff'}" font-size="11.5" text-anchor="middle" font-weight="700">${isPos ? 'p16(+) N병기 핵심: cN1(동측≤6) · cN2(양/반대≤6) · cN3(>6) | pN1(≤4개) · pN2(≥5개)' : 'T4b: 외측익돌근 · 익돌판 · 측방 비인두 · 두개저 · 경동맥 감쌈'}</text>
    `);
  }
  if (id === 'hypo') {
    return wrap('하인두암: 아부위 확장 → 편측후두 고정(T3) → 연골/식도근(T4a)', `
      <rect x="36" y="52" width="236" height="62" rx="8" fill="#1e3a8a" stroke="#22c55e" stroke-width="2"/>
      <text x="154" y="80" fill="#86efac" font-size="11.5" text-anchor="middle" font-weight="700">T1: 1개 아부위 &amp; ≤2 cm</text>
      <text x="154" y="98" fill="#cbd5e1" font-size="10.5" text-anchor="middle">(Pyriform / Postcricoid / Post.wall)</text>
      <rect x="288" y="52" width="236" height="62" rx="8" fill="#334155" stroke="#eab308" stroke-width="2"/>
      <text x="406" y="80" fill="#fef08a" font-size="11.5" text-anchor="middle" font-weight="700">T2: &gt;1개 아부위 또는 2~4 cm</text>
      <text x="406" y="98" fill="#cbd5e1" font-size="10.5" text-anchor="middle">(편측 후두 고정 없음)</text>
      <rect x="36" y="124" width="488" height="44" rx="8" fill="#431407" stroke="#f97316" stroke-width="2"/>
      <text x="280" y="150" fill="#fdba74" font-size="11.5" text-anchor="middle" font-weight="700">T3: &gt;4 cm · 편측 후두 고정(hemilarynx fixation) · 식도 점막 침범</text>
      <rect x="36" y="176" width="488" height="44" rx="8" fill="#7f1d1d" stroke="#ef4444" stroke-width="2"/>
      <text x="280" y="202" fill="#fecaca" font-size="11.5" text-anchor="middle" font-weight="700">T4a: 갑상/윤상연골 · 설골 · 갑상선 · 식도 근육층 · 중심구획 연부조직</text>
      <rect x="36" y="228" width="488" height="44" rx="8" fill="#3b0764" stroke="#a855f7" stroke-width="2"/>
      <text x="280" y="254" fill="#e9d5ff" font-size="11.5" text-anchor="middle" font-weight="700">T4b: 척추전근막 · 경동맥 감쌈 · 종격동 구조물</text>
    `);
  }
  if (id === 'larynx') {
    return wrap('후두암: 성대 운동성 + 갑상연골 내/외측 피질 장벽', `
      <rect x="44" y="52" width="472" height="48" rx="8" fill="#1e3a8a" stroke="#22c55e" stroke-width="2"/>
      <text x="280" y="80" fill="#86efac" font-size="12" text-anchor="middle" font-weight="700">T1 (성대 운동 정상, 아부위 국한) → T2 (인접 확장 ± 성대 운동 제한)</text>
      <rect x="44" y="110" width="472" height="54" rx="8" fill="#431407" stroke="#f97316" stroke-width="2"/>
      <text x="280" y="135" fill="#fdba74" font-size="12" text-anchor="middle" font-weight="800">T3: 성대 고정(Fixation) · 성문주위강 · 후두개전강 · 갑상연골 내측피질</text>
      <text x="280" y="153" fill="#fed7aa" font-size="10.5" text-anchor="middle">후두 내 국한 (기능 보존 치료[CCRT] 고려 경계)</text>
      <line x1="36" y1="173" x2="524" y2="173" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="6,4"/>
      <rect x="44" y="182" width="472" height="44" rx="8" fill="#7f1d1d" stroke="#ef4444" stroke-width="2"/>
      <text x="280" y="208" fill="#fecaca" font-size="11.5" text-anchor="middle" font-weight="700">T4a: 갑상연골 외측피질 관통 · 기관 · 피대근 · 갑상선 · 식도 (후두전절제)</text>
      <rect x="44" y="234" width="472" height="40" rx="8" fill="#3b0764" stroke="#a855f7" stroke-width="2"/>
      <text x="280" y="258" fill="#e9d5ff" font-size="11.5" text-anchor="middle" font-weight="700">T4b: 척추전공간 · 경동맥 감쌈 · 종격동</text>
    `);
  }
  if (id === 'sinus') {
    return wrap('비강·부비동암: 골벽·안와·두개저 단계적 침범', `
      <rect x="36" y="52" width="236" height="58" rx="8" fill="#1e3a8a" stroke="#22c55e" stroke-width="2"/>
      <text x="154" y="80" fill="#86efac" font-size="11.5" text-anchor="middle" font-weight="700">T1: 상악동 점막 / 비강 1아부위</text>
      <text x="154" y="98" fill="#cbd5e1" font-size="10.5" text-anchor="middle">(상악동은 골미란 없음)</text>
      <rect x="288" y="52" width="236" height="58" rx="8" fill="#334155" stroke="#eab308" stroke-width="2"/>
      <text x="406" y="80" fill="#fef08a" font-size="11.5" text-anchor="middle" font-weight="700">T2: 상악동 골미란 / 비강 2아부위</text>
      <text x="406" y="98" fill="#cbd5e1" font-size="10.5" text-anchor="middle">(상악동 후벽·익돌판 제외)</text>
      <rect x="36" y="120" width="488" height="46" rx="8" fill="#431407" stroke="#f97316" stroke-width="2"/>
      <text x="280" y="147" fill="#fdba74" font-size="11.5" text-anchor="middle" font-weight="700">T3: 안와저·내벽 · 상악동 후벽/익돌와 · 사상판(비강/사골동 기준)</text>
      <rect x="36" y="174" width="488" height="46" rx="8" fill="#7f1d1d" stroke="#ef4444" stroke-width="2"/>
      <text x="280" y="201" fill="#fecaca" font-size="11.5" text-anchor="middle" font-weight="700">T4a: 전안와 내용물 · 피부 · 익돌판 · 접형/전두동 · 사상판(상악동)</text>
      <rect x="36" y="228" width="488" height="44" rx="8" fill="#3b0764" stroke="#a855f7" stroke-width="2"/>
      <text x="280" y="254" fill="#e9d5ff" font-size="11.5" text-anchor="middle" font-weight="700">T4b: 안와첨(Orbital apex) · 경막 · 뇌 · 중두개와 · V2외 CN · 사대</text>
    `);
  }
  if (id === 'salivary') {
    return wrap('주타액선암: 실질내 크기(2/4cm) → 실질외 침범(T3) → 안면신경(T4a)', `
      <rect x="36" y="54" width="488" height="46" rx="8" fill="#1e3a8a" stroke="#22c55e" stroke-width="2"/>
      <text x="280" y="81" fill="#86efac" font-size="12" text-anchor="middle" font-weight="700">T1 (≤2 cm) · T2 (&gt;2~4 cm): 타액선 실질 내 국한 (실질외 침범 없음)</text>
      <rect x="36" y="110" width="488" height="48" rx="8" fill="#431407" stroke="#f97316" stroke-width="2"/>
      <text x="280" y="138" fill="#fdba74" font-size="12" text-anchor="middle" font-weight="700">T3: &gt;4 cm 및/또는 임상적·육안적 실질외 침범 (Extraparenchymal ext.)</text>
      <rect x="36" y="168" width="488" height="48" rx="8" fill="#7f1d1d" stroke="#ef4444" stroke-width="2"/>
      <text x="280" y="196" fill="#fecaca" font-size="12" text-anchor="middle" font-weight="700">T4a: 안면신경(CN VII) · 피부 · 하악골 · 외이도 침범</text>
      <rect x="36" y="226" width="488" height="46" rx="8" fill="#3b0764" stroke="#a855f7" stroke-width="2"/>
      <text x="280" y="253" fill="#e9d5ff" font-size="12" text-anchor="middle" font-weight="700">T4b: 두개저 · 익돌판 침범 · 경동맥 감쌈</text>
    `);
  }
  if (id === 'melanoma') {
    return wrap('점막 흑색종: T1/T2 없이 T3부터 시작하는 공격적 침범 구조', `
      <rect x="36" y="56" width="488" height="46" rx="8" fill="#1e293b" stroke="#64748b" stroke-dasharray="6,4"/>
      <text x="280" y="83" fill="#94a3b8" font-size="12" text-anchor="middle" font-weight="700">T1 / T2 없음 (얇아도 혈행성 전이 위험이 높아 제외됨)</text>
      <rect x="36" y="112" width="488" height="50" rx="8" fill="#431407" stroke="#f97316" stroke-width="2"/>
      <text x="280" y="141" fill="#fdba74" font-size="12" text-anchor="middle" font-weight="800">T3: 점막 및 직하부 연부조직 국한 (크기·두께 무관)</text>
      <rect x="36" y="172" width="488" height="48" rx="8" fill="#7f1d1d" stroke="#ef4444" stroke-width="2"/>
      <text x="280" y="200" fill="#fecaca" font-size="12" text-anchor="middle" font-weight="700">T4a: 심부 연부조직 · 연골 · 골 · 상부 피부 침범</text>
      <rect x="36" y="230" width="488" height="44" rx="8" fill="#3b0764" stroke="#a855f7" stroke-width="2"/>
      <text x="280" y="256" fill="#e9d5ff" font-size="11.5" text-anchor="middle" font-weight="700">T4b: 뇌 · 경막 · 두개저 · 하위 CN(IX-XII) · 저작공간 · 경동맥 · 종격동</text>
    `);
  }
  // thyroid
  return wrap('갑상선암: 육안적 피대근(T3b) · 주요기관(T4a) · 중심/측경부(N1a/N1b)', `
    <rect x="36" y="52" width="488" height="44" rx="8" fill="#1e3a8a" stroke="#22c55e" stroke-width="2"/>
    <text x="280" y="78" fill="#86efac" font-size="11.5" text-anchor="middle" font-weight="700">갑상선 내 국한: T1 (≤2 cm) · T2 (&gt;2~4 cm) · T3a (&gt;4 cm)</text>
    <rect x="36" y="104" width="488" height="44" rx="8" fill="#431407" stroke="#f97316" stroke-width="2"/>
    <text x="280" y="130" fill="#fdba74" font-size="11.5" text-anchor="middle" font-weight="700">T3b: 크기 무관, 육안적 피대근(Gross strap muscles) 침범 (현미경적 ETE 제외)</text>
    <rect x="36" y="156" width="488" height="46" rx="8" fill="#7f1d1d" stroke="#ef4444" stroke-width="2"/>
    <text x="280" y="183" fill="#fecaca" font-size="11.5" text-anchor="middle" font-weight="700">T4a: 피하 · 후두 · 기관 · 식도 · 반회후두신경(RLN) 침범</text>
    <rect x="36" y="210" width="488" height="60" rx="8" fill="#3b0764" stroke="#a855f7" stroke-width="2"/>
    <text x="280" y="234" fill="#e9d5ff" font-size="11.5" text-anchor="middle" font-weight="700">T4b: 척추전근막 · 경동맥/종격동 혈관 감쌈</text>
    <text x="280" y="254" fill="#bae6fd" font-size="11" text-anchor="middle" font-weight="700">N1a: 중심경부(Level VI/VII) | N1b: 측경부(I–V)·인두후 LN</text>
  `);
}
