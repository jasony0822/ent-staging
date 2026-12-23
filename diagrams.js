// Textbook-quality anatomy illustrations + interactive translucent SVG staging region overlays
// Base images live in assets/anat_sagittal.jpg, assets/anat_axial.jpg, assets/anat_coronal.jpg (800x800, text-free, watermark-free)

const STAGE_STYLE = {
  T1:  { fill: '#22c55e', stroke: '#15803d', bg: '#dcfce7', fg: '#14532d' },
  T2:  { fill: '#eab308', stroke: '#a16207', bg: '#fef3c7', fg: '#713f12' },
  T3:  { fill: '#f97316', stroke: '#c2410c', bg: '#ffedd5', fg: '#7c2d12' },
  T4:  { fill: '#ef4444', stroke: '#b91c1c', bg: '#fee2e2', fg: '#7f1d1d' },
  T4a: { fill: '#ef4444', stroke: '#b91c1c', bg: '#fee2e2', fg: '#7f1d1d' },
  T4b: { fill: '#a855f7', stroke: '#6b21a8', bg: '#f3e8ff', fg: '#581c87' },
  N1a: { fill: '#0ea5e9', stroke: '#0369a1', bg: '#e0f2fe', fg: '#0c4a6e' },
  N1b: { fill: '#ec4899', stroke: '#be185d', bg: '#fce7f3', fg: '#831843' }
};

