// Verified against local NCCN H&N v1.2026 PDF (ST-1 to ST-19), publicly verified NCCN 2026 (v2.2026/v3.2026) updates & AJCC 8th/9th ed. (effective 2026-01-01)
const ENT_CANCERS = [
  {
    id: 'oral',
    name: '구강암',
    en: 'Oral Cavity & Mucosal Lip',
    edition: 'AJCC 8판',
    summaryAxis: {
      tRule: '크기(2/4cm) + DOI(5/10mm) + 피질골/저작공간',
      nRule: '표준 두경부 (cN/pN, ENE → N3b)',
      stageIV: 'IVA(T4a·N2), IVB(T4b·N3), IVC(M1)',
      txParadigm: '수술 우선 + 병리 위험인자 기반 PORT/CCRT'
    },
    logic: [
      '구강은 점막 표면 크기보다 심부 침윤 깊이(DOI)가 림프관·혈관·신경 접근성과 경부 림프절 잠재 전이율을 결정하므로, 8판부터 크기(2/4cm)에 DOI(5/10mm)를 결합해 T1~T4a를 결정합니다.',
      '하악/상악 치조골의 단순 표층 미란(superficial erosion)만으로는 T4a가 아니며, 피질골(cortical bone) 관통 또는 안면 피부·상악동 침범 시에만 T4a로 올립니다.',
      '구강은 수술적 접근이 용이하고, 하악골에 인접해 있어 근치적 방사선치료 시 골괴사(ORN) 위험이 높으므로 수술이 1차 표준입니다.'
    ],
    tTable: [
      ['T1', '≤2 cm 이면서 DOI ≤5 mm'],
      ['T2', '≤2 cm 이면서 DOI >5 mm, 또는 >2~≤4 cm 이면서 DOI ≤10 mm'],
      ['T3', '>2~≤4 cm 이면서 DOI >10 mm, 또는 >4 cm 이면서 DOI ≤10 mm'],
      ['T4a', '>4 cm 이면서 DOI >10 mm, 또는 인접 구조물 침범(하악/상악 피질골 관통, 상악동, 안면 피부) — 단순 치조골 표층 미란 제외'],
      ['T4b', '저작공간(masticator space), 익돌판(pterygoid plates), 두개저 침범 및/또는 내경동맥(ICA) 감쌈']
    ],
    nNote: '표준 두경부 cN/pN 체계 적용. 구강암은 NCCN 2026 기준 일상적 p16/HPV 검사를 권장하지 않습니다(구인두·비부비동 외 비권장). cN: 동측 단일 ≤3cm(N1), >3~6cm/다발/양측 ≤6cm(N2a/b/c), >6cm(N3a) 또는 명확한 임상적 ENE(N3b). pN에서는 단일 동측 ≤3cm ENE(+)가 pN2a, >3cm 또는 다발/반대측 ENE(+)가 pN3b.',
    stageTable: [
      ['Stage I', 'T1 N0 M0'],
      ['Stage II', 'T2 N0 M0'],
      ['Stage III', 'T3 N0 M0, 또는 T1–T3 N1 M0'],
      ['Stage IVA', 'T1–T3 N2 M0, 또는 T4a N0–N2 M0'],
      ['Stage IVB', 'Any T N3 M0, 또는 T4b Any N M0'],
      ['Stage IVC', 'Any T Any N M1']
    ],
    txTable: [
      ['조기 (T1–2, N0)', '원발부위 절제 ± 경부절제(DOI·위치 기반) 또는 SLN 생검 (구순 점막 T1–3 N0는 경부절제 대체로 불필요) / 대안: 근치적 RT'],
      ['국소진행 (T3 N0, T1–3 N+, T4a)', '수술 우선(원발 절제 + 동측/양측 경부절제) [NCCN 2026: PD-L1 CPS≥1이면 KEYNOTE-689 주술기 pembrolizumab 고려] → ENE/절제연 양성 시 CCRT(Cat 1), 기타 위험인자 시 PORT (≤6주 이내 시작 권장)'],
      ['절제불가 / T4b / M1', '동시항암방사선요법(CCRT) 또는 유도항암/전신치료(Cisplatin 기반 또는 Pembrolizumab 기반)']
    ],
    traps: [
      { title: 'DOI vs Tumor Thickness', desc: 'DOI는 정상 기저막 수평선에서 침윤 최심부까지의 수직 거리로, 외장성(exophytic) 종양의 두께와 다릅니다.' },
      { title: '잇몸암 치조골 미란', desc: '치은(gingiva) 원발암의 단순 표층 골미란/치조와 침범만으로는 T4a가 아닙니다.' }
    ],
    calc: {
      extraLabel: '침범 깊이 / 특수 소견',
      extras: [
        { id: 'std', label: '표준 (크기/층위 기준)' },
        { id: 'doi_gt10', label: 'DOI > 10 mm (T3 이상 승급 확인)' },
        { id: 'ene_pos', label: 'ENE(+) 동반 (N3b 승급)' }
      ],
      compute: (T, N, M, ex) => {
        let effN = ex === 'ene_pos' && N !== 'N0' ? 'N3' : N;
        if (M !== 'M0') return { st: 'Stage IVC', tx: '전신항암/면역치료 (Pembrolizumab ± Platinum/5-FU) 또는 완화적 RT' };
        if (T === 'T4b' || effN === 'N3') return { st: 'Stage IVB', tx: '절제불가 시 CCRT(Cat 1) 또는 전신치료; 절제 가능 N3는 수술 + 보조 CCRT' };
        if (T === 'T4a' || effN === 'N2') return { st: 'Stage IVA', tx: '수술(원발 절제 + 경부절제) 우선 → ENE/절제연 양성 시 보조 CCRT(Cat 1), 기타 위험인자 시 PORT' };
        if (T === 'T3' || effN === 'N1') return { st: 'Stage III', tx: '수술(원발 절제 + 경부절제) 우선 → 병리 위험인자에 따라 PORT 또는 보조 CCRT' };
        if (T === 'T2') return { st: 'Stage II', tx: '원발 절제 ± 예방적 경부절제(DOI 따라 결정) 또는 SLN 생검' };
        return { st: 'Stage I', tx: '원발 절제 ± 경부절제(DOI >3~4mm 시 고려) 또는 근치적 RT' };
      }
    }
  },
  {
    id: 'npc',
    name: '비인두암',
    en: 'Nasopharynx (AJCC 9판)',
    edition: 'AJCC 9판 (2021)',
    summaryAxis: {
      tRule: '해부학 층위 (비강/구인두 → PPS/익돌근 → 골/부비동 → 두개내/CN/하인두)',
      nRule: '인두후 LN 양측도 N1 / 윤상연골 하연 / >6cm / adv rENE(N3)',
      stageIV: 'Stage IV는 M1 전용 (IVA=M1a ≤3부위, IVB=M1b >3부위)',
      txParadigm: '비수술적 치료(IMRT 단독 · CCRT · 유도항암→CCRT)'
    },
    logic: [
      '비인두는 두개저 바로 아래 깊은 공간으로 수술적 R0 절제가 해부학적으로 어렵고, 반면 방사선·항암 감수성이 매우 높아 크기(cm)가 아니라 인접 해부학 장벽(인두곁공간 → 골/부비동 → 두개내/뇌신경) 순으로 T를 나눕니다.',
      '인두후 림프절(retropharyngeal LN)은 비인두의 1차 배액 경로이므로 양측 전이라도 N1로 분류하며, 9판에서는 예후가 극도로 나쁜 진행성 영상학적 ENE(근육·피부·신경혈관 침범)를 N3에 새로 포함했습니다.',
      '비전이성(M0) 환자는 T4나 N3라도 완치율이 높아 9판에서 Stage III로 통합되었고, Stage IV는 오직 원격전이(M1a ≤3개 부위 vs M1b >3개 부위)에만 부여됩니다.'
    ],
    tTable: [
      ['T0', '원발종양 미확인, EBV(+) 경부 림프절 전이'],
      ['T1', '비인두 국한, 또는 인두곁공간(PPS) 침범 없이 구인두 및/또는 비강 침범'],
      ['T2', '인두곁공간(PPS) 침범 및/또는 인접 연부조직(내측·외측익돌근, 척추전근) 침범'],
      ['T3', '두개저 골구조, 경추, 익돌구조(뼈), 및/또는 부비동(paranasal sinuses)의 명확한 골침범'],
      ['T4', '두개내 침범, 뇌신경(CN) 침범, 하인두, 안와, 이하선, 및/또는 외측익돌근 전외측면 너머 광범위 연부조직 침범']
    ],
    nNote: 'N1: 편측 경부 LN 또는 편/양측 인두후 LN (≤6cm, 윤상연골 하연 상방, adv rENE 없음). N2: 양측 경부 LN (≤6cm, 윤상연골 하연 상방, adv rENE 없음). N3: >6cm, 윤상연골 하연 하방 침범, 또는 인접 근육·피부·신경혈관 침범 동반 advanced rENE.',
    stageTable: [
      ['Stage IA', 'T1–T2, N0, M0 (8판: T1N0=I, T2N0=II)'],
      ['Stage IB', 'T0–T2, N1, M0 (8판: II)'],
      ['Stage II', 'T0–T2 N2 M0 또는 T3 N0–N2 M0 (8판: III)'],
      ['Stage III', 'T4 Any N M0 또는 Any T N3 M0 (8판: IVA)'],
      ['Stage IVA', 'Any T Any N M1a (≤3개 부위, 9판 신설)'],
      ['Stage IVB', 'Any T Any N M1b (>3개 부위, 9판 신설)']
    ],
    txTable: [
      ['T1, N0, M0', 'Definitive RT 단독 (IMRT, High-risk 70–70.2 Gy; 예방적 경부 Level 7A/B, II, III, VA)'],
      ['T2, N0, M0', 'Definitive RT ± Concurrent systemic therapy (고위험인자: bulky tumor, high serum EBV DNA 시)'],
      ['T0–2 N1 / T3 N0 (M0)', 'CCRT (고위험인자 시 유도 또는 보조 항암 고려)'],
      ['T3 N1–3 / T4 / T0–2 N2–3 (M0)', 'Induction chemo → CCRT (Preferred, Cat 1: Cisplatin/Gemcitabine 또는 Dose-adjusted TPF) 또는 CCRT → Adjuvant chemo'],
      ['M1 (Oligometastatic / Widely)', 'Oligo(PS 0–1): 유도항암→원발·전이 RT / Widely(PS 0–2): Cisplatin/Gemcitabine + Toripalimab-tpzi (Cat 1 preferred)']
    ],
    traps: [
      { title: '외측익돌근 vs 전외측면 너머', desc: '외측익돌근 자체 침범은 T2이지만, 외측익돌근의 전외측면(anterolateral surface)을 넘어가면 T4입니다.' },
      { title: '익돌근(T2) vs 익돌판(T3)', desc: '근육 침범은 T2, 익돌판(pterygoid structures) 골침범은 T3입니다.' }
    ],
    calc: {
      extraLabel: '고위험 인자 (Bulky / High EBV DNA)',
      extras: [
        { id: 'std', label: '표준 (Standard)' },
        { id: 'high_risk', label: '고위험 (Bulky tumor / High serum EBV DNA)' }
      ],
      compute: (T, N, M, ex) => {
        if (M === 'M1a') return { st: 'Stage IVA (8판 IVB)', tx: 'Induction chemo → 원발·림프절·소수전이 RT 또는 Cisplatin/RT 또는 Maintenance Capecitabine' };
        if (M === 'M1b') return { st: 'Stage IVB (8판 IVB)', tx: 'Cisplatin/Gemcitabine + Toripalimab-tpzi (Cat 1 preferred); CR/near CR 시 원발 RT 고려' };
        if (T === 'T4' || N === 'N3') return { st: 'Stage III (8판 IVA)', tx: 'Induction chemo (Cis/Gem 또는 TPF) → CCRT (Preferred, Cat 1)' };
        if (N === 'N2' || T === 'T3') {
          if (T === 'T3' && N === 'N0') return { st: 'Stage II (8판 III)', tx: ex === 'high_risk' ? 'CCRT + 유도 또는 보조 항암 고려' : 'CCRT (Cisplatin + IMRT 70–70.2 Gy)' };
          return { st: 'Stage II (8판 III)', tx: 'Induction chemo (Cis/Gem 또는 TPF) → CCRT (Preferred, Cat 1)' };
        }
        if (N === 'N1') return { st: 'Stage IB (8판 II)', tx: ex === 'high_risk' ? 'CCRT + 유도 또는 보조 항암 고려' : 'CCRT (Cisplatin + IMRT)' };
        if (T === 'T2') return { st: 'Stage IA (8판 II)', tx: ex === 'high_risk' ? 'Definitive RT + Concurrent systemic therapy 고려' : 'Definitive RT 단독 (IMRT)' };
        return { st: 'Stage IA (8판 I)', tx: 'Definitive RT 단독 (IMRT, Level 7A/B, II, III, VA 예방조사)' };
      }
    }
  },
  {
    id: 'opx_pos',
    name: '구인두암 p16(+)',
    en: 'Oropharynx HPV-mediated (p16+)',
    edition: 'AJCC 9판 (2026)',
    summaryAxis: {
      tRule: '크기(2/4cm) + 후두개 설측면(T3) + 인접침범(후두·외재설근·내측익돌근·경구개·하악)',
      nRule: 'cN(동측/양측·6cm + iENE 1단계 상향) / pN(pN1a·b, pN2, pN3 — pENE 반영)',
      stageIV: 'Stage IV는 M1 전용 (비전이성 M0는 최대 Stage III)',
      txParadigm: '수술(TORS+경부절제) 또는 RT/CCRT — p16+/HPV+ 일치 확인 & PORT ≤6주'
    },
    logic: [
      '2026년 1월 발효된 AJCC 9판에서는 기존 8판에서 지나치게 많은 환자가 N1/Stage I에 몰리던 불균형을 해소하기 위해 영상학적·임상적 ENE(iENE/cENE)와 병리적 ENE(pENE)를 정식으로 N 병기에 통합했습니다.',
      '임상적 cN은 기존 기준(동측 ≤6=cN1, 양/반대 ≤6=cN2, >6=cN3)에 명확한 iENE/cENE가 있으면 1단계 상향(cN1→cN2, cN2→cN3)합니다.',
      '병리적 pN은 개수와 pENE를 결합해 pN1a(1개, pENE-), pN1b(2–4개, pENE-), pN2(>4개 pENE- 또는 1–4개 pENE+), pN3(>4개 AND pENE+)로 세분화하며, Stage IV는 여전히 M1 전용입니다.'
    ],
    tTable: [
      ['T0', '원발종양 미확인 (p16+/HPV+ 경부 림프절 전이)'],
      ['T1', '≤2 cm'],
      ['T2', '>2 cm ~ ≤4 cm'],
      ['T3', '>4 cm 또는 후두개 설측면(lingual surface of epiglottis) 침범'],
      ['T4', '후두, 외재설근, 내측익돌근, 경구개, 하악골 또는 그 너머 침범 (T4a/T4b 세분화 없음)']
    ],
    nNote: 'AJCC 9판(2026) 핵심 변경: cN은 명확한 iENE/cENE 동반 시 1단계 상향(8판 N1→cN2, N2→cN3). pN은 pN1a(1개, ENE-) / pN1b(2–4개, ENE-) / pN2(>4개 ENE- 또는 1–4개 ENE+) / pN3(>4개 AND ENE+). ※p16+와 HPV+ 일치성을 확인하세요(NCCN 2026: p16+는 70% cutoff; 구인두 외 부위 일상 검사 비권장).',
    stageTable: [
      ['Stage I', 'Clinical: T0–2 N0–1 M0 | Pathological (v9): T0–2 pN0–1a/b M0'],
      ['Stage II', 'Clinical: T0–2 N2 M0, T3 N0–2 M0 | Pathological (v9): T0–2 pN2–3 M0, T3 pN0–2 M0'],
      ['Stage III', 'Clinical: T0–3 N3 M0, T4 Any N M0 | Pathological (v9): T3 pN3 M0, T4 pN0–3 M0'],
      ['Stage IV', 'Clinical & Pathological 모두: Any T Any N M1 전용']
    ],
    txTable: [
      ['T1–2, N0 / 단일 N1 ≤3cm', '원발 절제(TORS 등) + 경부절제 또는 근치적 RT 단독 (단일 모달리티 선호; N1은 CCRT Cat 2B)'],
      ['T0–2 N1(>3cm/다발), N2, T3 N0–2', 'CCRT 선호 또는 수술(원발+경부절제) — 고정/matted LN이나 명백한 iENE 시 수술 비권장, CCRT 선호'],
      ['수술 후 보조치료 (PORT ≤6주)', 'ENE/절제연 양성 시 보조 CCRT; ECOG 3311 중간위험군(≤4개, ≤6cm, ENE≤1mm)은 50 Gy 감량 RT 고려(Cat 2B)']
    ],
    traps: [
      { title: 'AJCC 8판 → 9판 pN 신설 변화', desc: '8판에는 pN3가 없었으나 9판(2026)에서는 >4개 AND pENE(+)가 pN3로 신설되고 pN1이 pN1a(1개)/pN1b(2–4개)로 나뉘었습니다.' },
      { title: 'cN의 iENE 1단계 상향', desc: 'AJCC 9판 임상 병기에서 명확한 영상학적 피막외침범(iENE)이 있으면 cN1→cN2, cN2→cN3로 한 단계 올라갑니다.' }
    ],
    calc: {
      extraLabel: '병기 판정 기준 (AJCC 9판)',
      extras: [
        { id: 'clin', label: '임상적 cTNM (iENE 없음)' },
        { id: 'clin_iene', label: '임상적 cTNM (명확한 iENE+ → 1단계↑)' },
        { id: 'path_n1', label: '병리적 pTNM: pN1a/b (1–4개, ENE-)' },
        { id: 'path_n2', label: '병리적 pTNM: pN2 (>4개 ENE- 또는 1–4개 ENE+)' },
        { id: 'path_n3', label: '병리적 pTNM: pN3 (>4개 AND ENE+)' }
      ],
      compute: (T, N, M, ex) => {
        if (M !== 'M0') return { st: 'Stage IV', tx: '전신항암/면역치료 (Pembrolizumab ± Platinum/5-FU)' };
        if (ex === 'clin' || ex === 'clin_iene') {
          let effN = N;
          if (ex === 'clin_iene') {
            if (N === 'N1') effN = 'N2';
            else if (N === 'N2') effN = 'N3';
          }
          let st = 'Stage I';
          if (T === 'T4' || effN === 'N3') st = 'Stage III';
          else if (T === 'T3' || effN === 'N2') st = 'Stage II';
          let tx = '수술(TORS+경부절제) 또는 근치적 RT';
          if (T === 'T3' || T === 'T4' || effN === 'N2' || effN === 'N3' || ex === 'clin_iene') tx = 'CCRT 선호 (iENE+/matted LN 시 수술 비권장; PORT ≤6주)';
          return { st: `Clinical v9 ${st} (c${effN})`, tx };
        }
        const pN = N === 'N0' ? 'pN0' : (ex === 'path_n3' ? 'pN3' : (ex === 'path_n2' ? 'pN2' : 'pN1a/b'));
        let st = 'Stage I';
        if (T === 'T4' || (T === 'T3' && pN === 'pN3')) st = 'Stage III';
        else if (T === 'T3' || pN === 'pN2' || pN === 'pN3') st = 'Stage II';
        return { st: `Pathological v9 ${st} (${pN})`, tx: 'ENE/절제연 양성 시 보조 CCRT(≤6주 이내 시작); 저위험군/ECOG 3311은 50 Gy 감량 RT 고려(Cat 2B)' };
      }
    }
  },
  {
    id: 'opx_neg',
    name: '구인두암 p16(-)',
    en: 'Oropharynx Non-HPV (p16-)',
    edition: 'AJCC 8판',
    summaryAxis: {
      tRule: '크기(2/4cm) + 인접침범(T4a 후두·외재설근 / T4b 외측익돌근·두개저)',
      nRule: '표준 두경부 (cN/pN, ENE → N3b)',
      stageIV: 'IVA(T4a·N2), IVB(T4b·N3), IVC(M1)',
      txParadigm: '조기 수술 또는 RT / 진행기 CCRT 또는 수술+PORT'
    },
    logic: [
      '흡연·음주와 관련된 p16(-) 구인두암은 생물학적 공격성이 높고 치료 저항성이 커서 p16(+)와 달리 표준 두경부 N 병기(3/6cm, ENE → N3b)와 Stage IVA/IVB/IVC를 그대로 유지합니다.',
      'T4를 절제 가능성을 고려한 중등도 진행(T4a: 후두·외재설근·내측익돌근·경구개·하악)과 고도 진행(T4b: 외측익돌근·익돌판·측방 비인두·두개저·경동맥)으로 명확히 나눕니다.',
      '후두개 설측면(lingual surface of epiglottis) 점막 침범은 후두 침범(T4a)이 아니라 T3로 간주하는 것이 해부학적 핵심입니다.'
    ],
    tTable: [
      ['T1', '≤2 cm'],
      ['T2', '>2 cm ~ ≤4 cm'],
      ['T3', '>4 cm 또는 후두개 설측면(lingual surface of epiglottis) 침범'],
      ['T4a', '후두, 외재설근, 내측익돌근, 경구개, 또는 하악골 침범'],
      ['T4b', '외측익돌근, 익돌판, 측방 비인두, 두개저 침범 또는 경동맥 감쌈']
    ],
    nNote: '표준 두경부 cN/pN 체계 적용 (cN3b = 임상적 ENE; pN3b = >3cm 단일 또는 다발/반대측 ENE+).',
    stageTable: [
      ['Stage I / II', 'T1 N0 M0 (I) / T2 N0 M0 (II)'],
      ['Stage III', 'T3 N0 M0 또는 T1–3 N1 M0'],
      ['Stage IVA', 'T1–3 N2 M0 또는 T4a N0–2 M0'],
      ['Stage IVB', 'T4b Any N M0 또는 Any T N3 M0'],
      ['Stage IVC', 'Any T Any N M1']
    ],
    txTable: [
      ['T1–2, N0–1', '수술(원발+경부절제) 또는 근치적 RT (N1은 CCRT Cat 2B)'],
      ['T3–4a, N0–1 또는 T1–4a, N2–3', 'CCRT 또는 수술(원발+경부절제; PD-L1 CPS≥1이면 KEYNOTE-689 주술기 pembrolizumab 고려) → 위험인자 시 PORT(≤6주 이내)/보조 CCRT'],
      ['T4b / M1', '동시항암방사선요법(CCRT) 또는 전신치료(Pembrolizumab 기반)']
    ],
    traps: [
      { title: '설근부암의 후두개 설측면 침범', desc: '후두개 설측면 점막 확장은 후두 침범(T4a)이 아니라 T3입니다.' },
      { title: '내측익돌근(T4a) vs 외측익돌근(T4b)', desc: 'p16(-) 구인두암에서는 내측익돌근 침범은 T4a, 외측익돌근 침범은 T4b로 나뉩니다.' }
    ],
    calc: {
      extraLabel: 'ENE 여부',
      extras: [
        { id: 'std', label: 'ENE(-)' },
        { id: 'ene_pos', label: 'ENE(+) (N3b 승급)' }
      ],
      compute: (T, N, M, ex) => {
        const effN = ex === 'ene_pos' && N !== 'N0' ? 'N3' : N;
        if (M !== 'M0') return { st: 'Stage IVC', tx: '전신항암/면역치료 (Pembrolizumab ± Platinum/5-FU)' };
        if (T === 'T4b' || effN === 'N3') return { st: 'Stage IVB', tx: 'CCRT 또는 전신치료 (절제 가능 N3는 수술+보조 CCRT)' };
        if (T === 'T4a' || effN === 'N2') return { st: 'Stage IVA', tx: 'CCRT 또는 수술(원발+경부절제) 후 위험인자에 따라 PORT/보조 CCRT' };
        if (T === 'T3' || effN === 'N1') return { st: 'Stage III', tx: 'CCRT 또는 수술(원발+경부절제) 후 보조치료' };
        if (T === 'T2') return { st: 'Stage II', tx: '수술(원발+경부절제) 또는 근치적 RT' };
        return { st: 'Stage I', tx: '수술(원발+경부절제) 또는 근치적 RT' };
      }
    }
  },
  {
    id: 'hypo',
    name: '하인두암',
    en: 'Hypopharynx',
    edition: 'AJCC 8판',
    summaryAxis: {
      tRule: '크기(2/4cm) + 아부위 수 + 편측후두 고정(T3) + 연골/식도근(T4a)',
      nRule: '표준 두경부 (cN/pN, ENE → N3b)',
      stageIV: 'IVA(T4a·N2), IVB(T4b·N3), IVC(M1)',
      txParadigm: '조기 보존수술/RT · 진행기 후두보존(유도항암/CCRT) vs 후두인두전절제'
    },
    logic: [
      '하인두는 점막하 침윤(submucosal spread)이 빠르고 림프관 분포가 풍부해, 크기(2/4cm)뿐 아니라 침범한 아부위(pyriform sinus, postcricoid, posterior wall)의 개수(1개 vs >1개)를 T1/T2 구분에 반영합니다.',
      '편측 후두 고정(hemilarynx fixation)이나 식도 점막 침범은 심부 근육/신경 침범을 의미하므로 T3로 올리고, 연골(갑상/윤상)·설골·갑상선·식도근 침범 시 T4a가 됩니다.',
      '진단 시 이미 진행된 경우가 많아, 후두 기능을 보존할 수 있는지(유도항암 후 반응평가 → CR/PR 시 RT, <PR 시 수술; 또는 CCRT)가 치료 선택의 핵심입니다.'
    ],
    tTable: [
      ['T1', '하인두 1개 아부위에 국한되면서 ≤2 cm'],
      ['T2', '>1개 아부위 또는 인접 부위 침범, 또는 >2~≤4 cm (편측 후두 고정 없음)'],
      ['T3', '>4 cm, 또는 편측 후두 고정(fixation of hemilarynx), 또는 식도 점막(esophageal mucosa) 침범'],
      ['T4a', '갑상/윤상연골, 설골, 갑상선, 식도근(esophageal muscle) 또는 중심구획 연부조직(피대근·피하지방) 침범'],
      ['T4b', '척추전근막(prevertebral fascia), 경동맥 감쌈, 또는 종격동 구조물 침범']
    ],
    nNote: '표준 두경부 cN/pN 체계 적용. 하인두암은 진단 시 경부 림프절 전이율이 매우 높고, 식도/후두 인접성 때문에 중심경부(pretracheal/paratracheal) 및 갑상선 절제 고려가 필요합니다.',
    stageTable: [
      ['Stage I / II', 'T1 N0 M0 (I) / T2 N0 M0 (II)'],
      ['Stage III', 'T3 N0 M0 또는 T1–3 N1 M0'],
      ['Stage IVA', 'T1–3 N2 M0 또는 T4a N0–2 M0'],
      ['Stage IVB', 'T4b Any N M0 또는 Any T N3 M0'],
      ['Stage IVC', 'Any T Any N M1']
    ],
    txTable: [
      ['T1 N0, 일부 T2 N0', '근치적 RT 또는 후두보존 부분인두후두절제술 + 경부절제'],
      ['T2–3 N0–3 (전절제 필요 시), T1 N+', '유도항암(반응평가 후 CR→RT Cat 1, <PR→수술) 또는 CCRT 또는 부분/전 후두인두절제술 + 경부절제'],
      ['T4a / T4b / M1', 'T4a: 후두인두전절제술 + 경부절제 + PORT(≤6주 이내)/CCRT(Cat 1) [PD-L1 CPS≥1 시 KEYNOTE-689 주술기 pembrolizumab 고려] | T4b: CCRT/전신치료']
    ],
    traps: [
      { title: '식도 점막(T3) vs 식도 근육(T4a)', desc: '식도 점막(mucosa) 침범까지는 T3이고, 식도 근육층(muscle) 침범 시 T4a입니다.' },
      { title: '성대 고정 vs 편측 후두 고정', desc: '하인두암 T3는 편측 후두 고정(hemilarynx fixation)이 기준입니다.' }
    ],
    calc: {
      extraLabel: 'ENE 여부',
      extras: [
        { id: 'std', label: 'ENE(-)' },
        { id: 'ene_pos', label: 'ENE(+) (N3b 승급)' }
      ],
      compute: (T, N, M, ex) => {
        const effN = ex === 'ene_pos' && N !== 'N0' ? 'N3' : N;
        if (M !== 'M0') return { st: 'Stage IVC', tx: '전신항암/면역치료' };
        if (T === 'T4b' || effN === 'N3') return { st: 'Stage IVB', tx: 'CCRT 또는 전신치료' };
        if (T === 'T4a' || effN === 'N2') return { st: 'Stage IVA', tx: 'T4a: 후두인두전절제+경부절제+PORT/CCRT; T2-3N2: 유도항암/CCRT(후두보존) 또는 수술' };
        if (T === 'T3' || effN === 'N1') return { st: 'Stage III', tx: '후두보존(유도항암→RT 또는 CCRT) 또는 후두인두절제+경부절제' };
        if (T === 'T2') return { st: 'Stage II', tx: '근치적 RT 또는 후두보존 부분절제+경부절제' };
        return { st: 'Stage I', tx: '근치적 RT 또는 후두보존 부분절제+경부절제' };
      }
    }
  },
  {
    id: 'supraglottis',
    name: '성문상암',
    en: 'Supraglottic Larynx',
    edition: 'AJCC 8판',
    summaryAxis: {
      tRule: '아부위 수(1개→>1개/인접) · 후두개전강/PGS/내측피질(T3) · 외측피질 관통(T4a)',
      nRule: '표준 두경부 (풍부한 양측 림프망 → 조기부터 양측 Level II–IV 고려)',
      stageIV: 'IVA(T4a·N2), IVB(T4b·N3), IVC(M1)',
      txParadigm: '조기 RT/부분절제(+양측 경부) · T3 기능보존(CCRT) · T4a 후두전절제'
    },
    logic: [
      '성문상부(후두개 설/후두면, 피열후두개주름, 가성대, 피열연골)는 중앙선을 넘는 양측 림프관 분포가 매우 풍부해, T1–2 N0 조기암이라도 원발 단독이 아니라 양측 경부(Level II–IV) 예방 치료를 반드시 고려합니다.',
      '크기(cm)가 아니라 인접 아부위/점막 확장(T2: 설근부·후두개곡·이상와 내측벽 포함, 고정 없음) → 후두개전강(PES)·성문주위강(PGS)·윤상후부·갑상연골 내측피질(T3) → 갑상연골 외측피질 관통(T4a) 순으로 진행합니다.',
      'T3는 성대 고정이나 깊은 공간(PES/PGS) 침범이지만 후두 연골 외측피질 안에 국한되어 CCRT 등 기능보존 치료를 우선 검토하며, 외측피질 관통(T4a) 시 후두전절제술이 원칙입니다.'
    ],
    tTable: [
      ['T1', '성문상부 1개 아부위 국한 + 정상 성대 운동'],
      ['T2', '>1개 인접 성문상부 아부위, 성문, 또는 인접 외측 점막(설근부·후두개곡·이상와 내측벽) 침범 + 후두 고정 없음'],
      ['T3', '후두 국한 + 성대 고정, 및/또는 윤상후부·후두개전강(PES)·성문주위강(PGS)·갑상연골 내측피질 침범'],
      ['T4a', '갑상연골 외측피질 관통 및/또는 후두 외 침범(기관, 심부 외재설근, 피대근, 갑상선, 식도)'],
      ['T4b', '척추전공간(prevertebral space), 경동맥 감쌈, 또는 종격동 침범']
    ],
    nNote: '표준 두경부 cN/pN 체계 적용. 성문상부는 양측 림프 배액이 활발해 T1–2 N0에서도 양측 Level II–IV 예방적 경부절제 또는 양측 경부 RT가 원칙입니다.',
    stageTable: [
      ['Stage I / II', 'T1 N0 M0 (I) / T2 N0 M0 (II)'],
      ['Stage III', 'T3 N0 M0 또는 T1–3 N1 M0'],
      ['Stage IVA', 'T1–3 N2 M0 또는 T4a N0–2 M0'],
      ['Stage IVB', 'T4b Any N M0 또는 Any T N3 M0'],
      ['Stage IVC', 'Any T Any N M1']
    ],
    txTable: [
      ['조기 (T1–2, N0)', '내시경/개방 부분후두절제 + 양측 경부절제 또는 근치적 RT(양측 경부 포함)'],
      ['T3, N0–3 (후두 보존 가능)', 'CCRT(Cisplatin Cat 1) 또는 유도항암 후 반응평가, 또는 후두전절제+경부절제'],
      ['T4a / T4b / M1', 'T4a: 후두전절제+양측/중심 경부절제(±갑상선)+PORT(≤6주)/보조 CCRT(Cat 1) [CPS≥1 시 주술기 pembrolizumab 고려] | T4b: CCRT/전신치료']
    ],
    traps: [
      { title: '설근부·후두개곡·이상와 내측벽 점막 침범', desc: '고정이 없는 점막 침범만으로는 T4a가 아니라 T2입니다.' },
      { title: '후두개전강(PES) 침범 = T3', desc: 'PES 침범은 성문상암 고유의 흔한 진행 경로로 T3로 분류합니다.' }
    ],
    calc: {
      extraLabel: 'ENE 여부',
      extras: [
        { id: 'std', label: 'ENE(-)' },
        { id: 'ene_pos', label: 'ENE(+) (N3b 승급)' }
      ],
      compute: (T, N, M, ex) => {
        const effN = ex === 'ene_pos' && N !== 'N0' ? 'N3' : N;
        if (M !== 'M0') return { st: 'Stage IVC', tx: '전신항암/면역치료' };
        if (T === 'T4b' || effN === 'N3') return { st: 'Stage IVB', tx: 'CCRT 또는 전신치료' };
        if (T === 'T4a' || effN === 'N2') return { st: 'Stage IVA', tx: T === 'T4a' ? '후두전절제술 + 양측/중심 경부절제 + PORT/보조 CCRT(Cat 1)' : 'CCRT(기능보존) 또는 후두절제+양측 경부절제+보조치료' };
        if (T === 'T3' || effN === 'N1') return { st: 'Stage III', tx: 'CCRT(Cisplatin Cat 1) 또는 유도항암 또는 부분/전 후두절제+양측 경부절제' };
        if (T === 'T2') return { st: 'Stage II', tx: '근치적 RT(양측 경부 포함) 또는 부분후두절제+양측 경부절제' };
        return { st: 'Stage I', tx: '내시경/부분후두절제+양측 경부절제 또는 근치적 RT(양측 경부 포함)' };
      }
    }
  },
  {
    id: 'glottis',
    name: '성문암',
    en: 'Glottic Larynx',
    edition: 'AJCC 8판',
    summaryAxis: {
      tRule: 'T1a/b(성대 국한·정상 운동) → T2(상/하 확장·제한) → T3(고정·PGS·내측피질) → T4a(외측피질·윤상연골)',
      nRule: '표준 두경부 (진성대 림프관 극소 → T1–2 N0는 예방 경부치료 불필요)',
      stageIV: 'IVA(T4a·N2), IVB(T4b·N3), IVC(M1)',
      txParadigm: 'T1–2 N0: 단일 원발치료(TLM/RT) · T3: CCRT(보존) · T4a: 후두전절제'
    },
    logic: [
      '진성대(true vocal cord)는 림프관이 거의 없어 T1–2 N0에서 경부 전이율이 1~2% 미만이며, 애성(목소리 변화)이 조기에 나타나 일찍 발견되므로 예방적 경부치료 없이 원발부위 단일 치료(레이저 절제 또는 RT)만으로 높은 완치율을 보입니다.',
      '성대 운동이 병기를 가르는 핵심 축입니다: 정상 운동(T1a 일측, T1b 양측) → 운동 제한 또는 성문상/하 확장(T2) → 성대 고정 또는 성문주위강(PGS)/갑상연골 내측피질 침범(T3).',
      '갑상연골 외측피질 관통 또는 윤상연골(cricoid cartilage)·기관·갑상선 침범 시 T4a가 되어 후두전절제술이 원칙입니다.'
    ],
    tTable: [
      ['T1', '성대 국한(전·후교련 침범 포함) + 정상 성대 운동 — T1a(일측 성대) / T1b(양측 성대)'],
      ['T2', '성문상부 및/또는 성문하부 확장, 및/또는 성대 운동 제한(impaired mobility)'],
      ['T3', '후두 국한 + 성대 고정(fixation), 및/또는 성문주위강(PGS), 및/또는 갑상연골 내측피질 침범'],
      ['T4a', '갑상연골 외측피질 관통 및/또는 후두 외 침범(기관, 윤상연골, 심부 외재설근, 피대근, 갑상선, 식도)'],
      ['T4b', '척추전공간(prevertebral space), 경동맥 감쌈, 또는 종격동 침범']
    ],
    nNote: '표준 두경부 cN/pN 체계 적용. T1–2 N0는 림프절 전이가 극히 드물어 예방적 경부절제/경부 RT를 생략합니다.',
    stageTable: [
      ['Stage I / II', 'T1 N0 M0 (I) / T2 N0 M0 (II)'],
      ['Stage III', 'T3 N0 M0 또는 T1–3 N1 M0'],
      ['Stage IVA', 'T1–3 N2 M0 또는 T4a N0–2 M0'],
      ['Stage IVB', 'T4b Any N M0 또는 Any T N3 M0'],
      ['Stage IVC', 'Any T Any N M1']
    ],
    txTable: [
      ['Tis / T1–2, N0', '내시경 레이저 절제(TLM) 또는 근치적 RT 단독 (단일 모달리티; 경부 치료 대체로 불필요)'],
      ['T3, N0–3 (후두 보존 가능)', 'CCRT(Cisplatin Cat 1) 또는 유도항암, 또는 부분/전 후두절제+경부절제'],
      ['T4a / T4b / M1', 'T4a: 후두전절제+경부/중심경부절제(±갑상선)+PORT(≤6주)/CCRT(Cat 1) [CPS≥1 시 주술기 pembrolizumab 고려] | T4b: CCRT/전신치료']
    ],
    traps: [
      { title: '전교련 침범과 T1b', desc: '전교련(anterior commissure) 침범이 있어도 양측 성대 국한+정상 운동이면 T1b입니다.' },
      { title: '성문암 vs 성문하암의 윤상연골 기준', desc: '성문암은 윤상연골 침범이 T4a이며, 갑상연골 내측피질은 T3 / 외측피질 관통은 T4a입니다.' }
    ],
    calc: {
      extraLabel: 'ENE 여부',
      extras: [
        { id: 'std', label: 'ENE(-)' },
        { id: 'ene_pos', label: 'ENE(+) (N3b 승급)' }
      ],
      compute: (T, N, M, ex) => {
        const effN = ex === 'ene_pos' && N !== 'N0' ? 'N3' : N;
        if (M !== 'M0') return { st: 'Stage IVC', tx: '전신항암/면역치료' };
        if (T === 'T4b' || effN === 'N3') return { st: 'Stage IVB', tx: 'CCRT 또는 전신치료' };
        if (T === 'T4a' || effN === 'N2') return { st: 'Stage IVA', tx: T === 'T4a' ? '후두전절제술 + 경부절제 + PORT/보조 CCRT(Cat 1)' : 'CCRT(기능보존) 또는 후두절제+보조치료' };
        if (T === 'T3' || effN === 'N1') return { st: 'Stage III', tx: 'CCRT(Cisplatin Cat 1) 또는 유도항암 또는 보존적/전 후두절제' };
        if (T === 'T2') return { st: 'Stage II', tx: '근치적 RT 또는 내시경/부분 후두절제술 (경부 예방치료 대체로 생략)' };
        return { st: 'Stage I', tx: '내시경 레이저 절제(TLM) 또는 근치적 RT 단독 (단일 모달리티)' };
      }
    }
  },
  {
    id: 'subglottis',
    name: '성문하암',
    en: 'Subglottic Larynx',
    edition: 'AJCC 8판',
    summaryAxis: {
      tRule: '성문하 국한(T1) → 성대 확장(T2) → 고정·갑상연골 내측피질(T3) → 윤상/갑상연골 침범(T4a)',
      nRule: '표준 두경부 (Level VI 중심경부·기관주위·상종격동 Level VII 전이 흔함)',
      stageIV: 'IVA(T4a·N2), IVB(T4b·N3), IVC(M1)',
      txParadigm: '조기 RT · 진행기 후두전절제+갑상선절제+중심경부절제(Level VI/VII)+PORT'
    },
    logic: [
      '성문하부는 전체 후두암 중 가장 드물며(1~2%), 초기에 목소리 변화가 적어 호흡곤란/천명이 생길 때까지 진행된 상태로 발견되는 경우가 많습니다.',
      '성문상부/성문과 달리 T3 정의에 성문주위강(PGS)·후두개전강(PES) 항목이 없고, "성대 고정 및/또는 갑상연골 내측피질 침범"만 해당하며, T4a는 "윤상연골 또는 갑상연골 침범(내/외측 피질 구분 없이!)" 및/또는 후두외 침범으로 더 엄격합니다.',
      '성문하부 림프관은 윤상갑상막(Delphian node)·기관주위(Level VI)·상종격동(Level VII)으로 배액되므로, 수술 시 갑상선절제 및 중심경부절제술을 포함하는 것이 핵심입니다.'
    ],
    tTable: [
      ['T1', '성문하부(subglottis)에 국한'],
      ['T2', '성대(vocal cord)로 확장 (성대 운동 정상 또는 제한 모두 포함)'],
      ['T3', '후두 국한 + 성대 고정(fixation), 및/또는 갑상연골 내측피질 침범'],
      ['T4a', '윤상연골 또는 갑상연골 침범, 및/또는 후두 외 침범(기관, 심부 외재설근, 피대근, 갑상선, 식도)'],
      ['T4b', '척추전공간(prevertebral space), 경동맥 감쌈, 또는 종격동 침범']
    ],
    nNote: '표준 두경부 cN/pN 체계 적용. 기관주위(Level VI), 기관전(Delphian), 상종격동(Level VII) 림프절 침범 위험이 높아 수술·RT 계획 시 중심구획을 반드시 포함합니다.',
    stageTable: [
      ['Stage I / II', 'T1 N0 M0 (I) / T2 N0 M0 (II)'],
      ['Stage III', 'T3 N0 M0 또는 T1–3 N1 M0'],
      ['Stage IVA', 'T1–3 N2 M0 또는 T4a N0–2 M0'],
      ['Stage IVB', 'T4b Any N M0 또는 Any T N3 M0'],
      ['Stage IVC', 'Any T Any N M1']
    ],
    txTable: [
      ['조기 (T1–2, N0)', '근치적 RT(기관주위 포함) [부분 절제 한계 큼]'],
      ['T3, N0–3', '후두전절제 + 갑상선절제 + 중심경부/측경부절제 + 보조치료, 또는 CCRT(보존 가능 선별군)'],
      ['T4a / T4b / M1', 'T4a: 후두전절제 + 갑상선절제 + Level VI/VII·측경부절제 + PORT(≤6주)/CCRT(Cat 1) [CPS≥1 시 주술기 pembrolizumab 고려] | T4b: CCRT']
    ],
    traps: [
      { title: '성문하암 T4a 연골 기준', desc: 'AJCC 8판 ST-8 원문상 성문하암 T4a는 "윤상연골 또는 갑상연골 침범"으로, 갑상연골 외측피질 관통을 별도 명시하지 않습니다.' },
      { title: '중심경부(Level VI)·갑상선 절제', desc: '성문하부 림프 배액 특성상 기관주위(paratracheal) 및 상종격동 림프절 절제와 갑상선 절제가 필수적으로 고려됩니다.' }
    ],
    calc: {
      extraLabel: 'ENE 여부',
      extras: [
        { id: 'std', label: 'ENE(-)' },
        { id: 'ene_pos', label: 'ENE(+) (N3b 승급)' }
      ],
      compute: (T, N, M, ex) => {
        const effN = ex === 'ene_pos' && N !== 'N0' ? 'N3' : N;
        if (M !== 'M0') return { st: 'Stage IVC', tx: '전신항암/면역치료' };
        if (T === 'T4b' || effN === 'N3') return { st: 'Stage IVB', tx: 'CCRT 또는 전신치료' };
        if (T === 'T4a' || effN === 'N2') return { st: 'Stage IVA', tx: '후두전절제 + 갑상선절제 + 중심(Level VI/VII)·측경부절제 + PORT/보조 CCRT(Cat 1)' };
        if (T === 'T3' || effN === 'N1') return { st: 'Stage III', tx: '후두전절제+갑상선/중심경부절제+보조치료 또는 선별군 CCRT' };
        if (T === 'T2') return { st: 'Stage II', tx: '근치적 RT (기관주위·중심구획 고려)' };
        return { st: 'Stage I', tx: '근치적 RT (부분 절제는 적응증 제한적)' };
      }
    }
  },
  {
    id: 'maxillary',
    name: '상악동암',
    en: 'Maxillary Sinus Carcinoma',
    edition: 'AJCC 8판 · NCCN v3.2026',
    summaryAxis: {
      tRule: '점막(T1) → 골미란(T2, 후벽·익돌판 외) → 후벽/안와저/익돌와/사골(T3) → 전안와/익돌판/사상판(T4a) → 안와첨/뇌(T4b)',
      nRule: '표준 두경부 (cN/pN, ENE → N3b)',
      stageIV: 'IVA(T4a·N2), IVB(T4b·N3), IVC(M1)',
      txParadigm: '상악전절제/내시경 절제 + 보조 RT(PORT ≤6주) 기본'
    },
    logic: [
      '상악동은 두꺼운 골벽으로 둘러싸인 공기로 찬 공동이므로 크기(cm) 대신 "어느 골벽을 뚫어 어떤 인접 구획으로 나갔는가"로 T 병기를 결정합니다.',
      '후방 골벽(posterior wall)은 익돌와·측두하와·경동맥으로 연결되므로 후벽 골미란부터 T3로 급상승하며, 앞·아래 벽(경구개/중비도) 골미란은 절제 범위가 예측 가능해 T2로 남깁니다.',
      '비강·사골동암과 가장 자주 출제되는 차이점은 사상판(cribriform plate) 침범입니다: 상악동에서 사상판까지 올라갔다면 여러 구획을 넘은 진행 병변이므로 T4a입니다.'
    ],
    tTable: [
      ['T1', '상악동 점막(mucosa)에 국한 — 골미란이나 골파괴 없음'],
      ['T2', '골미란 또는 골파괴 동반 (경구개 및/또는 중비도 확장 포함), 단 상악동 후벽 및 익돌판 침범 제외'],
      ['T3', '상악동 후벽 골, 피하조직, 안와저 또는 안와 내벽, 익돌와(pterygoid fossa), 사골동(ethmoid sinuses) 침범'],
      ['T4a', '전안와 내용물, 볼 피부, 익돌판(pterygoid plates), 측두하와(infratemporal fossa), 사상판(cribriform plate), 접형동 또는 전두동 침범'],
      ['T4b', '안와첨(orbital apex), 경막, 뇌, 중두개와, V2 이외의 뇌신경, 비인두, 사대(clivus) 침범']
    ],
    nNote: '표준 두경부 cN/pN 체계 적용. 진단 시 경부 전이는 10~20% 수준이나, 상악동 후벽·구개·치조골 침범 시 예방적 경부 평가 및 치료를 반드시 고려합니다.',
    stageTable: [
      ['Stage I / II', 'T1 N0 M0 (I) / T2 N0 M0 (II)'],
      ['Stage III', 'T3 N0 M0 또는 T1–3 N1 M0'],
      ['Stage IVA', 'T1–3 N2 M0 또는 T4a N0–2 M0'],
      ['Stage IVB', 'T4b Any N M0 또는 Any T N3 M0'],
      ['Stage IVC', 'Any T Any N M1']
    ],
    txTable: [
      ['T1–2, N0', '완전 절제(부분/내측 상악절제술 등) → 절제연 양성·신경주위침범(PNI)·선양낭성암(ACC) 시 PORT(≤6주)'],
      ['T3–4a, N0 / T1–4a, N+', '근치적 절제(±경부절제) + 보조 RT(PORT ≤6주) 기본 (±위험인자 시 CCRT Cat 2B)'],
      ['T4b / 절제불가 / M1', '다학제 치료(CCRT, 유도항암, 임상시험; 전이성 시 전신항암/면역치료)']
    ],
    traps: [
      { title: '사상판(Cribriform plate) = 상악동 T4a!', desc: '비강·사골동암에서는 사상판이 T3이지만, 상악동암에서는 T4a입니다.' },
      { title: '익돌와(T3) vs 익돌판(T4a)', desc: '익돌와(pterygoid fossa) 침범은 T3, 익돌판(pterygoid plates) 골침범은 T4a입니다.' }
    ],
    calc: {
      extraLabel: 'ENE 여부',
      extras: [
        { id: 'std', label: 'ENE(-)' },
        { id: 'ene_pos', label: 'ENE(+) (N3b 승급)' }
      ],
      compute: (T, N, M, ex) => {
        const effN = ex === 'ene_pos' && N !== 'N0' ? 'N3' : N;
        if (M !== 'M0') return { st: 'Stage IVC', tx: '전신치료 / 임상시험 / 완화적 RT' };
        if (T === 'T4b' || effN === 'N3') return { st: 'Stage IVB', tx: 'CCRT 또는 유도항암/임상시험 (Very Advanced)' };
        if (T === 'T4a' || effN === 'N2') return { st: 'Stage IVA', tx: '근치적 절제(±경부절제) + 보조 RT(PORT ≤6주) (±위험인자 시 CCRT Cat 2B)' };
        if (T === 'T3' || effN === 'N1') return { st: 'Stage III', tx: '근치적 절제(±경부절제) + 보조 RT(PORT ≤6주)' };
        if (T === 'T2') return { st: 'Stage II', tx: '수술적 완전 절제 (ACC·PNI·절제연 양성 시 PORT)' };
        return { st: 'Stage I', tx: '수술적 완전 절제 (ACC·PNI·절제연 양성 시 PORT)' };
      }
    }
  },
  {
    id: 'nasal_ethmoid',
    name: '비강·사골동암',
    en: 'Nasal Cavity & Ethmoid Sinus',
    edition: 'AJCC 8판 · NCCN v3.2026',
    summaryAxis: {
      tRule: '골침범 무관 아부위 수(1개 T1 · 2개 T2) → 안와내벽/저·상악동·구개·사상판(T3) → 전안와/최소ACF/접형·전두(T4a)',
      nRule: '표준 두경부 (cN/pN, ENE → N3b)',
      stageIV: 'IVA(T4a·N2), IVB(T4b·N3), IVC(M1)',
      txParadigm: '내시경/두개안면 절제(CFR) + 보조 RT(PORT ≤6주) 기본'
    },
    logic: [
      '비강과 사골동은 종이처럼 얇은 골판(lamina papyracea, ethmoid septae)이 복잡하게 얽혀 있어 골침범 자체가 흔하므로, 상악동과 달리 골침범 유무와 무관하게 침범한 아부위 수(1개 T1, 2개 T2)로 나눕니다.',
      '사상판(cribriform plate)이 사골동의 바로 천장이므로 비강·사골동암에서는 사상판 침범을 T3로 분류합니다(상악동암 T4a와 핵심 차이!).',
      '안와 골벽(T3) → 전안와 내용물/최소 전두개와/익돌판(T4a) → 안와첨·경막·뇌·V2 외 뇌신경(T4b) 순으로 수술 가능성과 예후가 갈립니다.'
    ],
    tTable: [
      ['T1', '비강 또는 사골동 1개 아부위에 국한 (골침범 유무 무관)'],
      ['T2', '단일 부위 내 2개 아부위 침범, 또는 인접 비사골 복합체 영역 확장 (골침범 유무 무관)'],
      ['T3', '안와 내벽 또는 안와저, 상악동, 구개(palate), 또는 사상판(cribriform plate) 침범'],
      ['T4a', '전안와 내용물, 코/볼 피부, 전두개와(ACF) 최소 침범, 익돌판(pterygoid plates), 접형동 또는 전두동 침범'],
      ['T4b', '안와첨(orbital apex), 경막, 뇌, 중두개와, V2 이외의 뇌신경, 비인두, 사대(clivus) 침범']
    ],
    nNote: '표준 두경부 cN/pN 체계 적용. NCCN 2026: 비부비동 편평상피암에서도 HPV/p16 검사가 예후 및 진단에 도움이 될 수 있으나(구인두 외 일상 권장은 비부비동·구인두에 국한).',
    stageTable: [
      ['Stage I / II', 'T1 N0 M0 (I) / T2 N0 M0 (II)'],
      ['Stage III', 'T3 N0 M0 또는 T1–3 N1 M0'],
      ['Stage IVA', 'T1–3 N2 M0 또는 T4a N0–2 M0'],
      ['Stage IVB', 'T4b Any N M0 또는 Any T N3 M0'],
      ['Stage IVC', 'Any T Any N M1']
    ],
    txTable: [
      ['T1–2, N0', '내시경적 또는 개방 완전 절제 → 고위험(절제연 양성·PNI·ACC 등) 시 PORT(≤6주)'],
      ['T3–4a, N0 / T1–4a, N+', '완전 절제(내시경/개방 두개안면절제 CFR ± 경부절제) + 보조 RT(PORT ≤6주) 기본 (±CCRT Cat 2B)'],
      ['T4b / 특수조직형(SNUC/SNEC)', '다학제 치료(CCRT, 유도항암, 임상시험; SNUC/고등급 신경내분비암은 전신항암 포함)']
    ],
    traps: [
      { title: '골침범 유무 무관 (T1/T2)', desc: '비강·사골동암은 골벽이 얇아 골침범이 있어도 1개 아부위면 T1, 2개 아부위면 T2입니다.' },
      { title: '사상판(Cribriform plate) = T3 (vs 상악동 T4a)', desc: '사골동 직상방 구조이므로 비강·사골동암에서는 T3로 분류합니다.' }
    ],
    calc: {
      extraLabel: 'ENE 여부',
      extras: [
        { id: 'std', label: 'ENE(-)' },
        { id: 'ene_pos', label: 'ENE(+) (N3b 승급)' }
      ],
      compute: (T, N, M, ex) => {
        const effN = ex === 'ene_pos' && N !== 'N0' ? 'N3' : N;
        if (M !== 'M0') return { st: 'Stage IVC', tx: '전신치료 / 임상시험 / 완화적 RT' };
        if (T === 'T4b' || effN === 'N3') return { st: 'Stage IVB', tx: 'CCRT 또는 유도항암/임상시험 (SNUC 등은 전신항암 포함)' };
        if (T === 'T4a' || effN === 'N2') return { st: 'Stage IVA', tx: '내시경/두개안면절제(CFR) + 보조 RT(PORT ≤6주) (±CCRT Cat 2B)' };
        if (T === 'T3' || effN === 'N1') return { st: 'Stage III', tx: '내시경/개방 절제(±경부절제) + 보조 RT(PORT ≤6주)' };
        if (T === 'T2') return { st: 'Stage II', tx: '완전 절제 (ACC·PNI·절제연 양성 시 PORT)' };
        return { st: 'Stage I', tx: '완전 절제 (ACC·PNI·절제연 양성 시 PORT)' };
      }
    }
  },
  {
    id: 'salivary',
    name: '타액선암 (주·소 통합)',
    en: 'Salivary Gland Carcinomas (Major & Minor)',
    edition: 'AJCC 9판 (2026)',
    summaryAxis: {
      tRule: '크기(2/4cm) + 주타액선 육안적 EPE(T3) + 피부/골/연골/명명신경(T4a) + 두개저/ICA(T4b)',
      nRule: '9판 단순화(N3 폐지): N0 | N1(1–3개, ENE-) | N2(≥4개 또는 iENE/pENE+)',
      stageIV: 'Stage IV는 M1 전용! (M0는 I · II · IIIA · IIIB로 재편)',
      txParadigm: '수술(안면신경 보존 원칙) + 조직등급/ACC 기반 PORT + 전이 시 MGPT 표적치료'
    },
    logic: [
      '2026년 1월 발효된 AJCC 9판은 사상 최초로 주타액선(이하선·악하선·설하선)과 소타액선을 단일 병기 체계로 통합했습니다(단, 원발 편평세포암·신경내분비암·육종·림프종 제외).',
      '기존 표준 두경부 N 병기(3/6cm/측성)를 버리고 개수와 ENE 중심의 단순 체계로 개편했습니다: N1(1–3개, ENE-), N2(≥4개 또는 iENE/pENE+), N3 폐지(pN0는 최소 6개 LN 검사 권장).',
      '또한 비전이성(M0)은 I · II · IIIA · IIIB로 정리하고 Stage IV를 오직 원격전이(M1) 전용으로 제한했습니다.'
    ],
    tTable: [
      ['T1', '≤2 cm, 실질외 침범(EPE) 없음 (주·소타액선 공통)'],
      ['T2', '>2 cm ~ ≤4 cm, 실질외 침범(EPE) 없음'],
      ['T3', '>4 cm, 및/또는 [주타액선] 임상적·육안적 실질외 침범(EPE) — 현미경적 EPE 제외'],
      ['T4a', '피부, 피질골(하악/상악 등), 연골, 실질장기, 기관/식도, 명명신경(안면신경 CN VII 등) 침범'],
      ['T4b', '경동맥 감쌈, 두개저, 척추, 두개내, 안와첨, 척추전공간, 종격동, 저작공간 침범']
    ],
    nNote: 'AJCC 9판(2026) 타액선 전용 N 병기 (N3 폐지): N0(전이 없음, pN0 최소 6개 LN 검사) | N1(1–3개, ENE-) | N2(≥4개 또는 iENE/pENE+).',
    stageTable: [
      ['Stage I / II', 'T1 N0 M0 (I) / T2 N0 M0 (II)'],
      ['Stage IIIA', 'T1–2 N1 M0 또는 T3–4 N0 M0'],
      ['Stage IIIB', 'Any T N2 M0 또는 T3–4 N1 M0'],
      ['Stage IV', 'Any T Any N M1 전용 (8판: T4a/N2=IVA, T4b/N3=IVB, M1=IVC)']
    ],
    txTable: [
      ['T1–2, N0 (저등급, 완전절제)', '완전 절제 (안면신경 가능 시 보존) → 경과관찰 (종양유출/PNI 시 PORT 고려)'],
      ['ACC / 중·고등급 / T3–4a / N+', '완전 절제 (±고등급/T3–4/N+ 경부절제) + 보조 RT(PORT ≤6주 이내) 선호'],
      ['T4b / 절제불가 / 전이성', '근치적 RT (±CCRT Cat 2B); 전이 시 MGPT(AR, HER2[T-DM1 등], NTRK, FGFR, BRAF, RET, TMB, PD-L1) 표적치료']
    ],
    traps: [
      { title: 'AJCC 9판 주·소타액선 통합 & N3 폐지', desc: '이제 소타액선암도 구강/부비동 병기 대신 타액선 9판을 따르며(단, 주타액선만 EPE→T3 적용), N 병기는 N0/N1/N2만 사용합니다.' },
      { title: 'Stage IV = M1 전용 (9판)', desc: '8판에서 IVA/IVB였던 T4 또는 N+ 비전이성 환자가 9판에서는 IIIA/IIIB로 재편되었습니다.' }
    ],
    calc: {
      extraLabel: '조직등급 / ENE',
      extras: [
        { id: 'low', label: '저등급 (Low grade, ENE-)' },
        { id: 'high', label: '중·고등급 또는 선양낭성암(ACC)' },
        { id: 'ene_pos', label: 'ENE(+) (9판 N2 승급)' }
      ],
      compute: (T, N, M, ex) => {
        const effN = (ex === 'ene_pos' && N !== 'N0') ? 'N2' : N;
        if (M !== 'M0') return { st: 'Stage IV (9판 M1 전용)', tx: 'MGPT(AR, HER2[T-DM1], NTRK, FGFR, BRAF, RET, PD-L1) 검사 후 표적/전신치료' };
        if (effN === 'N2' || ((T === 'T3' || T === 'T4a' || T === 'T4b') && effN === 'N1')) {
          return { st: `Stage IIIB (9판, ${effN})`, tx: T === 'T4b' ? '근치적 RT (±CCRT Cat 2B)' : '완전 절제 + 경부절제 + 보조 RT(PORT ≤6주)' };
        }
        if (T === 'T3' || T === 'T4a' || T === 'T4b' || effN === 'N1') {
          return { st: `Stage IIIA (9판, ${effN})`, tx: T === 'T4b' ? '근치적 RT (±CCRT Cat 2B)' : '완전 절제 ± 경부절제 + 보조 RT(PORT ≤6주)' };
        }
        if (ex === 'high') return { st: T === 'T2' ? 'Stage II' : 'Stage I', tx: '완전 절제 + 보조 RT(PORT) 선호 (중·고등급/ACC는 T1–2도 PORT 권장)' };
        return { st: T === 'T2' ? 'Stage II' : 'Stage I', tx: '완전 절제(안면신경 보존) → 저등급 무위험인자 시 경과관찰' };
      }
    }
  },
  {
    id: 'melanoma',
    name: '점막 흑색종',
    en: 'Mucosal Melanoma',
    edition: 'AJCC 8판',
    summaryAxis: {
      tRule: 'T1/T2 없음 — 점막 국한도 T3, 심부/골/연골 T4a, 뇌/하위CN T4b',
      nRule: '단순 이분법: N0(전이 없음) vs N1(림프절 전이 있음)',
      stageIV: 'AJCC 8판은 공식 예후 병기군 미제시 (공격적 예후 반영)',
      txParadigm: '광범위 절제 + 보조 RT(국소제어) ± 전신 면역치료'
    },
    logic: [
      '두경부 점막 흑색종은 피부 흑색종과 달리 얇은 점막 국한 단계에서도 혈행성 전이와 재발 위험이 극도로 높아, 두께(mm)나 크기 기준 없이 최저 T 병기를 T3로 시작합니다(T1, T2 없음).',
      '림프절 역시 크기나 개수보다 전이 유무 자체가 예후를 가리므로 N0와 N1으로만 단순 구분합니다.',
      'AJCC 8판(ST-19)에서는 조직학적 차이만으로 명확한 예후 병기군을 나누기 어렵다고 보아 공식 Prognostic Stage Groups를 제시하지 않습니다.'
    ],
    tTable: [
      ['T3', '두께·크기와 무관하게 점막 및 직하부 연부조직에 국한 (T1, T2 없음)'],
      ['T4a', '심부 연부조직, 연골, 골, 또는 상부 피부 침범'],
      ['T4b', '뇌, 경막, 두개저, 하위 뇌신경(CN IX, X, XI, XII), 저작공간, 경동맥, 척추전공간, 또는 종격동 침범']
    ],
    nNote: 'N0(림프절 전이 없음) vs N1(림프절 전이 있음) 이분법만 사용.',
    stageTable: [
      ['AJCC 8판', '공식 Prognostic Stage Groups 없음 (모든 환자가 최소 T3 이상으로 고위험군)']
    ],
    txTable: [
      ['T3 / T4a, N0–1', '원발부위 광범위 절제 (±양성 경부절제) → 수술 후 보조 RT 강력 고려 (±보조 전신치료 Cat 2B: Nivolumab 등)'],
      ['T4b / 절제불가 / M1', '임상시험 선호 또는 일차 RT 및/또는 피부 흑색종에 준한 전신 면역/표적치료']
    ],
    traps: [
      { title: 'T1/T2 부재', desc: '비강 내 작은 용종성 점막 흑색종이라도 T1이 아니라 T3입니다.' },
      { title: 'N 병기 단순화', desc: '크기나 측성에 따른 N2/N3 세분화가 없고 N0 / N1만 존재합니다.' }
    ],
    calc: {
      extraLabel: '특이사항 없음',
      extras: [{ id: 'std', label: '표준 평가' }],
      compute: (T, N, M) => {
        if (M !== 'M0') return { st: 'M1 (원격전이)', tx: '임상시험 또는 피부 흑색종에 준한 전신 면역/표적치료' };
        if (T === 'T4b') return { st: `${T} ${N} M0 (공식 Stage Group 없음)`, tx: '임상시험 선호 또는 일차 RT 및/또는 전신치료' };
        return { st: `${T} ${N} M0 (공식 Stage Group 없음)`, tx: `원발 절제${N === 'N1' ? ' + 경부절제' : ''} → 보조 RT 강력 고려 (±보조 면역치료 Cat 2B)` };
      }
    }
  },
  {
    id: 'thyroid',
    name: '갑상선암',
    en: 'Thyroid (DTC · MTC · ATC)',
    edition: 'AJCC 8판 · NCCN v3.2026',
    summaryAxis: {
      tRule: '크기(2/4cm) + T3b(육안적 피대근) + T4a(후두/기관/식도/RLN) + T4b(척추전근막)',
      nRule: '구획 중심: N1a(중심경부 Level VI/VII) vs N1b(측경부 I–V/후인두)',
      stageIV: 'DTC <55세는 M1도 II기 / ≥55세 IVB=M1 | ATC는 전부 IV기(IVA/IVB/IVC)',
      txParadigm: '수술(엽절제 vs 전절제) ± RAI(DTC) · MTC RET/전절제 · ATC BRAF 검사'
    },
    logic: [
      '분화갑상선암(DTC)은 젊은 환자에서 원격전이가 있어도 생존율이 매우 높기 때문에, 55세를 기준으로 병기군을 완전히 분리합니다(55세 미만은 M1도 Stage II가 최대).',
      '8판에서 현미경적 갑상선외 침범(minimal ETE)은 예후 영향이 작아 T3에서 제외되었고, 육안적 피대근(strap muscles) 침범만 T3b로 남겼습니다.',
      '미분화갑상선암(ATC)은 극도로 공격적이어서 모든 환자가 Stage IV로 시작하며(갑상선 국한 IVA, 갑상선외/N+ IVB, M1 IVC), 수질암(MTC)은 요오드를 섭취하지 않아 연령 구분 없이 수술과 칼시토닌/RET 평가가 핵심입니다.'
    ],
    tTable: [
      ['T1', '≤2 cm, 갑상선 내 국한 (T1a ≤1 cm, T1b >1~≤2 cm)'],
      ['T2', '>2 cm ~ ≤4 cm, 갑상선 내 국한'],
      ['T3a', '>4 cm, 갑상선 내 국한'],
      ['T3b', '크기 무관, 육안적 피대근(gross strap muscles: sternohyoid, sternothyroid, thyrohyoid, omohyoid) 침범'],
      ['T4a / T4b', 'T4a: 피하·후두·기관·식도·반회후두신경(RLN) 침범 | T4b: 척추전근막(prevertebral fascia) 또는 경동맥/종격동 혈관 감쌈']
    ],
    nNote: 'N1a: 중심경부(Level VI 또는 VII 상종격동) 전이. N1b: 편측/양측/반대측 측경부(Level I–V) 또는 인두후 림프절 전이.',
    stageTable: [
      ['DTC (<55세)', 'M0 → 모두 Stage I | M1 → Stage II (III, IV기 없음)'],
      ['DTC (≥55세)', 'I: T1–2 N0 M0 | II: T1–2 N1 M0, T3 N0–1 M0 | III: T4a Any N M0 | IVA: T4b Any N M0 | IVB: M1'],
      ['MTC (연령 무관)', 'I: T1 N0 | II: T2–3 N0 | III: T1–3 N1a | IVA: T4a or N1b | IVB: T4b | IVC: M1'],
      ['ATC (전부 IV기)', 'IVA: 갑상선 내 국한(T1–3a N0 M0) | IVB: 갑상선외 침범 또는 N+ (M0) | IVC: M1']
    ],
    txTable: [
      ['DTC (유두/여포암)', '저위험 ≤4cm: 엽절제 또는 전절제 / 고위험(T3b/T4/N+/M+): 갑상선전절제 + 치료적 경부절제 + 방사성요오드(RAI) + TSH 억제'],
      ['MTC (수질암)', '갑상선전절제 + 양측 중심경부절제(Level VI) ± 측경부절제 (RET 생식세포/체세포 변이 검사; RAI 효과 없음)'],
      ['ATC (미분화암)', '즉시 BRAF V600E 등 분자검사 시행! BRAF(+) 시 Dabrafenib+Trametinib; 절제가능 시 수술+RT/항암, 기도 확보 우선']
    ],
    traps: [
      { title: '현미경적 ETE 제외', desc: '피막을 살짝 넘은 현미경적 ETE는 T3가 아니며, 육안적 피대근 침범이어야 T3b입니다.' },
      { title: '55세 미만 DTC의 M1', desc: '35세 유두암 환자에게 폐전이가 있어도 AJCC 8판 병기는 Stage II입니다.' }
    ],
    calc: {
      extraLabel: '조직형 및 연령',
      extras: [
        { id: 'dtc_u55', label: 'DTC (유두/여포암) · 55세 미만' },
        { id: 'dtc_o55', label: 'DTC (유두/여포암) · 55세 이상' },
        { id: 'mtc', label: 'MTC (수질암)' },
        { id: 'atc', label: 'ATC (미분화암)' }
      ],
      compute: (T, N, M, ex) => {
        if (ex === 'dtc_u55') {
          return M !== 'M0'
            ? { st: 'Stage II', tx: '갑상선전절제 + 경부절제 + 고용량 RAI + TSH 억제' }
            : { st: 'Stage I', tx: (T === 'T1' || T === 'T2') && N === 'N0' ? '엽절제 또는 전절제 (위험도 따라 결정)' : '갑상선전절제 ± 경부절제 ± RAI' };
        }
        if (ex === 'dtc_o55') {
          if (M !== 'M0') return { st: 'Stage IVB', tx: '갑상선전절제 + RAI (RAI 불응성 시 Lenvatinib/Sorafenib 등 표적치료)' };
          if (T === 'T4b') return { st: 'Stage IVA', tx: '수술 가능 시 절제 + RAI + EBRT 고려' };
          if (T === 'T4a') return { st: 'Stage III', tx: '갑상선전절제 + 경부절제 + RAI ± EBRT' };
          if (T === 'T3a' || T === 'T3b' || N !== 'N0') return { st: 'Stage II', tx: '갑상선전절제 + 치료적 경부절제 + RAI 고려' };
          return { st: 'Stage I', tx: '엽절제 또는 전절제' };
        }
        if (ex === 'mtc') {
          if (M !== 'M0') return { st: 'Stage IVC', tx: '표적치료 (Selpercatinib 등 RET 억제제 / Vandetanib / Cabozantinib)' };
          if (T === 'T4b') return { st: 'Stage IVB', tx: 'EBRT / 전신 표적치료 고려' };
          if (T === 'T4a' || N === 'N1b') return { st: 'Stage IVA', tx: '갑상선전절제 + 중심 및 측경부절제 ± 보조 EBRT' };
          if (N === 'N1a') return { st: 'Stage III', tx: '갑상선전절제 + 양측 중심경부절제' };
          return { st: T === 'T1' ? 'Stage I' : 'Stage II', tx: '갑상선전절제 + 양측 중심경부절제 (RET 검사 필수)' };
        }
        // ATC
        if (M !== 'M0') return { st: 'Stage IVC', tx: '즉시 BRAF V600E 검사 → 양성 시 Dabrafenib+Trametinib / 전신치료·완화치료' };
        if (T === 'T3b' || T === 'T4a' || T === 'T4b' || N !== 'N0') return { st: 'Stage IVB', tx: '즉시 BRAF V600E 검사 → 선행 표적치료 후 절제 또는 CCRT/EBRT' };
        return { st: 'Stage IVA', tx: '완전 절제 가능 시 수술 + 보조 EBRT/전신치료 + BRAF 검사' };
      }
    }
  },
  {
    id: 'onb',
    name: '후각신경모세포종',
    en: 'Olfactory Neuroblastoma (Esthesioneuroblastoma)',
    edition: 'Mod. Kadish · Dulguerov · Hyams',
    summaryAxis: {
      tRule: '후열 기원 → 비강(A) / 부비동(B) / 두개저·안와·두개내(C) / 전이(D)',
      nRule: 'Morita 수정 Kadish D = 경부 LN 또는 원격전이 (Dulguerov N0/N1)',
      stageIV: 'Stage C(두개저/안와), Stage D(경부/원격전이) — 다학제 치료 필수',
      txParadigm: 'A/B: 수술→RT | C·고등급(Hyams III–IV): 유도항암/수술→RT/CCRT'
    },
    logic: [
      '후각신경모세포종(ONB)은 상비강 후열(olfactory cleft)의 후각상피에서 기원하는 희귀 신경외배엽 종양으로, AJCC 대신 Modified Kadish(A/B/C/D)와 Dulguerov(T1–T4) 병기를 함께 사용합니다.',
      '크기보다 "비강 내 국한(A) → 부비동 확장(B) → 사상판·전두개저·안와·두개내 돌파(C)"라는 수직 해부학 장벽 돌파 여부가 수술 범위(내시경 vs 두개안면절제술)와 예후를 결정합니다.',
      '예후는 병기뿐 아니라 조직학적 분화도(Hyams Grade I–IV)가 크게 좌우하므로, Kadish C 또는 고등급(Hyams III–IV)에서는 수술+PORT 외에 유도/동시 항암화학요법을 결합합니다.'
    ],
    tTable: [
      ['Kadish A (T1)', '비강 내에 국한 (Dulguerov T1: 비강 ± 사골동 침범, 최상부 사골봉소 제외)'],
      ['Kadish B (T2)', '비강 및 부비동으로 확장 (Dulguerov T2: 접형동 포함 부비동 ± 사상판 미란)'],
      ['Kadish C (T3/T4)', '비강·부비동을 넘어 안와, 두개저(사상판 돌파), 두개내 침범 (Dulguerov T3: 안와/전두개와 침범·경막외 / T4: 뇌실질)'],
      ['Kadish D (Morita)', '경부 림프절 전이 또는 원격전이 동반 (Dulguerov N1 / M1)'],
      ['Hyams Grade', 'I–II (저등급: 로제트 뚜렷, 유사분열·괴사 적음) vs III–IV (고등급: 괴사·다형성·유사분열↑ → 재발/전이 위험↑)']
    ],
    nNote: 'Morita 수정 Kadish 분류에서 경부 림프절 전이 또는 원격전이가 있으면 모두 Stage D로 분류됩니다. 진단 시 경부 전이는 약 5~10%이지만 지연성 재발이 20%까지 보고됩니다.',
    stageTable: [
      ['Modified Kadish A', '비강 국한 (M0, N0) — 5년 생존율 양호'],
      ['Modified Kadish B', '비강 + 부비동 (M0, N0)'],
      ['Modified Kadish C', '안와, 두개저, 경막, 뇌실질 등 비부비동 외 침범 (M0, N0)'],
      ['Modified Kadish D', '경부 림프절 전이(N+) 또는 원격전이(M1)']
    ],
    txTable: [
      ['Kadish A / B (Hyams I–II)', '내시경적 두개저 절제술(또는 두개안면절제술) + 보조 RT(PORT) [일부 T1 완전절제 저등급은 관찰 Cat 2B]'],
      ['Kadish C 또는 Hyams III–IV', '다학제 병합치료 필수: 수술(내시경/개방 CFR) + 보조 RT/CCRT 또는 유도항암(VIP/EP 등) → 수술 → RT'],
      ['Kadish D (경부/원격전이)', '수술(±경부절제) + 보조 RT/CCRT 및/또는 전신항암(Cisplatin/Etoposide 기반 등)']
    ],
    traps: [
      { title: 'Kadish C에서 항암 단독 금지', desc: '두개내 침범이 있는 Kadish C도 항암 단독이 아니라 절제(CFR/내시경)+PORT(±유도/보조 항암) 다학제 치료가 원칙입니다.' },
      { title: 'Hyams Grade의 임상적 의미', desc: '같은 Kadish 병기라도 Hyams III–IV(고등급)는 경부/원격 재발이 높아 전신치료 추가 근거가 됩니다.' }
    ],
    calc: {
      extraLabel: 'Hyams 조직등급',
      extras: [
        { id: 'low', label: '저등급 (Hyams I–II)' },
        { id: 'high', label: '고등급 (Hyams III–IV)' }
      ],
      compute: (T, N, M, ex) => {
        if (M !== 'M0') return { st: 'Modified Kadish D (M1)', tx: '전신항암(Cisplatin/Etoposide 기반) + 국소 제어(RT/수술) 다학제 치료' };
        if (N === 'N1') return { st: 'Modified Kadish D (N+)', tx: '원발 절제 + 경부절제 + 보조 RT/CCRT ± 유도항암' };
        if (T === 'C') return { st: 'Modified Kadish C', tx: ex === 'high' ? '유도항암 → 내시경/두개안면절제(CFR) → 보조 CCRT/RT 강력 권장' : '내시경/두개안면절제(CFR) + 보조 RT (±유도/보조 항암)' };
        if (T === 'B') return { st: 'Modified Kadish B', tx: ex === 'high' ? '절제술 + 보조 CCRT/RT (고등급: 전신치료 고려)' : '내시경/개방 절제술 + 보조 RT(PORT)' };
        return { st: 'Modified Kadish A', tx: ex === 'high' ? '절제술 + 보조 RT(PORT) (±항암 고려)' : '내시경 절제술 + 보조 RT (완전절제 저등급 T1은 관찰 Cat 2B)' };
      }
    }
  },
  {
    id: 'eac',
    name: '외이도·측두골암',
    en: 'EAC / Temporal Bone Carcinoma',
    edition: 'Mod. Pittsburgh',
    summaryAxis: {
      tRule: '골벽·고막 저항선: 골미란 없음(T1) → 부분층/<0.5cm(T2) → 전층/중이·유양동(T3) → 와우·경막·안면마비(T4)',
      nRule: '림프절 전이 시 급격 악화 (T1N1=III, T2–4N+=IV)',
      stageIV: 'T4 N0 · T2–4 N+ · T1 N2–3 · M1 모두 Stage IV',
      txParadigm: 'En bloc 절제(Sleeve→LTBR→STBR/TTBR) + T3/T4/N+ 보조 RT'
    },
    logic: [
      '외이도암(주로 SCC)은 AJCC가 아닌 Modified University of Pittsburgh 병기를 사용합니다. 외이도 골벽과 고막이 해부학적 저항선 역할을 하므로 침범 깊이에 따라 절제 범위가 직결됩니다.',
      '부분층 골미란/<0.5cm 연조직(T2)은 외측부 측두골 절제(LTBR) 대상이며, 전층 골미란/중이·유양동 침범(T3)부터는 STBR 및 보조 방사선치료(PORT)가 고려됩니다.',
      '안면신경 마비, 경막, 와우, 추체첨, 중이 내측벽, 경동맥관, 경정맥공 침범 또는 >0.5cm 연조직 침범은 모두 T4이며, 림프절 전이(N+)는 극도로 불량한 예후 인자로 T2 이상에서 N1만 있어도 즉시 Stage IV가 됩니다.'
    ],
    tTable: [
      ['T1', '외이도에 국한, 골미란 및 연조직 확장 없음'],
      ['T2', '제한적(부분층, not full thickness) 외이도 골미란 또는 제한적(<0.5 cm) 연조직 침범'],
      ['T3', '외이도 골부 전층(full thickness) 미란(<0.5 cm 연조직 포함) 또는 중이강(middle ear)·유양동(mastoid) 침범'],
      ['T4', '와우(cochlea), 추체첨(petrous apex), 중이 내측벽, 경동맥관, 경정맥공, 경막(dura) 침범, >0.5 cm 연조직 침범, 또는 안면신경 마비 동반']
    ],
    nNote: 'N1(단일 동측 <3cm), N2a(단일 동측 3~6cm), N2b(다발 동측), N2c(반대측/양측), N3(>6cm). 핵심: T1N1=III기이지만 T2–4 N1은 모두 IV기!',
    stageTable: [
      ['Stage I', 'T1 N0 M0'],
      ['Stage II', 'T2 N0 M0'],
      ['Stage III', 'T3 N0 M0 또는 T1 N1 M0'],
      ['Stage IV', 'T4 N0 M0, T2–4 N+ M0, T1 N2–3 M0, 또는 Any T Any N M1']
    ],
    txTable: [
      ['T1, N0 (연골부 국한)', 'En bloc 외이도 소매절제술(Sleeve resection) 또는 LTBR'],
      ['T2, N0 (부분층 골미란)', '외측부 측두골 절제술(LTBR) ± 예방적 이하선/상부경부절제 (±고위험 시 PORT)'],
      ['T3, N0 (전층/중이·유양동)', 'LTBR 또는 측두골 아전절제술(STBR) + 이하선/경부절제 + 보조 RT(PORT)'],
      ['T4 / N+ / M1', 'STBR/TTBR + 이하선·경부절제(±안면신경 절제) + 보조 RT/CCRT | 절제불가: CCRT | M1: 전신항암']
    ],
    traps: [
      { title: '안면신경 마비 = 무조건 T4', desc: 'CT상 골 파괴가 크지 않아도 안면신경 마비(facial paralysis)가 동반되면 Modified Pittsburgh 기준 T4입니다.' },
      { title: 'T2N1 = Stage IV', desc: '외이도암은 림프절 예후가 매우 불량해 T1N1만 III기이고 T2~T4 N1은 모두 Stage IV입니다.' }
    ],
    calc: {
      extraLabel: '안면신경 마비 여부',
      extras: [
        { id: 'std', label: '안면신경 정상' },
        { id: 'fn_palsy', label: '안면신경 마비 동반 (T4 승급)' }
      ],
      compute: (T, N, M, ex) => {
        const effT = ex === 'fn_palsy' ? 'T4' : T;
        if (M !== 'M0') return { st: 'Stage IV (M1)', tx: '전신항암/면역치료 및 완화적 RT' };
        if (effT === 'T4' || N === 'N2' || N === 'N3' || (N === 'N1' && effT !== 'T1')) {
          return { st: `Stage IV (${effT} ${N})`, tx: '절제가능 시 STBR/TTBR + 이하선·경부절제 + 보조 RT/CCRT | 절제불가 시 CCRT' };
        }
        if (effT === 'T3' || (effT === 'T1' && N === 'N1')) {
          return { st: `Stage III (${effT} ${N})`, tx: 'LTBR/STBR + 이하선·경부절제 + 보조 RT(PORT)' };
        }
        if (effT === 'T2') return { st: 'Stage II (T2 N0)', tx: '외측부 측두골 절제술(LTBR) ± 이하선/예방적 상부경부절제' };
        return { st: 'Stage I (T1 N0)', tx: 'Sleeve resection (연골부 한정) 또는 LTBR' };
      }
    }
  },
  {
    id: 'cup',
    name: '원발부위불명암',
    en: 'Occult Primary / CUP (Neck)',
    edition: 'NCCN 2026 (Table 7 · AJCC 9판 연동)',
    summaryAxis: {
      tRule: '원발 미확인(T0) — 바이러스(EBV / HPV)가 숨은 원발 부위와 병기 체계를 분기',
      nRule: 'EBV+ = 비인두 9판 N | HPV+ = 구인두 9판 N(iENE·pN1a/b·pN2·pN3) | 둘 다(-) = Table 7',
      stageIV: 'EBV+/HPV+는 M1 전용 IV기 | 둘 다(-)는 T0N2=IVA, T0N3=IVB, M1=IVC',
      txParadigm: '경부절제 또는 RT/CCRT (EBV→비인두 표적 / HPV→구인두 표적, 전점막조사 지양)'
    },
    logic: [
      '원발부위불명 경부전이 편평상피암(CUP)은 육안·영상·편도절제·설근부 생검에서도 원발이 안 보이지만(T0), 림프절 조직의 EBV(EBER)와 HPV(p16 + HPV 특이검사) 결과가 숨은 원발 부위를 지시합니다.',
      'EBV(+)이면 비인두암(AJCC 9판) 체계로, HPV(+)이면 p16(+) 구인두암(AJCC 9판, 2026년 1월 발효: iENE 1단계↑ · pN1a/b·pN2·pN3) 체계로, 둘 다 음성이면 표준 경부림프절 체계(Table 7: T0N1=III, T0N2=IVA, T0N3=IVB, M1=IVC)로 병기를 나눕니다.',
      '방사선 조사 범위를 정할 때 불필요한 전점막조사(total mucosal irradiation)를 피하고, HPV+면 구인두, EBV+면 비인두만 표적 조사해 독성을 줄입니다(NCCN OCC-A).'
    ],
    tTable: [
      ['EBV(+) CUP', '비인두암 AJCC 9판 T0 기준 적용 (T0 N1=IB, T0 N2=II, T0 N3=III, M1a=IVA, M1b=IVB)'],
      ['HPV(+) CUP', '구인두암 p16(+) AJCC 9판(2026) T0 기준 적용 (cT0 cN1=I, cN2=II, cN3=III [iENE 1단계↑]; pN1a/b=I, pN2/pN3=II, M1=IV)'],
      ['EBV(-) / HPV(-)', 'NCCN Table 7 (ST-16) 적용 (T0 N1=III, T0 N2=IVA, T0 N3=IVB, M1=IVC)']
    ],
    nNote: '반드시 p16 단독이 아닌 HPV 특이 검사(ISH/PCR)로 HPV 양성을 확정하며(NCCN 2026: p16+/HPV+ 일치 확인 권장), 낭성 경부 림프절은 영상유도 침생검(US/CT-guided)이 진단율이 높습니다.',
    stageTable: [
      ['EBV(+) T0', 'N1: Stage IB | N2: Stage II | N3: Stage III | M1a: IVA | M1b: IVB'],
      ['HPV(+) T0 (AJCC 9판)', 'cN1: I | cN2: II | cN3: III (iENE 1단계↑) | pN1a/b: I | pN2/pN3: II | M1: IV'],
      ['EBV(-)/HPV(-) T0', 'N1: Stage III | N2: Stage IVA | N3: Stage IVB | M1: Stage IVC']
    ],
    txTable: [
      ['N1 (단일 ≤3cm, ENE-)', '경부절제술 (위험인자 시 PORT/CCRT) 또는 근치적 RT (바이러스에 따라 원발 의심부위 표적)'],
      ['N2–N3 (EBV+/HPV+)', 'EBV+: 비인두 프로토콜(유도항암→CCRT Cat 1) | HPV+: 구인두 프로토콜(CCRT 또는 수술+보조치료)'],
      ['N2–N3 (EBV-/HPV-) / M1', '경부절제+보조치료 또는 CCRT(Cisplatin Cat 1) | 절제불가/M1: 전신항암·면역치료']
    ],
    traps: [
      { title: 'p16 단독 vs HPV 특이검사', desc: '원발부위불명암에서 p16 양성만으로는 충분치 않으며, HPV 특이검사로 확진해야 HPV(+)로 분류합니다(NCCN OCC-1).' },
      { title: '전점막조사(Total mucosal irradiation) 지양', desc: 'EBV+면 비인두, HPV+면 구인두에 집중 조사해 연하곤란/구강건조 합병증을 줄입니다.' }
    ],
    calc: {
      extraLabel: '바이러스 상태 (EBV / HPV)',
      extras: [
        { id: 'ebv', label: 'EBV(+) → 비인두 9판' },
        { id: 'hpv', label: 'HPV(+) → 구인두 p16+ 9판(2026)' },
        { id: 'neg', label: 'EBV(-)/HPV(-) → Table 7' }
      ],
      compute: (T, N, M, ex) => {
        if (T === 'EBV(+)' || ex === 'ebv') {
          if (M !== 'M0') return { st: 'EBV+ Stage IVA/IVB (M1)', tx: 'Cisplatin/Gemcitabine + Toripalimab 또는 유도항암→RT' };
          if (N === 'N3') return { st: 'EBV+ Stage III (NPC 9판)', tx: 'Induction chemo(Cis/Gem 또는 TPF) → CCRT (비인두 표적)' };
          if (N === 'N2') return { st: 'EBV+ Stage II (NPC 9판)', tx: 'Induction chemo → CCRT (비인두 표적)' };
          return { st: 'EBV+ Stage IB (NPC 9판)', tx: 'CCRT (비인두 표적)' };
        }
        if (T === 'HPV(+)' || ex === 'hpv') {
          if (M !== 'M0') return { st: 'HPV+ Stage IV (M1)', tx: '전신항암/면역치료 (Pembrolizumab 기반)' };
          if (N === 'N3') return { st: 'HPV+ Stage III (OPX 9판 cN3)', tx: 'CCRT 선호 (구인두 표적; pN3일 경우 Stage II)' };
          if (N === 'N2') return { st: 'HPV+ Stage II (OPX 9판)', tx: 'CCRT 또는 경부절제+보조치료 (구인두 표적, PORT ≤6주)' };
          return { st: 'HPV+ Stage I (OPX 9판)', tx: '경부절제 또는 근치적 RT (구인두 표적)' };
        }
        if (M !== 'M0') return { st: 'Non-viral Stage IVC (M1)', tx: '전신항암/면역치료' };
        if (N === 'N3') return { st: 'Non-viral Stage IVB (Table 7)', tx: 'CCRT(Cat 1) 또는 경부절제+보조 CCRT' };
        if (N === 'N2') return { st: 'Non-viral Stage IVA (Table 7)', tx: '경부절제+보조치료 또는 CCRT(Cat 1)' };
        return { st: 'Non-viral Stage III (Table 7)', tx: '경부절제 또는 근치적 RT (전점막조사 지양)' };
      }
    }
  }
];