// Region specs use 0..1000 normalized coordinate space calibrated from scratch/grid_*.png
const ANAT_MAPS = {
  oral: {
    image: 'assets/anat_sagittal.jpg',
    title: '구강암 (시상면) — DOI 깊이 · 피질골 · 저작공간',
    stages: ['T1', 'T2', 'T3', 'T4a', 'T4b'],
    regions: [
      { stage: 'T1', shape: 'ellipse', cx: 332, cy: 590, rx: 40, ry: 22, lx: 18, ly: 584, anchor: 'start', text: 'T1: ≤2cm · DOI ≤5mm', desc: '표층 구강 점막 국한 (≤2 cm, DOI ≤5 mm)' },
      { stage: 'T2', shape: 'ellipse', cx: 348, cy: 616, rx: 58, ry: 26, lx: 18, ly: 630, anchor: 'start', text: 'T2: 2~4cm / DOI 5~10mm', desc: '≤2cm & DOI>5mm, 또는 2~4cm & DOI≤10mm' },
      { stage: 'T3', shape: 'ellipse', cx: 356, cy: 650, rx: 64, ry: 25, lx: 18, ly: 676, anchor: 'start', text: 'T3: DOI >10mm / >4cm', desc: '2~4cm & DOI>10mm, 또는 >4cm & DOI≤10mm' },
      { stage: 'T4a', shape: 'rect', x: 252, y: 506, width: 48, height: 60, rx: 8, lx: 18, ly: 520, anchor: 'start', text: 'T4a: 상악 피질골/상악동', desc: '하악·상악 피질골 관통, 안면 피부, 상악동 침범 (>4cm & DOI>10mm 포함)' },
      { stage: 'T4a', shape: 'rect', x: 248, y: 610, width: 48, height: 80, rx: 8, lx: 18, ly: 722, anchor: 'start', text: 'T4a: 하악 피질골 관통', desc: '하악·상악 피질골 관통, 안면 피부, 상악동 침범' },
      { stage: 'T4b', shape: 'polygon', pts: '472,425 538,425 548,505 478,515', lx: 980, ly: 468, anchor: 'end', text: 'T4b: 두개저·저작공간·ICA', desc: '저작공간(masticator space), 익돌판, 두개저, 내경동맥(ICA) 감쌈' }
    ]
  },
  npc_axial: {
    image: 'assets/anat_axial.jpg',
    title: '비인두암 9판 (횡단면) — 인두곁공간 · 익돌판 · 외측익돌근 경계',
    stages: ['T1', 'T2', 'T3', 'T4'],
    regions: [
      { stage: 'T1', shape: 'ellipse', cx: 500, cy: 472, rx: 84, ry: 60, lx: 980, ly: 438, anchor: 'end', text: 'T1: 비인두 (PPS 정상)', desc: '비인두 국한, 또는 PPS 침범 없이 비강/구인두 침범' },
      { stage: 'T1', shape: 'rect', x: 432, y: 175, width: 136, height: 205, rx: 22, lx: 500, ly: 32, anchor: 'middle', text: 'T1: 비강 확장 (PPS 정상)', desc: '인두곁공간(PPS) 침범 없는 비강 침범' },
      { stage: 'T2', shape: 'polygon', pts: '330,480 412,475 405,560 322,555', lx: 18, ly: 520, anchor: 'start', text: 'T2: PPS·익돌근·척추전근', desc: '인두곁공간(PPS) 및/또는 내·외측익돌근, 척추전근 침범' },
      { stage: 'T2', shape: 'polygon', pts: '588,475 670,480 678,555 595,560', lx: 980, ly: 520, anchor: 'end', text: 'T2: PPS·익돌근', desc: '인두곁공간(PPS) 및/또는 내·외측익돌근, 척추전근 침범' },
      { stage: 'T2', shape: 'rect', x: 405, y: 546, width: 190, height: 50, rx: 10, lx: 500, ly: 966, anchor: 'middle', text: 'T2: 척추전근 (노랑) / T3: 경추 (주황)', desc: '척추전근까지 T2, 경추 골침범 시 T3' },
      { stage: 'T2', shape: 'ellipse', cx: 315, cy: 448, rx: 46, ry: 44, lx: 18, ly: 438, anchor: 'start', text: 'T2: 내·외측익돌근', desc: '외측익돌근 전외측면 이내는 T2' },
      { stage: 'T3', shape: 'polygon', pts: '372,362 426,385 415,446 362,422', lx: 18, ly: 356, anchor: 'start', text: 'T3: 익돌판(뼈)·부비동', desc: '두개저 골, 경추, 익돌판(뼈), 부비동(상악동 등) 침범' },
      { stage: 'T3', shape: 'ellipse', cx: 500, cy: 678, rx: 120, ry: 68, lx: 980, ly: 748, anchor: 'end', text: 'T3: 경추 골침범', desc: '경추 및 두개저 골구조 침범' },
      { stage: 'T4', shape: 'ellipse', cx: 238, cy: 582, rx: 62, ry: 68, lx: 18, ly: 632, anchor: 'start', text: 'T4: 이하선·익돌근 너머', desc: '두개내, 뇌신경(CN), 하인두, 안와, 이하선, 외측익돌근 전외측면 너머' },
      { stage: 'T4', shape: 'ellipse', cx: 762, cy: 582, rx: 62, ry: 68, lx: 980, ly: 632, anchor: 'end', text: 'T4: 이하선·너머', desc: '외측익돌근 전외측면 너머 광범위 연부조직 침범' }
    ]
  },
  npc_sagittal: {
    image: 'assets/anat_sagittal.jpg',
    title: '비인두암 9판 (시상면) — 수직 경계 (구인두 T1 vs 하인두 T4)',
    stages: ['T1', 'T2', 'T3', 'T4'],
    regions: [
      { stage: 'T1', shape: 'ellipse', cx: 462, cy: 492, rx: 38, ry: 34, lx: 740, ly: 506, anchor: 'start', text: 'T1: 비인두·비강·구인두', desc: '비인두 국한 ± 비강·구인두 (PPS 정상)' },
      { stage: 'T1', shape: 'rect', x: 230, y: 405, width: 185, height: 85, rx: 16, lx: 40, ly: 432, anchor: 'start', text: 'T1: 비강', desc: '비강 확장은 T1' },
      { stage: 'T1', shape: 'rect', x: 428, y: 540, width: 62, height: 112, rx: 12, lx: 740, ly: 598, anchor: 'start', text: 'T1: 구인두 (주의!)', desc: '구인두 침범까지는 T1!' },
      { stage: 'T2', shape: 'rect', x: 486, y: 492, width: 22, height: 165, rx: 6, lx: 740, ly: 552, anchor: 'start', text: 'T2: 척추전근', desc: '인두곁공간(PPS)·익돌근·척추전근 침범' },
      { stage: 'T3', shape: 'ellipse', cx: 452, cy: 426, rx: 34, ry: 26, lx: 40, ly: 356, anchor: 'start', text: 'T3: 접형동·부비동·두개저', desc: '두개저 골구조(clivus), 경추, 익돌판, 부비동 침범' },
      { stage: 'T3', shape: 'rect', x: 504, y: 504, width: 58, height: 188, rx: 8, lx: 740, ly: 660, anchor: 'start', text: 'T3: 경추 골침범', desc: '경추 및 사대(clivus) 침범' },
      { stage: 'T4', shape: 'ellipse', cx: 472, cy: 318, rx: 115, ry: 58, lx: 40, ly: 204, anchor: 'start', text: 'T4: 두개내·뇌신경(CN)', desc: '두개내 침범, 뇌신경, 안와, 이하선, 하인두 침범' },
      { stage: 'T4', shape: 'rect', x: 474, y: 694, width: 32, height: 100, rx: 8, lx: 740, ly: 748, anchor: 'start', text: 'T4: 하인두 (급상승!)', desc: '하인두까지 내려가면 바로 T4!' }
    ]
  },
  opx_pos: {
    image: 'assets/anat_sagittal.jpg',
    title: '구인두암 p16(+) (시상면) — 후두개 설측면(T3) vs 하악/외재설근/후두(T4)',
    stages: ['T1', 'T2', 'T3', 'T4'],
    regions: [
      { stage: 'T1', shape: 'ellipse', cx: 458, cy: 595, rx: 34, ry: 32, lx: 740, ly: 595, anchor: 'start', text: 'T1(≤2) · T2(2~4cm)', desc: '편도/설근부/연구개 크기 기준 (T1 ≤2cm, T2 >2~4cm)' },
      { stage: 'T2', shape: 'ellipse', cx: 454, cy: 615, rx: 46, ry: 44, lx: 740, ly: 640, anchor: 'start', text: 'T2: >2cm ~ ≤4cm', desc: '원발 >2cm ~ ≤4cm' },
      { stage: 'T3', shape: 'polygon', pts: '422,648 470,645 452,695 424,690', lx: 740, ly: 692, anchor: 'start', text: 'T3: 후두개 설측면 / >4cm', desc: '>4cm 또는 후두개 설측면 확장 (후두 침범 아님!)' },
      { stage: 'T4', shape: 'ellipse', cx: 356, cy: 660, rx: 60, ry: 32, lx: 40, ly: 688, anchor: 'start', text: 'T4: 외재설근·하악', desc: '후두, 외재설근, 내측익돌근, 경구개, 하악 또는 그 너머 (p16+는 T4a/b 미분리)' },
      { stage: 'T4', shape: 'rect', x: 300, y: 506, width: 102, height: 26, rx: 6, lx: 40, ly: 520, anchor: 'start', text: 'T4: 경구개', desc: '경구개 침범 시 T4' },
      { stage: 'T4', shape: 'ellipse', cx: 445, cy: 748, rx: 34, ry: 34, lx: 740, ly: 752, anchor: 'start', text: 'T4: 후두 침범', desc: '후두 침범 시 T4' }
    ]
  },
  opx_neg: {
    image: 'assets/anat_sagittal.jpg',
    title: '구인두암 p16(-) (시상면) — T4a(절제가능) vs T4b(두개저/경동맥)',
    stages: ['T1', 'T2', 'T3', 'T4a', 'T4b'],
    regions: [
      { stage: 'T1', shape: 'ellipse', cx: 458, cy: 595, rx: 30, ry: 28, lx: 740, ly: 575, anchor: 'start', text: 'T1(≤2cm) · T2(2~4cm)', desc: '원발 크기 기준 T1/T2' },
      { stage: 'T3', shape: 'polygon', pts: '422,648 470,645 452,695 424,690', lx: 740, ly: 650, anchor: 'start', text: 'T3: 후두개 설측면 / >4cm', desc: '>4cm 또는 후두개 설측면 점막 확장' },
      { stage: 'T4a', shape: 'ellipse', cx: 356, cy: 660, rx: 60, ry: 32, lx: 40, ly: 688, anchor: 'start', text: 'T4a: 외재설근·하악', desc: '후두, 외재설근, 내측익돌근, 경구개, 하악 침범' },
      { stage: 'T4a', shape: 'rect', x: 300, y: 506, width: 102, height: 26, rx: 6, lx: 40, ly: 520, anchor: 'start', text: 'T4a: 경구개', desc: '경구개 침범 시 T4a' },
      { stage: 'T4a', shape: 'ellipse', cx: 445, cy: 748, rx: 34, ry: 34, lx: 740, ly: 748, anchor: 'start', text: 'T4a: 후두', desc: '후두 침범 시 T4a' },
      { stage: 'T4b', shape: 'polygon', pts: '466,430 534,430 540,515 472,518', lx: 740, ly: 468, anchor: 'start', text: 'T4b: 두개저·외측익돌근·ICA', desc: '외측익돌근, 익돌판, 측방 비인두, 두개저, 경동맥 감쌈' }
    ]
  },
  hypo: {
    image: 'assets/anat_sagittal.jpg',
    title: '하인두암 (시상면) — 식도 점막(T3) vs 연골/식도근(T4a) vs 척추전근막(T4b)',
    stages: ['T1', 'T2', 'T3', 'T4a', 'T4b'],
    regions: [
      { stage: 'T1', shape: 'ellipse', cx: 486, cy: 722, rx: 18, ry: 28, lx: 730, ly: 680, anchor: 'start', text: 'T1(1아부위≤2)·T2(>1아부위/2~4)', desc: '하인두 1아부위 ≤2cm(T1), >1아부위 또는 2~4cm(T2)' },
      { stage: 'T3', shape: 'rect', x: 472, y: 742, width: 32, height: 70, rx: 8, lx: 730, ly: 748, anchor: 'start', text: 'T3: 편측후두고정·식도점막', desc: '>4cm, 편측 후두 고정(hemilarynx fixation), 또는 식도 점막 침범' },
      { stage: 'T4a', shape: 'rect', x: 492, y: 810, width: 42, height: 85, rx: 8, lx: 730, ly: 838, anchor: 'start', text: 'T4a: 식도근육층 침범', desc: '갑상/윤상연골, 설골, 갑상선, 식도근, 중심구획 연부조직' },
      { stage: 'T4a', shape: 'rect', x: 400, y: 716, width: 28, height: 80, rx: 6, lx: 40, ly: 748, anchor: 'start', text: 'T4a: 갑상·윤상연골/갑상선', desc: '갑상/윤상연골, 설골, 갑상선 침범' },
      { stage: 'T4b', shape: 'rect', x: 500, y: 635, width: 24, height: 220, rx: 6, lx: 730, ly: 598, anchor: 'start', text: 'T4b: 척추전근막·ICA·종격동', desc: '척추전근막, 경동맥 감쌈, 종격동 구조물 침범' }
    ]
  },
  larynx: {
    image: 'assets/anat_coronal.jpg',
    title: '후두암 (관상면) — 아부위 · 갑상연골 내/외측피질 장벽',
    stages: ['T1', 'T2', 'T3', 'T4a', 'T4b'],
    regions: [
      { stage: 'T1', shape: 'ellipse', cx: 500, cy: 338, rx: 56, ry: 22, lx: 40, ly: 342, anchor: 'start', text: 'T1: 성대(T1a/b) 정상 운동', desc: '각 아부위 국한 및 정상 성대 운동' },
      { stage: 'T2', shape: 'rect', x: 422, y: 215, width: 156, height: 96, rx: 14, lx: 40, ly: 256, anchor: 'start', text: 'T2: 인접 아부위 ± 운동제한', desc: '성문상/하 확장 및/또는 성대 운동 제한' },
      { stage: 'T3', shape: 'rect', x: 382, y: 265, width: 32, height: 150, rx: 8, lx: 40, ly: 416, anchor: 'start', text: 'T3: 성대고정·내측피질', desc: '성대 고정, 성문주위강/후두개전강, 갑상연골 내측피질 침범' },
      { stage: 'T3', shape: 'rect', x: 586, y: 265, width: 32, height: 150, rx: 8, lx: 960, ly: 416, anchor: 'end', text: 'T3: 성문주위강·내측피질', desc: '후두 내 국한 (기능보존 CCRT 고려 경계)' },
      { stage: 'T4a', shape: 'rect', x: 334, y: 280, width: 34, height: 175, rx: 8, lx: 40, ly: 486, anchor: 'start', text: 'T4a: 외측피질 관통', desc: '갑상연골 외측피질 관통, 기관/피대근/갑상선/식도 침범' },
      { stage: 'T4a', shape: 'rect', x: 440, y: 555, width: 120, height: 65, rx: 10, lx: 960, ly: 582, anchor: 'end', text: 'T4a: 기관/갑상선 확장', desc: '후두 외 침범 → 후두전절제술 원칙' },
      { stage: 'T4b', shape: 'rect', x: 420, y: 790, width: 160, height: 85, rx: 12, lx: 960, ly: 832, anchor: 'end', text: 'T4b: 종격동·ICA·척추전', desc: '척추전공간, 경동맥 감쌈, 종격동 침범' }
    ]
  },
  sinus: {
    image: 'assets/anat_sagittal.jpg',
    title: '비강·부비동암 (시상면) — 비강(T1/2) · 사상판(T3/4a) · 경막/뇌(T4b)',
    stages: ['T1', 'T2', 'T3', 'T4a', 'T4b'],
    regions: [
      { stage: 'T1', shape: 'ellipse', cx: 318, cy: 452, rx: 68, ry: 34, lx: 40, ly: 468, anchor: 'start', text: 'T1: 1아부위 / 상악동 점막', desc: '상악동 점막(골미란 없음) / 비강·사골 1개 아부위' },
      { stage: 'T2', shape: 'rect', x: 282, y: 506, width: 112, height: 24, rx: 6, lx: 40, ly: 530, anchor: 'start', text: 'T2: 골미란(경구개)/2아부위', desc: '상악동 골미란(경구개/중비도) / 비강·사골 2개 아부위' },
      { stage: 'T3', shape: 'rect', x: 348, y: 386, width: 66, height: 38, rx: 8, lx: 40, ly: 392, anchor: 'start', text: 'T3: 사상판(비강/사골)', desc: '비강/사골: 사상판·안와내벽/저·구개 | 상악동: 후벽·안와저·사골동' },
      { stage: 'T4a', shape: 'ellipse', cx: 282, cy: 330, rx: 28, ry: 40, lx: 40, ly: 316, anchor: 'start', text: 'T4a: 전두동·접형동·익돌판', desc: '전안와, 피부, 익돌판, 전두동/접형동, 사상판(상악동)' },
      { stage: 'T4a', shape: 'ellipse', cx: 452, cy: 428, rx: 30, ry: 26, lx: 740, ly: 432, anchor: 'start', text: 'T4a: 접형동', desc: '접형동 침범은 T4a' },
      { stage: 'T4b', shape: 'ellipse', cx: 456, cy: 312, rx: 110, ry: 62, lx: 740, ly: 292, anchor: 'start', text: 'T4b: 안와첨·경막·뇌·사대', desc: '안와첨, 경막, 뇌, 중두개와, V2외 뇌신경, 비인두, 사대' }
    ]
  },
  salivary: {
    image: 'assets/anat_axial.jpg',
    title: '주타액선암 (횡단면) — 이하선 실질내(T1~2) · 실질외(T3) · 안면신경(T4a)',
    stages: ['T1', 'T2', 'T3', 'T4a', 'T4b'],
    regions: [
      { stage: 'T1', shape: 'ellipse', cx: 235, cy: 575, rx: 30, ry: 30, lx: 22, ly: 556, anchor: 'start', text: 'T1(≤2cm)·T2(2~4cm)', desc: '타액선 실질 내 국한 (실질외 침범 없음)' },
      { stage: 'T2', shape: 'ellipse', cx: 235, cy: 575, rx: 48, ry: 46, lx: 22, ly: 604, anchor: 'start', text: 'T2: 실질내 2~4cm', desc: '실질외 침범 없는 2~4cm' },
      { stage: 'T3', shape: 'ellipse', cx: 235, cy: 578, rx: 68, ry: 66, lx: 22, ly: 656, anchor: 'start', text: 'T3: >4cm / 실질외 침범', desc: '>4cm 또는 임상적·육안적 실질외 연부조직 침범' },
      { stage: 'T4a', shape: 'ellipse', cx: 765, cy: 580, rx: 66, ry: 66, lx: 978, ly: 580, anchor: 'end', text: 'T4a: 안면신경·피부·하악·외이도', desc: '안면신경(CN VII), 피부, 하악골, 외이도 침범' },
      { stage: 'T4b', shape: 'polygon', pts: '368,365 426,385 415,446 362,422', lx: 22, ly: 356, anchor: 'start', text: 'T4b: 두개저·익돌판·ICA', desc: '두개저, 익돌판 침범 및/또는 경동맥 감쌈' }
    ]
  },
  melanoma: {
    image: 'assets/anat_sagittal.jpg',
    title: '점막 흑색종 (시상면) — T1/T2 없음, T3부터 시작',
    stages: ['T3', 'T4a', 'T4b'],
    regions: [
      { stage: 'T3', shape: 'ellipse', cx: 325, cy: 452, rx: 72, ry: 36, lx: 40, ly: 452, anchor: 'start', text: 'T3: 점막 국한 (두께 무관)', desc: 'T1/T2 없음! 두께·크기 무관하게 점막 및 직하부 연부조직 국한' },
      { stage: 'T4a', shape: 'rect', x: 272, y: 504, width: 128, height: 34, rx: 8, lx: 40, ly: 536, anchor: 'start', text: 'T4a: 심부연부·연골·골·피부', desc: '심부 연부조직, 연골, 골, 상부 피부 침범' },
      { stage: 'T4b', shape: 'ellipse', cx: 472, cy: 318, rx: 112, ry: 58, lx: 740, ly: 300, anchor: 'start', text: 'T4b: 뇌·경막·두개저·하위CN', desc: '뇌, 경막, 두개저, 하위 CN(IX-XII), 저작공간, 경동맥, 종격동' }
    ]
  },
  thyroid: {
    image: 'assets/anat_coronal.jpg',
    title: '갑상선암 (관상면) — 피대근(T3b) · 기관/RLN(T4a) · N1a vs N1b',
    stages: ['T1', 'T2', 'T3a', 'T3b', 'T4a', 'T4b', 'N1a', 'N1b'],
    regions: [
      { stage: 'T1', shape: 'ellipse', cx: 372, cy: 650, rx: 32, ry: 36, lx: 38, ly: 638, anchor: 'start', text: 'T1(≤2)·T2(2~4)·T3a(>4cm)', desc: '갑상선 내 국한 (T1 ≤2cm, T2 2~4cm, T3a >4cm)' },
      { stage: 'T3b', shape: 'ellipse', cx: 628, cy: 650, rx: 66, ry: 90, lx: 962, ly: 638, anchor: 'end', text: 'T3b: 육안적 피대근 침범', desc: '크기 무관, 육안적 피대근(gross strap muscles) 침범' },
      { stage: 'T4a', shape: 'rect', x: 432, y: 515, width: 136, height: 105, rx: 12, lx: 962, ly: 540, anchor: 'end', text: 'T4a: 후두·기관·식도·RLN', desc: '피하, 후두, 기관, 식도, 반회후두신경(RLN) 침범' },
      { stage: 'T4b', shape: 'rect', x: 416, y: 785, width: 168, height: 90, rx: 12, lx: 38, ly: 760, anchor: 'start', text: 'T4b: 척추전근막·대혈관', desc: '척추전근막, 경동맥/종격동 혈관 감쌈' },
      { stage: 'N1a', shape: 'ellipse', cx: 500, cy: 855, rx: 95, ry: 52, lx: 962, ly: 878, anchor: 'end', text: 'N1a: 중심경부 (VI/VII)', desc: 'Level VI (기관주위·기관전) 및 Level VII (상종격동)' },
      { stage: 'N1b', shape: 'rect', x: 245, y: 270, width: 65, height: 550, rx: 22, lx: 38, ly: 340, anchor: 'start', text: 'N1b: 측경부 (I~V)·인두후', desc: '편측/양측/반대측 측경부(I~V) 또는 인두후 LN' }
    ]
  }
};

function getAnatMapKey(id, viewVariant) {
  if (id === 'npc') return viewVariant === 'sagittal' ? 'npc_sagittal' : 'npc_axial';
  return id;
}

function renderAtlasDiagram(cancerId, activeStage = 'ALL', viewVariant = 'axial') {
  const key = getAnatMapKey(cancerId, viewVariant);
  const spec = ANAT_MAPS[key] || ANAT_MAPS.oral;

  const shapesHtml = spec.regions.map(r => {
    const st = STAGE_STYLE[r.stage] || STAGE_STYLE.T1;
    const isHit = activeStage === 'ALL' || r.stage === activeStage ||
      (activeStage === 'T4' && (r.stage === 'T4a' || r.stage === 'T4b')) ||
      (activeStage === 'T3' && r.stage === 'T3a');
    const op = isHit ? (activeStage === 'ALL' ? 0.34 : 0.48) : 0.06;
    const sop = isHit ? 0.95 : 0.18;
    const sw = isHit ? (activeStage === 'ALL' ? 2.5 : 4) : 1.2;

    if (r.shape === 'ellipse') {
      return `<ellipse cx="${r.cx}" cy="${r.cy}" rx="${r.rx}" ry="${r.ry}" fill="${st.fill}" fill-opacity="${op}" stroke="${st.stroke}" stroke-width="${sw}" stroke-opacity="${sop}"/>`;
    }
    if (r.shape === 'rect') {
      return `<rect x="${r.x}" y="${r.y}" width="${r.width}" height="${r.height}" rx="${r.rx || 6}" fill="${st.fill}" fill-opacity="${op}" stroke="${st.stroke}" stroke-width="${sw}" stroke-opacity="${sop}"/>`;
    }
    return `<polygon points="${r.pts}" fill="${st.fill}" fill-opacity="${op}" stroke="${st.stroke}" stroke-width="${sw}" stroke-opacity="${sop}"/>`;
  }).join('');

  const labelsHtml = spec.regions.map(r => {
    const st = STAGE_STYLE[r.stage] || STAGE_STYLE.T1;
    const isHit = activeStage === 'ALL' || r.stage === activeStage ||
      (activeStage === 'T4' && (r.stage === 'T4a' || r.stage === 'T4b')) ||
      (activeStage === 'T3' && r.stage === 'T3a');
    const op = isHit ? 1 : 0.22;

    // Leader line target
    let tx = r.cx, ty = r.cy;
    if (r.shape === 'rect') { tx = r.x + r.width / 2; ty = r.y + r.height / 2; }
    if (r.shape === 'polygon') {
      const pts = r.pts.split(' ').map(p => p.split(',').map(Number));
      tx = pts.reduce((a, b) => a + b[0], 0) / pts.length;
      ty = pts.reduce((a, b) => a + b[1], 0) / pts.length;
    }

    const estW = Math.min(265, Math.max(115, r.text.length * 11 + 22));
    let bx = r.lx;
    if (r.anchor === 'end') bx = r.lx - estW;
    else if (r.anchor === 'middle') bx = r.lx - estW / 2;
    const by = r.ly - 16;
    const lineEndX = r.anchor === 'end' ? bx + estW : (r.anchor === 'middle' ? bx + estW / 2 : bx);
    const textX = r.anchor === 'end' ? bx + estW - 10 : (r.anchor === 'middle' ? bx + estW / 2 : bx + 10);

    return `
      <g opacity="${op}">
        <line x1="${tx}" y1="${ty}" x2="${lineEndX}" y2="${r.ly}" stroke="${st.stroke}" stroke-width="2" stroke-dasharray="4,3"/>
        <circle cx="${tx}" cy="${ty}" r="4.5" fill="${st.fill}" stroke="#ffffff" stroke-width="1.5"/>
        <rect x="${bx}" y="${by}" width="${estW}" height="30" rx="8" fill="${st.bg}" stroke="${st.stroke}" stroke-width="2"/>
        <text x="${textX}" y="${r.ly + 5}" fill="${st.fg}" font-size="14" font-weight="800" text-anchor="${r.anchor}">${r.text}</text>
      </g>`;
  }).join('');

  const matchedDesc = activeStage === 'ALL'
    ? '전체 병기 영역이 반투명 색상으로 표시됩니다. 위 버튼이나 상단 T×N 히트맵 타일을 눌러 특정 병기만 강조할 수 있습니다.'
    : (spec.regions.find(r => r.stage === activeStage || (activeStage === 'T4' && r.stage === 'T4a') || (activeStage === 'T3' && r.stage === 'T3a'))?.desc || '');

  const switchHtml = cancerId === 'npc' ? `
    <div style="display:flex; gap:6px; margin-right:auto;">
      <button class="chip ${viewVariant !== 'sagittal' ? 'active' : ''}" onclick="setDiagramView('axial')">횡단면 (Axial)</button>
      <button class="chip ${viewVariant === 'sagittal' ? 'active' : ''}" onclick="setDiagramView('sagittal')">시상면 (Sagittal)</button>
    </div>` : '';

  const stageBtns = ['ALL', ...spec.stages].map(s =>
    `<button class="chip ${activeStage === s ? 'active' : ''}" onclick="setDiagramStage('${s}')">${s === 'ALL' ? '전체 보기' : s}</button>`
  ).join('');

  return `
    <div class="atlas-container">
      <div class="atlas-controls">
        ${switchHtml}
        ${stageBtns}
      </div>
      <div class="atlas-svg-box">
        <div style="background:#0f172a; color:#f8fafc; padding:8px 14px; border-radius:9px 9px 0 0; font-size:0.9rem; font-weight:800;">${spec.title}</div>
        <svg viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg" style="border-radius:0 0 9px 9px;">
          <rect width="1000" height="1000" fill="#ffffff"/>
          <image href="${spec.image}" x="0" y="0" width="1000" height="1000" preserveAspectRatio="xMidYMid meet"/>
          ${shapesHtml}
          ${labelsHtml}
        </svg>
      </div>
      <div class="atlas-desc"><strong>${activeStage === 'ALL' ? '안내' : activeStage + ' 침범 구조물'}:</strong> ${matchedDesc}</div>
    </div>`;
}