const CROSS_QUIZ = [
  { q: '1. 설암(구강암) 크기가 3 cm이고 침범 깊이(DOI)가 12 mm일 때 T 병기는?', opts: ['T1', 'T2', 'T3', 'T4a', 'T4b'], ans: 2, exp: '구강암에서 2~4 cm라도 DOI가 10 mm를 초과하면 T3로 분류합니다.' },
  { q: '2. 비인두암(AJCC 9판)에서 T4 N3 M0의 병기는?', opts: ['Stage II', 'Stage III', 'Stage IVA', 'Stage IVB', 'Stage IVC'], ans: 1, exp: '비인두암 9판에서 Stage IV는 M1 전용(IVA=M1a, IVB=M1b)이며, T4 또는 N3(M0)는 Stage III입니다.' },
  { q: '3. p16(+) 구인두암에서 cT2, 양측 경부 림프절 4 cm 전이, M0일 때 AJCC 8판 임상 병기는?', opts: ['Stage I', 'Stage II', 'Stage III', 'Stage IVA', 'Stage IVB'], ans: 1, exp: 'p16(+) 구인두암 임상 병기(cN)에서 양측 ≤6 cm는 cN2이며, T0–2 cN2 M0는 Stage II입니다.' },
  { q: '4. p16(+) 구인두암 수술 후 병리 검사에서 전이 림프절이 5개 확인되었다. AJCC 8판 pN 병기는?', opts: ['pN1', 'pN2', 'pN2b', 'pN3a', 'pN3b'], ans: 1, exp: 'p16(+) 구인두암의 병리적 N 병기(pN)는 크기·측성이 아니라 개수(≤4개 pN1, ≥5개 pN2)만 사용합니다.' },
  { q: '5. p16(-) 구인두암에서 2.5 cm 단일 동측 림프절에 명백한 임상적 피막외침범(ENE)이 있는 경우 cN 병기는?', opts: ['cN1', 'cN2a', 'cN2b', 'cN3a', 'cN3b'], ans: 4, exp: '표준 두경부암(구강·p16- 구인두·하인두·후두·부비동·타액선)에서는 임상적으로 명백한 ENE가 있으면 크기와 무관하게 cN3b입니다.' },
  { q: '6. 하인두암 3 cm 종양에서 편측 후두 고정(hemilarynx fixation)이 관찰될 때 T 병기는?', opts: ['T1', 'T2', 'T3', 'T4a', 'T4b'], ans: 2, exp: '하인두암에서 크기가 4 cm 이하라도 편측 후두 고정 또는 식도 점막 침범이 있으면 T3입니다.' },
  { q: '7. 갑상연골 외측피질을 관통하고 후두 기능을 상실한 성문암(T4a N0 M0)의 표준 일차 치료는?', opts: ['내시경 레이저 절제', '방사선치료 단독', '후두전절제술 + 경부절제 + 보조치료', '유도항암 후 관찰', '방사성요오드 치료'], ans: 2, exp: 'T4a 후두암은 연골 외측피질 관통으로 기능 보존이 어려워 후두전절제술 및 보조 RT/CCRT가 표준입니다.' },
  { q: '8. 이하선암 크기가 1.5 cm이지만 안면신경 마비를 동반한 경우 T 병기는?', opts: ['T1', 'T2', 'T3', 'T4a', 'T4b'], ans: 3, exp: '주타액선암에서 안면신경·피부·하악골·외이도 침범은 크기와 무관하게 T4a입니다.' },
  { q: '9. 비강 점막에 국한된 1 cm 크기의 점막 흑색종(Mucosal Melanoma)의 T 병기는?', opts: ['Tis', 'T1', 'T2', 'T3', 'T4a'], ans: 3, exp: '점막 흑색종은 얇아도 예후가 나빠 T1/T2 범주가 없으며 T3부터 시작합니다.' },
  { q: '10. 40세 유두갑상선암(DTC) 환자에게 폐전이가 발견되었다. AJCC 8판 병기는?', opts: ['Stage I', 'Stage II', 'Stage III', 'Stage IVA', 'Stage IVB'], ans: 1, exp: '분화갑상선암 55세 미만에서는 원격전이(M1)가 있어도 Stage II입니다.' },
  { q: '11. 비강·사골동암에서는 T3이지만, 상악동암에서는 T4a로 분류되는 구조물은?', opts: ['안와 내벽', '경구개', '사상판(cribriform plate)', '상악동 후벽', '중비도'], ans: 2, exp: '사상판 침범은 비강·사골동암에서는 인접 구조물로 T3이지만, 상악동암에서는 상방 진행으로 T4a입니다.' },
  { q: '12. 다음 중 AJCC 8판(비인두는 9판)에서 Stage IV가 M1(원격전이) 전용인 암종 조합은?', opts: ['구강암, 후두암', 'p16(+) 구인두암, 비인두암(9판)', '하인두암, 수질암', '주타액선암, 상악동암', 'p16(-) 구인두암, 미분화갑상선암'], ans: 1, exp: 'p16(+) 구인두암(8판)과 비인두암(9판)은 비전이성(M0) 최대 병기가 Stage III이며 Stage IV는 오직 M1 전용입니다.' },
  { q: '13. Modified University of Pittsburgh 병기에서 골 파괴는 경미하나 안면신경 마비를 동반한 외이도암의 T 병기는?', opts: ['T1', 'T2', 'T3', 'T4', 'TX'], ans: 3, exp: 'Modified Pittsburgh 기준에서 안면신경 마비(facial paralysis) 동반은 골 파괴 정도와 무관하게 T4입니다.' },
  { q: '14. 후각신경모세포종(ONB)에서 사상판을 넘어 전두개저·두개내를 침범(N0 M0)한 Modified Kadish 병기와 표준 치료 원칙은?', opts: ['Kadish B, 관찰', 'Kadish C, 항암 단독', 'Kadish C, 절제(CFR/내시경)+보조 RT(±유도/보조 항암)', 'Kadish D, 수술 단독', 'Kadish A, RT 단독'], ans: 2, exp: '안와·두개저·두개내 침범은 Kadish C이며, 항암 단독이 아니라 절제술 + 보조 RT(±유도/보조 항암) 다학제 치료가 표준입니다.' },
  { q: '15. 원발부위불명 경부전이 편평상피암(CUP)에서 p16 양성만 확인되었을 때 NCCN v1.2026 권고 원칙은?', opts: ['즉시 전점막조사 시행', 'HPV 특이검사로 확진 후 구인두 표적 치료', '무조건 비인두암 9판 적용', '수술 금지', 'RAI 시행'], ans: 1, exp: 'NCCN OCC-1에 따라 p16+ 원발불명암은 HPV 특이검사로 확진해야 하며, 확정 시 전점막조사를 피하고 구인두를 표적으로 조사합니다.' }
];


// === Pastel Heatmap Matrix Definitions (verified against NCCN v1.2026 ST-1~ST-19 & AJCC 8th/9th) ===
const STD_MATRIX = {
  title: 'AJCC 8판 표준 병기 (M0 기준)',
  cols: ['N0', 'N1', 'N2', 'N3'],
  rows: [
    { t: 'T1', cells: ['I', 'III', 'IVA', 'IVB'] },
    { t: 'T2', cells: ['II', 'III', 'IVA', 'IVB'] },
    { t: 'T3', cells: ['III', 'III', 'IVA', 'IVB'] },
    { t: 'T4a', cells: ['IVA', 'IVA', 'IVA', 'IVB'] },
    { t: 'T4b', cells: ['IVB', 'IVB', 'IVB', 'IVB'] }
  ],
  m1: [{ m: 'M1', label: 'Any T · Any N · M1 = Stage IVC' }],
  caption: '표는 M0 기준. Tis N0 M0 = Stage 0. cN/pN 모두 ENE(+) 시 N2a~N3b로 상향.'
};

const MATRIX_DEFS = {
  oral: [STD_MATRIX],
  opx_neg: [STD_MATRIX],
  hypo: [STD_MATRIX],
  supraglottis: [STD_MATRIX],
  glottis: [STD_MATRIX],
  subglottis: [STD_MATRIX],
  maxillary: [STD_MATRIX],
  nasal_ethmoid: [STD_MATRIX],
  salivary: [
    {
      title: '타액선암 AJCC 9판 (2026, 주·소타액선 통합 · M0 기준)',
      cols: ['N0', 'N1 (1–3개, ENE-)', 'N2 (≥4개 or ENE+)'],
      rows: [
        { t: 'T1', cells: ['I', 'IIIA', 'IIIB'] },
        { t: 'T2', cells: ['II', 'IIIA', 'IIIB'] },
        { t: 'T3', cells: ['IIIA', 'IIIB', 'IIIB'] },
        { t: 'T4a', cells: ['IIIA', 'IIIB', 'IIIB'] },
        { t: 'T4b', cells: ['IIIA', 'IIIB', 'IIIB'] }
      ],
      m1: [{ m: 'M1', label: 'Any T · Any N · M1 = Stage IV (9판 M1 전용)' }],
      caption: '9판: N3 폐지, 주·소타액선 통합(단, EPE→T3는 주타액선 전용). T4b는 절제불가로 근치적 RT 중심.'
    }
  ],
  npc: [
    {
      title: '비인두암 AJCC 9판 (2021, M0 기준)',
      cols: ['N0', 'N1', 'N2', 'N3'],
      rows: [
        { t: 'T0', cells: ['—', 'IB', 'II', 'III'] },
        { t: 'T1', cells: ['IA', 'IB', 'II', 'III'] },
        { t: 'T2', cells: ['IA', 'IB', 'II', 'III'] },
        { t: 'T3', cells: ['II', 'II', 'II', 'III'] },
        { t: 'T4', cells: ['III', 'III', 'III', 'III'] }
      ],
      m1: [
        { m: 'M1a', label: 'M1a (≤3개 부위) = Stage IVA' },
        { m: 'M1b', label: 'M1b (>3개 부위) = Stage IVB' }
      ],
      caption: '9판: T4/N3 M0 = Stage III. Stage IV는 M1 전용. N3에 advanced rENE 신설.'
    }
  ],
  opx_pos: [
    {
      title: 'Clinical stage (cTNM, M0 기준)',
      cols: ['N0', 'N1', 'N2', 'N3'],
      rows: [
        { t: 'T0', cells: ['—', 'I', 'II', 'III'] },
        { t: 'T1', cells: ['I', 'I', 'II', 'III'] },
        { t: 'T2', cells: ['I', 'I', 'II', 'III'] },
        { t: 'T3', cells: ['II', 'II', 'II', 'III'] },
        { t: 'T4', cells: ['III', 'III', 'III', 'III'] }
      ],
      m1: [{ m: 'M1', label: 'Any T · Any N · M1 = Stage IV' }],
      caption: '9판 cN1: 동측 ≤6cm | cN2: 양측/반대측 ≤6cm | cN3: >6cm. 명확한 iENE(+) 시 1단계 상향(cN1→cN2, cN2→cN3).'
    },
    {
      title: 'Pathological stage (pTNM, AJCC 9판 2026 · M0 기준)',
      cols: ['pN0', 'pN1a/b', 'pN2', 'pN3'],
      rows: [
        { t: 'T0', cells: ['—', 'I', 'II', 'II'] },
        { t: 'T1', cells: ['I', 'I', 'II', 'II'] },
        { t: 'T2', cells: ['I', 'I', 'II', 'II'] },
        { t: 'T3', cells: ['II', 'II', 'II', 'III'] },
        { t: 'T4', cells: ['III', 'III', 'III', 'III'] }
      ],
      m1: [{ m: 'M1', label: 'Any T · Any N · M1 = Stage IV' }],
      caption: '9판 신설: pN1a(1개,ENE-) · pN1b(2–4개,ENE-) · pN2(>4개ENE- or 1–4개ENE+) · pN3(>4개+ENE+).'
    }
  ],
  melanoma: [
    {
      title: '점막 흑색종 (AJCC 8판 — 공식 Stage Group 없음)',
      cols: ['N0', 'N1'],
      rows: [
        { t: 'T3', cells: ['T3 N0', 'T3 N1'] },
        { t: 'T4a', cells: ['T4a N0', 'T4a N1'] },
        { t: 'T4b', cells: ['T4b N0', 'T4b N1'] }
      ],
      m1: [{ m: 'M1', label: 'Any T · Any N · M1 (원격전이)' }],
      caption: 'T1/T2 없음(점막 국한도 T3). AJCC 8판(ST-19)은 공식 예후 병기군 미제시.'
    }
  ],
  thyroid: [
    {
      title: 'DTC (유두/여포암) · 55세 이상 (M0 기준)',
      extraId: 'dtc_o55',
      cols: ['N0', 'N1a / N1b'],
      rows: [
        { t: 'T1', cells: ['I', 'II'] },
        { t: 'T2', cells: ['I', 'II'] },
        { t: 'T3a', cells: ['II', 'II'] },
        { t: 'T3b', cells: ['II', 'II'] },
        { t: 'T4a', cells: ['III', 'III'] },
        { t: 'T4b', cells: ['IVA', 'IVA'] }
      ],
      m1: [{ m: 'M1', label: '≥55세 M1 = Stage IVB | <55세 M0=I, M1=II' }],
      caption: 'DTC <55세는 M0 전부 Stage I, M1은 Stage II (III/IV기 없음).'
    },
    {
      title: 'MTC (수질암, 연령 무관) · ATC (미분화암)',
      extraId: 'mtc',
      cols: ['N0', 'N1a (중심)', 'N1b (측경부)'],
      rows: [
        { t: 'T1', cells: ['I', 'III', 'IVA'] },
        { t: 'T2', cells: ['II', 'III', 'IVA'] },
        { t: 'T3', cells: ['II', 'III', 'IVA'] },
        { t: 'T4a', cells: ['IVA', 'IVA', 'IVA'] },
        { t: 'T4b', cells: ['IVB', 'IVB', 'IVB'] }
      ],
      m1: [{ m: 'M1', label: 'MTC M1 = Stage IVC | ATC: 국한 IVA · 외침범/N+ IVB · M1 IVC' }],
      caption: 'ATC(미분화암)는 모든 환자가 Stage IV(IVA/IVB/IVC)로 시작.'
    }
  ],
  onb: [
    {
      title: 'Modified Kadish (ONB / Esthesioneuroblastoma)',
      cols: ['N0 (M0)', 'N1 (경부 LN)'],
      rows: [
        { t: 'A', cells: ['IA', 'IVB'] },
        { t: 'B', cells: ['II', 'IVB'] },
        { t: 'C', cells: ['III', 'IVB'] }
      ],
      m1: [{ m: 'M1', label: 'Kadish D: 경부 LN(N+) 또는 원격전이(M1)' }],
      caption: '색상 의미: A(비강 국한) / B(부비동) / C(안와·두개저·두개내) / D(전이). 우측 열 N+는 실제 병기 Kadish D.'
    }
  ],
  eac: [
    {
      title: 'Modified University of Pittsburgh (EAC / 측두골암, M0 기준)',
      cols: ['N0', 'N1 (<3cm)', 'N2 (3~6/다발/양측)', 'N3 (>6cm)'],
      rows: [
        { t: 'T1', cells: ['I', 'III', 'IVA', 'IVA'] },
        { t: 'T2', cells: ['II', 'IVA', 'IVA', 'IVA'] },
        { t: 'T3', cells: ['III', 'IVA', 'IVA', 'IVA'] },
        { t: 'T4', cells: ['IVA', 'IVA', 'IVA', 'IVA'] }
      ],
      m1: [{ m: 'M1', label: 'Any T · Any N · M1 = Stage IV' }],
      caption: '실제 Pittsburgh 표기는 IV 단일(세분 없음). T2~T4 N1도 모두 Stage IV! 안면신경 마비 = T4.'
    }
  ],
  cup: [
    {
      title: '원발부위불명암 (CUP, T0 — 바이러스별 3갈래 병기)',
      cols: ['N1', 'N2', 'N3'],
      rows: [
        { t: 'EBV(+)', cells: ['IB', 'II', 'III'] },
        { t: 'HPV(+)', cells: ['I', 'II', 'III'] },
        { t: '둘다(-)', cells: ['III', 'IVA', 'IVB'] }
      ],
      m1: [{ m: 'M1', label: 'EBV+: M1a=IVA / M1b=IVB | HPV+: M1=IV | 둘다(-): M1=IVC' }],
      caption: 'EBV+는 비인두 9판, HPV+는 구인두 9판(2026: cN iENE 1단계↑ · pN1a/b·pN2·pN3), 둘다(-)는 NCCN Table 7 (ST-16) 기준.'
    }
  ]
};


// === Treatment SVG Icons (OS-independent crisp inline SVGs) ===
const TX_ICONS = {
  op: {
    label: '수술',
    cls: 'tx-op',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 4L9 14l-2 6 6-2L23 8a2.8 2.8 0 0 0-4-4z"/><path d="M7 17l-4 4"/></svg>'
  },
  rt: {
    label: 'RT',
    cls: 'tx-rt',
    svg: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="2.2"/><path d="M12 3a9 9 0 0 0-7.8 4.5l4.2 2.4A4.2 4.2 0 0 1 12 7.8V3z"/><path d="M19.8 7.5A9 9 0 0 0 12 3v4.8a4.2 4.2 0 0 1 3.6 2.1l4.2-2.4z" opacity="0.25"/><path d="M16.2 19.8A9 9 0 0 0 21 12h-4.8a4.2 4.2 0 0 1-2.1 3.6l2.1 4.2z"/><path d="M3 12a9 9 0 0 0 4.8 7.8l2.1-4.2A4.2 4.2 0 0 1 7.8 12H3z" opacity="0.25"/><path d="M7.8 19.8A9 9 0 0 0 16.2 19.8l-2.1-4.2a4.2 4.2 0 0 1-4.2 0l-2.1 4.2z" opacity="0.25"/><path d="M12 7.8a4.2 4.2 0 0 1 3.6 2.1l4.2-2.4A9 9 0 0 0 12 3v4.8z" opacity="0.85"/></svg>'
  },
  ct: {
    label: '항암',
    cls: 'tx-ct',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="9" width="16" height="6" rx="3" transform="rotate(-45 12 12)"/><line x1="9.5" y1="9.5" x2="14.5" y2="14.5"/></svg>'
  },
  ccrt: {
    label: 'CCRT',
    cls: 'tx-ccrt',
    svg: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="12" r="2"/><path d="M9 5a7 7 0 0 0-6 3.5l3.1 1.8A3.5 3.5 0 0 1 9 8.5V5z"/><path d="M12.2 18A7 7 0 0 0 15.8 12h-3.4a3.5 3.5 0 0 1-1.6 2.9L12.2 18z"/><path d="M5.8 18L7.2 15A3.5 3.5 0 0 1 5.6 12H2.2A7 7 0 0 0 5.8 18z" opacity="0.45"/><rect x="16" y="7" width="6" height="10" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><line x1="16" y1="12" x2="22" y2="12" stroke="currentColor" stroke-width="1.8"/></svg>'
  },
  rai: {
    label: 'RAI',
    cls: 'tx-rai',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="2" fill="currentColor"/><ellipse cx="12" cy="12" rx="9" ry="4"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-60 12 12)"/></svg>'
  }
};

function renderTxBadge(key) {
  const it = TX_ICONS[key];
  if (!it) return '';
  return `<span class="tx-badge ${it.cls}" title="${it.label}">${it.svg}<span>${it.label}</span></span>`;
}

function renderTxSequence(seq) {
  if (!seq || !seq.length) return '';
  return seq.map(tok => {
    if (tok === '/' || tok === '→' || tok === '+') {
      return `<span class="tx-sep">${tok}</span>`;
    }
    return renderTxBadge(tok);
  }).join('');
}

function renderTxLegendHTML() {
  return `
    <div class="tx-legend-bar">
      <span style="color:var(--muted); font-weight:700;">치료 아이콘:</span>
      ${renderTxBadge('op')}<span>수술</span>
      ${renderTxBadge('rt')}<span>방사선(RT)</span>
      ${renderTxBadge('ct')}<span>항암·면역</span>
      ${renderTxBadge('ccrt')}<span>동시항암RT(CCRT)</span>
      ${renderTxBadge('rai')}<span>방사성요오드(RAI)</span>
      <span style="color:var(--muted); margin-left:6px;">( <strong>/</strong> = 선택 · <strong>→</strong> = 순차 · <strong>+</strong> = 병행 )</span>
    </div>`;
}

// Returns token array for a given cell based on NCCN v1.2026
function getCellTxSeq(cancerId, t, n, m, mIdx = 0) {
  if (m === 'M1a') return cancerId === 'npc' ? ['ct', '→', 'rt'] : ['ct'];
  if (m === 'M1b') return ['ct'];
  if (m === 'M1') {
    if (cancerId === 'thyroid') return mIdx === 0 ? ['op', '+', 'rai', '/', 'ct'] : ['ct'];
    return ['ct'];
  }
  const cleanN = n.replace('pN', 'N');
  switch (cancerId) {
    case 'oral':
      if ((t === 'T1' || t === 'T2') && cleanN === 'N0') return ['op'];
      if (t === 'T4b' || cleanN === 'N3') return ['ccrt'];
      return ['op', '→', 'ccrt'];
    case 'npc':
      if (t === 'T1' && cleanN === 'N0') return ['rt'];
      if (t === 'T2' && cleanN === 'N0') return ['rt', '/', 'ccrt'];
      if (cleanN === 'N1' || (t === 'T3' && cleanN === 'N0')) return ['ccrt'];
      return ['ct', '→', 'ccrt'];
    case 'opx_pos':
      if ((t === 'T0' || t === 'T1' || t === 'T2') && (cleanN === 'N0' || cleanN === 'N1' || cleanN === 'N1a/b')) return ['op', '/', 'rt'];
      return ['ccrt', '/', 'op'];
    case 'opx_neg':
      if ((t === 'T1' || t === 'T2') && (cleanN === 'N0' || cleanN === 'N1')) return ['op', '/', 'rt'];
      if (t === 'T4b') return ['ccrt'];
      return ['ccrt', '/', 'op'];
    case 'hypo':
      if ((t === 'T1' || t === 'T2') && cleanN === 'N0') return ['rt', '/', 'op'];
      if (t === 'T4a') return ['op', '→', 'ccrt'];
      if (t === 'T4b') return ['ccrt'];
      return ['ct', '→', 'rt', '/', 'ccrt'];
    case 'supraglottis':
      if ((t === 'T1' || t === 'T2') && cleanN === 'N0') return ['op', '/', 'rt'];
      if (t === 'T4a') return ['op', '→', 'ccrt'];
      if (t === 'T4b') return ['ccrt'];
      return ['ccrt'];
    case 'glottis':
      if ((t === 'T1' || t === 'T2') && cleanN === 'N0') return ['op', '/', 'rt'];
      if (t === 'T4a') return ['op', '→', 'ccrt'];
      if (t === 'T4b') return ['ccrt'];
      return ['ccrt'];
    case 'subglottis':
      if ((t === 'T1' || t === 'T2') && cleanN === 'N0') return ['rt'];
      if (t === 'T4a') return ['op', '→', 'ccrt'];
      if (t === 'T4b') return ['ccrt'];
      return ['op', '→', 'rt'];
    case 'maxillary':
      if ((t === 'T1' || t === 'T2') && cleanN === 'N0') return ['op'];
      if (t === 'T4b' || cleanN === 'N3') return ['ccrt'];
      return ['op', '→', 'rt'];
    case 'nasal_ethmoid':
      if ((t === 'T1' || t === 'T2') && cleanN === 'N0') return ['op'];
      if (t === 'T4b' || cleanN === 'N3') return ['ccrt'];
      return ['op', '→', 'rt'];
    case 'salivary':
      if ((t === 'T1' || t === 'T2') && cleanN === 'N0') return ['op'];
      if (t === 'T4b') return ['rt'];
      return ['op', '→', 'rt'];
    case 'melanoma':
      if (t === 'T4b') return ['rt', '/', 'ct'];
      return ['op', '→', 'rt'];
    case 'thyroid':
      if (mIdx === 1) return t === 'T4b' ? ['rt', '/', 'ct'] : ['op'];
      if ((t === 'T1' || t === 'T2') && cleanN === 'N0') return ['op'];
      if (t === 'T4b') return ['op', '+', 'rai', '/', 'rt'];
      return ['op', '+', 'rai'];
    case 'onb':
      if (cleanN === 'N1') return ['op', '→', 'ccrt'];
      if (t === 'C') return ['ct', '→', 'op', '→', 'rt'];
      return ['op', '→', 'rt'];
    case 'eac':
      if ((t === 'T1' || t === 'T2') && cleanN === 'N0') return ['op'];
      if (t === 'T3' && cleanN === 'N0') return ['op', '→', 'rt'];
      return ['op', '→', 'ccrt'];
    case 'cup':
      if (t === 'EBV(+)') return cleanN === 'N1' ? ['ccrt'] : ['ct', '→', 'ccrt'];
      if (cleanN === 'N1') return ['op', '/', 'rt'];
      return ['op', '→', 'ccrt'];
    default:
      return ['op'];
  }
}


// === Visual Pastel T & N Staging Matrices (Matching Tumor Size × DOI style) ===
const STD_N_VISUAL = {
  title: '2. N staging (표준 두경부 cN vs pN)',
  subtitle: 'Size / Laterality × ENE (피막외침범)',
  cols: ['ENE(-)', '임상 cENE(+)', '병리 pENE(+)'],
  rows: [
    { label: '단일 동측 ≤3 cm', cells: [{ code: 'N1', cls: 'tn-1' }, { code: 'cN3b', cls: 'tn-4b' }, { code: 'pN2a', cls: 'tn-2', note: '함정!' }] },
    { label: '단일 동측 >3~6 cm', cells: [{ code: 'N2a', cls: 'tn-2' }, { code: 'cN3b', cls: 'tn-4b' }, { code: 'pN3b', cls: 'tn-4b' }] },
    { label: '다발 동측 ≤6 cm', cells: [{ code: 'N2b', cls: 'tn-2' }, { code: 'cN3b', cls: 'tn-4b' }, { code: 'pN3b', cls: 'tn-4b' }] },
    { label: '양측 / 반대측 ≤6 cm', cells: [{ code: 'N2c', cls: 'tn-2' }, { code: 'cN3b', cls: 'tn-4b' }, { code: 'pN3b', cls: 'tn-4b' }] },
    { label: '임의 >6 cm', cells: [{ code: 'N3a', cls: 'tn-3' }, { code: 'cN3b', cls: 'tn-4b' }, { code: 'pN3b', cls: 'tn-4b' }] }
  ],
  footer: '핵심 함정: 단일 동측 ≤3cm + pENE(+) = pN2a (vs cENE(+) = cN3b). *윤상연골 하연 기준 U/L 부기 가능.'
};

const TN_VISUALS = {
  oral: {
    t: {
      title: '1. T staging (구강암)',
      subtitle: 'Tumor size × Depth of invasion (DOI)',
      cols: ['≤5 mm', '>5–10 mm', '>10 mm'],
      rows: [
        { label: '≤2 cm', cells: [{ code: 'T1', cls: 'tn-1' }, { code: 'T2', cls: 'tn-2' }, { code: 'T2', cls: 'tn-2' }] },
        { label: '>2–4 cm', cells: [{ code: 'T2', cls: 'tn-2' }, { code: 'T2', cls: 'tn-2' }, { code: 'T3', cls: 'tn-3' }] },
        { label: '>4 cm', cells: [{ code: 'T3', cls: 'tn-3' }, { code: 'T3', cls: 'tn-3' }, { code: 'T4a', cls: 'tn-4a' }] }
      ],
      banners: [
        { code: 'T4a', cls: 'tn-4a', text: '피질골 관통(하악/상악) · 상악동 · 안면 피부 (단순 치조골 표층 미란 제외)' },
        { code: 'T4b', cls: 'tn-4b', text: '저작공간(masticator space) · 익돌판 · 두개저 · 내경동맥(ICA) 감쌈' }
      ],
      footer: '인접 구조물 침범이 없는 경우의 T category (DOI ≠ tumor thickness).'
    },
    n: STD_N_VISUAL
  },
  npc: {
    t: {
      title: '1. T staging (비인두암 AJCC 9판)',
      subtitle: '해부학적 장벽 침범 단계 (크기 무관)',
      cols: ['핵심 침범 영역'],
      rows: [
        { label: '비인두 · 비강 · 구인두', cells: [{ code: 'T1', cls: 'tn-1', note: 'PPS(-)' }] },
        { label: '인두곁공간(PPS) · 내/외측익돌근 · 척추전근', cells: [{ code: 'T2', cls: 'tn-2' }] },
        { label: '두개저 골 · 경추 · 익돌판(뼈) · 부비동', cells: [{ code: 'T3', cls: 'tn-3' }] },
        { label: '두개내 · CN · 하인두 · 안와 · 이하선 · 외측익돌근 너머', cells: [{ code: 'T4', cls: 'tn-4a' }] }
      ],
      footer: 'T0 = 원발 미확인 + EBV(+) 경부 림프절. 외측익돌근 자체는 T2, 전외측면 너머는 T4.'
    },
    n: {
      title: '2. N staging (비인두암 AJCC 9판)',
      subtitle: '위치 / 측성 × N3 위험인자(>6cm · 윤상연골 아래 · adv rENE)',
      cols: ['≤6cm · 위 · rENE(-)', '>6cm / 윤상연골↓ / adv rENE(+)'],
      rows: [
        { label: '인두후 LN (편측·양측)', cells: [{ code: 'N1', cls: 'tn-1' }, { code: 'N3', cls: 'tn-4a' }] },
        { label: '편측 경부 LN', cells: [{ code: 'N1', cls: 'tn-1' }, { code: 'N3', cls: 'tn-4a' }] },
        { label: '양측 경부 LN', cells: [{ code: 'N2', cls: 'tn-2' }, { code: 'N3', cls: 'tn-4a' }] }
      ],
      footer: '9판 신설: 근육·피부·신경혈관다발 침범 동반 advanced radiologic ENE → N3.'
    }
  },
  opx_pos: {
    t: {
      title: '1. T staging (구인두암 p16+)',
      subtitle: '크기 기준 × 인접 침범 (T4a/T4b 통합)',
      cols: ['판정 기준'],
      rows: [
        { label: '≤2 cm', cells: [{ code: 'T1', cls: 'tn-1' }] },
        { label: '>2–4 cm', cells: [{ code: 'T2', cls: 'tn-2' }] },
        { label: '>4 cm 또는 후두개 설측면', cells: [{ code: 'T3', cls: 'tn-3' }] },
        { label: '후두 · 외재설근 · 내측익돌근 · 경구개 · 하악 이상', cells: [{ code: 'T4', cls: 'tn-4a' }] }
      ],
      footer: '설근부암의 후두개 설측면 확장은 후두 침범(T4)이 아니라 T3.'
    },
    n: {
      title: '2. N staging (구인두암 p16+ : AJCC 9판 2026)',
      subtitle: 'cN(iENE 1단계↑) vs pN(개수 × pENE)',
      cols: ['임상 cN (v9)', '병리 pN (v9)'],
      rows: [
        { label: '0개', cells: [{ code: 'cN0', cls: 'tn-0' }, { code: 'pN0', cls: 'tn-0' }] },
        { label: '동측≤6cm / 1–4개 ENE-', cells: [{ code: 'cN1', cls: 'tn-1' }, { code: 'pN1a(1)/1b(2–4)', cls: 'tn-1' }] },
        { label: '양·반대/iENE↑ / >4ENE-·1–4ENE+', cells: [{ code: 'cN2', cls: 'tn-2' }, { code: 'pN2', cls: 'tn-2' }] },
        { label: '>6cm·N2+iENE / >4개 AND ENE+', cells: [{ code: 'cN3', cls: 'tn-3' }, { code: 'pN3 (신설!)', cls: 'tn-4a' }] }
      ],
      footer: 'AJCC 9판(2026): pN3 신설 및 cN에 명확한 영상학적 ENE(iENE) 1단계 상향 반영.'
    }
  },
  opx_neg: {
    t: {
      title: '1. T staging (구인두암 p16-)',
      subtitle: '크기 기준 × 인접 침범 (T4a / T4b 분리)',
      cols: ['판정 기준'],
      rows: [
        { label: '≤2 cm', cells: [{ code: 'T1', cls: 'tn-1' }] },
        { label: '>2–4 cm', cells: [{ code: 'T2', cls: 'tn-2' }] },
        { label: '>4 cm 또는 후두개 설측면', cells: [{ code: 'T3', cls: 'tn-3' }] },
        { label: '후두 · 외재설근 · 내측익돌근 · 경구개 · 하악', cells: [{ code: 'T4a', cls: 'tn-4a' }] },
        { label: '외측익돌근 · 익돌판 · 측방비인두 · 두개저 · ICA', cells: [{ code: 'T4b', cls: 'tn-4b' }] }
      ],
      footer: '내측익돌근 = T4a vs 외측익돌근 = T4b 구분 주의.'
    },
    n: STD_N_VISUAL
  },
  hypo: {
    t: {
      title: '1. T staging (하인두암)',
      subtitle: '아부위 수 · 크기 × 기능 / 층위 장벽',
      cols: ['판정 기준'],
      rows: [
        { label: '1개 아부위 국한 & ≤2 cm', cells: [{ code: 'T1', cls: 'tn-1' }] },
        { label: '>1개 아부위/인접 또는 >2–4 cm (고정-)', cells: [{ code: 'T2', cls: 'tn-2' }] },
        { label: '>4 cm · 편측후두 고정 · 식도 점막', cells: [{ code: 'T3', cls: 'tn-3' }] },
        { label: '갑상/윤상연골 · 설골 · 갑상선 · 식도근 · 중심연부', cells: [{ code: 'T4a', cls: 'tn-4a' }] },
        { label: '척추전근막 · 경동맥 감쌈 · 종격동', cells: [{ code: 'T4b', cls: 'tn-4b' }] }
      ],
      footer: '식도 점막(mucosa) = T3 vs 식도 근육층(muscle) = T4a.'
    },
    n: STD_N_VISUAL
  },
  supraglottis: {
    t: {
      title: '1. T staging (성문상암)',
      subtitle: '아부위 수 · 깊은 공간(PES/PGS) · 연골 장벽',
      cols: ['핵심 판정 기준'],
      rows: [
        { label: '1개 아부위 국한 + 정상 성대운동', cells: [{ code: 'T1', cls: 'tn-1' }] },
        { label: '>1개 아부위 / 성문 / 설근·이상와내측 (고정-)', cells: [{ code: 'T2', cls: 'tn-2' }] },
        { label: '성대고정 · 윤상후부 · PES · PGS · 내측피질', cells: [{ code: 'T3', cls: 'tn-3' }] },
        { label: '갑상연골 외측피질 관통 · 후두외 침범', cells: [{ code: 'T4a', cls: 'tn-4a' }] },
        { label: '척추전공간 · 경동맥 감쌈 · 종격동', cells: [{ code: 'T4b', cls: 'tn-4b' }] }
      ],
      footer: '풍부한 양측 림프망 → 조기(T1–2 N0)부터 양측 경부(Level II–IV) 치료 고려.'
    },
    n: STD_N_VISUAL
  },
  glottis: {
    t: {
      title: '1. T staging (성문암)',
      subtitle: '진성대 국한(T1a/b) · 성대운동 · 연골 피질 장벽',
      cols: ['핵심 판정 기준'],
      rows: [
        { label: '성대 국한 + 정상 운동 (전·후교련 포함)', cells: [{ code: 'T1a(1)/T1b(2)', cls: 'tn-1' }] },
        { label: '성문상/하 확장 및/또는 성대운동 제한', cells: [{ code: 'T2', cls: 'tn-2' }] },
        { label: '성대고정 · 성문주위강(PGS) · 갑상연골 내측피질', cells: [{ code: 'T3', cls: 'tn-3' }] },
        { label: '갑상연골 외측피질 관통 · 윤상연골 · 후두외', cells: [{ code: 'T4a', cls: 'tn-4a' }] },
        { label: '척추전공간 · 경동맥 감쌈 · 종격동', cells: [{ code: 'T4b', cls: 'tn-4b' }] }
      ],
      footer: '진성대는 림프관 극소 → T1–2 N0는 예방 경부치료 없이 TLM 또는 단독 RT.'
    },
    n: STD_N_VISUAL
  },
  subglottis: {
    t: {
      title: '1. T staging (성문하암)',
      subtitle: '성문하 국한 → 성대 확장 → 연골 침범(T4a)',
      cols: ['핵심 판정 기준'],
      rows: [
        { label: '성문하부(subglottis) 국한', cells: [{ code: 'T1', cls: 'tn-1' }] },
        { label: '성대 확장 (운동 정상 또는 제한)', cells: [{ code: 'T2', cls: 'tn-2' }] },
        { label: '성대고정 및/또는 갑상연골 내측피질', cells: [{ code: 'T3', cls: 'tn-3' }] },
        { label: '윤상/갑상연골 침범 및/또는 후두외 침범', cells: [{ code: 'T4a', cls: 'tn-4a' }] },
        { label: '척추전공간 · 경동맥 감쌈 · 종격동', cells: [{ code: 'T4b', cls: 'tn-4b' }] }
      ],
      footer: 'Level VI(기관주위/Delphian)·VII(상종격) 전이 흔함 → 수술 시 갑상선+중심경부절제 고려.'
    },
    n: STD_N_VISUAL
  },
  maxillary: {
    t: {
      title: '1. T staging (상악동암 · Maxillary)',
      subtitle: '점막 → 골미란 → 후벽/안와저/사골 → 전안와/익돌판/사상판',
      cols: ['핵심 침범 영역'],
      rows: [
        { label: '점막 국한 (골미란 · 골파괴 없음)', cells: [{ code: 'T1', cls: 'tn-1' }] },
        { label: '골미란/파괴 (경구개·중비도 포함, 후벽·익돌판 제외)', cells: [{ code: 'T2', cls: 'tn-2' }] },
        { label: '후벽 골 · 피하조직 · 안와저/내벽 · 익돌와 · 사골동', cells: [{ code: 'T3', cls: 'tn-3' }] },
        { label: '전안와 · 볼 피부 · 익돌판 · 측두하와 · 사상판! · 접형/전두동', cells: [{ code: 'T4a', cls: 'tn-4a', note: '사상판=T4a' }] },
        { label: '안와첨 · 경막 · 뇌 · 중두개와 · V2외 CN · 비인두 · 사대', cells: [{ code: 'T4b', cls: 'tn-4b' }] }
      ],
      footer: '핵심 차이: 상악동암은 사상판 침범이 T4a (비강·사골동은 T3) · 익돌와=T3 vs 익돌판=T4a.'
    },
    n: STD_N_VISUAL
  },
  nasal_ethmoid: {
    t: {
      title: '1. T staging (비강·사골동암)',
      subtitle: '골침범 무관 아부위 수 → 사상판/안와 → 전두개와/접형·전두',
      cols: ['핵심 침범 영역'],
      rows: [
        { label: '1개 아부위 국한 (골침범 유무 무관)', cells: [{ code: 'T1', cls: 'tn-1' }] },
        { label: '2개 아부위 또는 인접 비사골 복합체 (골침범 무관)', cells: [{ code: 'T2', cls: 'tn-2' }] },
        { label: '안와 내벽/저 · 상악동 · 구개 · 사상판!', cells: [{ code: 'T3', cls: 'tn-3', note: '사상판=T3' }] },
        { label: '전안와 · 코/볼 피부 · 최소 전두개와 · 익돌판 · 접형/전두동', cells: [{ code: 'T4a', cls: 'tn-4a' }] },
        { label: '안와첨 · 경막 · 뇌 · 중두개와 · V2외 CN · 비인두 · 사대', cells: [{ code: 'T4b', cls: 'tn-4b' }] }
      ],
      footer: '핵심 차이: 얇은 골벽 특성상 T1/T2는 골침범 무관 · 사상판=T3 (상악동암은 T4a).'
    },
    n: STD_N_VISUAL
  },
  salivary: {
    t: {
      title: '1. T staging (타액선암 AJCC 9판 주·소 통합)',
      subtitle: '크기 × 주타액선 육안적 EPE / 침범 구조',
      cols: ['실질 내 / 소타액선', '주타액선 육안적 EPE'],
      rows: [
        { label: '≤2 cm', cells: [{ code: 'T1', cls: 'tn-1' }, { code: 'T3', cls: 'tn-3' }] },
        { label: '>2–4 cm', cells: [{ code: 'T2', cls: 'tn-2' }, { code: 'T3', cls: 'tn-3' }] },
        { label: '>4 cm', cells: [{ code: 'T3', cls: 'tn-3' }, { code: 'T3', cls: 'tn-3' }] }
      ],
      banners: [
        { code: 'T4a', cls: 'tn-4a', text: '피부 · 피질골 · 연골 · 실질장기 · 기관/식도 · 명명신경(CN VII 등)' },
        { code: 'T4b', cls: 'tn-4b', text: 'ICA 감쌈 · 두개저 · 척추 · 두개내 · 안와첨 · 척추전 · 종격동 · 저작공간' }
      ],
      footer: '9판: 소타액선 통합(EPE→T3는 주타액선 전용). 현미경적 EPE 제외.'
    },
    n: {
      title: '2. N staging (타액선암 AJCC 9판 — N3 폐지)',
      subtitle: '전이 림프절 개수 × ENE (iENE / pENE)',
      cols: ['ENE(-)', 'ENE(+)'],
      rows: [
        { label: '0개 (pN0 최소 6개 검사)', cells: [{ code: 'N0', cls: 'tn-0' }, { code: '—', cls: 'tn-0' }] },
        { label: '1–3개 전이 LN', cells: [{ code: 'N1', cls: 'tn-1' }, { code: 'N2', cls: 'tn-4a' }] },
        { label: '≥4개 전이 LN', cells: [{ code: 'N2', cls: 'tn-2' }, { code: 'N2', cls: 'tn-4a' }] }
      ],
      footer: '9판 핵심: N3 폐지, Stage IV는 M1 전용(M0는 IIIA/IIIB).'
    }
  },
  melanoma: {
    t: {
      title: '1. T staging (점막 흑색종)',
      subtitle: 'T1/T2 없음 — T3부터 시작',
      cols: ['판정 기준'],
      rows: [
        { label: '점막/직하부 (두께·크기 무관)', cells: [{ code: 'T3', cls: 'tn-3', note: '최저 병기' }] },
        { label: '심부 연부조직 · 연골 · 골 · 피부', cells: [{ code: 'T4a', cls: 'tn-4a' }] },
        { label: '뇌 · 경막 · 두개저 · 하위 CN(IX-XII) · ICA', cells: [{ code: 'T4b', cls: 'tn-4b' }] }
      ],
      footer: '얇은 용종성 병변이라도 T1/T2가 없으므로 T3로 분류.'
    },
    n: {
      title: '2. N staging (점막 흑색종)',
      subtitle: '단순 이분법 (크기·개수 무관)',
      cols: ['판정'],
      rows: [
        { label: '림프절 전이 없음', cells: [{ code: 'N0', cls: 'tn-0' }] },
        { label: '림프절 전이 있음', cells: [{ code: 'N1', cls: 'tn-4a' }] }
      ],
      footer: '공식 Prognostic Stage Groups 없음 (AJCC 8판 ST-19).'
    }
  },
  thyroid: {
    t: {
      title: '1. T staging (갑상선암 AJCC 8판)',
      subtitle: '크기 × 육안적 피대근 / 주요 장기 침범',
      cols: ['갑상선 내', '육안적 피대근'],
      rows: [
        { label: '≤1 cm / >1–2 cm', cells: [{ code: 'T1a / T1b', cls: 'tn-1' }, { code: 'T3b', cls: 'tn-3' }] },
        { label: '>2–4 cm', cells: [{ code: 'T2', cls: 'tn-2' }, { code: 'T3b', cls: 'tn-3' }] },
        { label: '>4 cm', cells: [{ code: 'T3a', cls: 'tn-3' }, { code: 'T3b', cls: 'tn-3' }] }
      ],
      banners: [
        { code: 'T4a', cls: 'tn-4a', text: '피하 · 후두 · 기관 · 식도 · 반회후두신경(RLN) 침범' },
        { code: 'T4b', cls: 'tn-4b', text: '척추전근막 · 경동맥 / 종격동 혈관 감쌈' }
      ],
      footer: '8판에서 현미경적 ETE(갑상선외 침범)는 T3에서 제외됨.'
    },
    n: {
      title: '2. N staging (갑상선암)',
      subtitle: '해부학적 구획 중심 (중심 vs 측경부)',
      cols: ['Level / 위치', 'N 분류'],
      rows: [
        { label: '전이 없음', cells: [{ code: '-', cls: 'tn-0' }, { code: 'N0', cls: 'tn-0' }] },
        { label: 'Level VI / VII (중심경부·상종격)', cells: [{ code: '중심', cls: 'tn-1' }, { code: 'N1a', cls: 'tn-1' }] },
        { label: 'Level I–V (측경부) · 인두후 LN', cells: [{ code: '측경부', cls: 'tn-2' }, { code: 'N1b', cls: 'tn-2' }] }
      ],
      footer: 'MTC(수질암)에서는 N1a=Stage III vs N1b=Stage IVA로 크게 갈림.'
    }
  },
  onb: {
    t: {
      title: '1. Modified Kadish × Dulguerov (ONB)',
      subtitle: '수직 침범 장벽 & 조직등급',
      cols: ['Mod. Kadish', 'Dulguerov'],
      rows: [
        { label: '비강 내 국한', cells: [{ code: 'A', cls: 'tn-1' }, { code: 'T1', cls: 'tn-1' }] },
        { label: '비강 + 부비동', cells: [{ code: 'B', cls: 'tn-2' }, { code: 'T2', cls: 'tn-2' }] },
        { label: '안와 · 두개저 · 경막/뇌', cells: [{ code: 'C', cls: 'tn-3' }, { code: 'T3 / T4', cls: 'tn-4a' }] },
        { label: '경부 LN 또는 원격전이', cells: [{ code: 'D', cls: 'tn-4b' }, { code: 'N1 / M1', cls: 'tn-4b' }] }
      ],
      footer: 'Hyams I–II(저등급) vs III–IV(고등급 → 항암 추가 고려).'
    },
    n: {
      title: '2. N staging (ONB)',
      subtitle: 'Morita 수정 Kadish 기준',
      cols: ['분류'],
      rows: [
        { label: '경부 림프절 전이 없음', cells: [{ code: 'N0 (A/B/C)', cls: 'tn-0' }] },
        { label: '경부 림프절 전이 있음', cells: [{ code: 'Kadish D (N1)', cls: 'tn-4b' }] }
      ],
      footer: '지연성 경부 재발이 최대 20%까지 보고되어 장기 추적 필수.'
    }
  },
  eac: {
    t: {
      title: '1. T staging (Modified Pittsburgh)',
      subtitle: '골미란 정도 × 연조직 / 주요 구조물',
      cols: ['연조직 <0.5 cm', '연조직 >0.5 cm / 주요침범'],
      rows: [
        { label: '골미란 없음 (외이도 국한)', cells: [{ code: 'T1', cls: 'tn-1' }, { code: 'T4', cls: 'tn-4a' }] },
        { label: '부분층 외이도 골미란', cells: [{ code: 'T2', cls: 'tn-2' }, { code: 'T4', cls: 'tn-4a' }] },
        { label: '전층 미란 / 중이·유양동', cells: [{ code: 'T3', cls: 'tn-3' }, { code: 'T4', cls: 'tn-4a' }] }
      ],
      banners: [
        { code: 'T4', cls: 'tn-4a', text: '와우 · 추체첨 · 중이내측벽 · 경동맥관 · 경정맥공 · 경막 · 안면신경 마비' }
      ],
      footer: '골 파괴가 경미해도 안면신경 마비가 있으면 무조건 T4!'
    },
    n: {
      title: '2. N staging (Modified Pittsburgh)',
      subtitle: 'T 병기 × N 병기 → Stage 상승 효과',
      cols: ['N0', 'N1 (<3cm)', 'N2/N3 (≥3/다발/양측)'],
      rows: [
        { label: 'T1', cells: [{ code: 'I', cls: 'tn-1' }, { code: 'III', cls: 'tn-3' }, { code: 'IV', cls: 'tn-4a' }] },
        { label: 'T2~T4', cells: [{ code: 'II~IV', cls: 'tn-2' }, { code: 'IV!', cls: 'tn-4b' }, { code: 'IV!', cls: 'tn-4b' }] }
      ],
      footer: '핵심 함정: 외이도암은 T1N1만 III기이고 T2~T4 N1은 모두 IV기.'
    }
  },
  cup: {
    t: {
      title: '1. T staging (원발부위불명암, T0)',
      subtitle: '바이러스 상태가 병기 체계를 분기',
      cols: ['적용 병기 체계'],
      rows: [
        { label: 'EBV(+) (EBER ISH 양성)', cells: [{ code: '비인두 9판 T0', cls: 'tn-1' }] },
        { label: 'HPV(+) (p16+ & HPV 특이검사+)', cells: [{ code: '구인두 p16+ 9판 T0', cls: 'tn-2' }] },
        { label: 'EBV(-) / HPV(-)', cells: [{ code: 'Table 7 (ST-16)', cls: 'tn-3' }] }
      ],
      footer: 'p16 양성만으로는 불충분하며 HPV 특이검사로 확진해야 함(NCCN OCC-1).'
    },
    n: {
      title: '2. N staging (CUP 3갈래 비교)',
      subtitle: '바이러스별 동일 N의 Stage 차이',
      cols: ['N1', 'N2', 'N3'],
      rows: [
        { label: 'EBV(+) T0', cells: [{ code: 'IB', cls: 'tn-1' }, { code: 'II', cls: 'tn-2' }, { code: 'III', cls: 'tn-3' }] },
        { label: 'HPV(+) cT0', cells: [{ code: 'I', cls: 'tn-1' }, { code: 'II', cls: 'tn-2' }, { code: 'III', cls: 'tn-3' }] },
        { label: '둘다(-) T0', cells: [{ code: 'III', cls: 'tn-3' }, { code: 'IVA', cls: 'tn-4a' }, { code: 'IVB', cls: 'tn-4b' }] }
      ],
      footer: '방사선 표적: EBV+=비인두, HPV+=구인두 (불필요한 전점막조사 지양).'
    }
  }
};
