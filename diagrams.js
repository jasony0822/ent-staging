// Dual Side-by-Side Textbook Anatomy Atlas + Interactive Translucent SVG Staging Overlays
// Base images: assets/anat_sagittal.jpg, assets/anat_axial.jpg, assets/anat_coronal.jpg (800x800, text-free)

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

// Reusable calibrated view specs (0..1000 space verified on scratch/grid_*.png)
const ANAT_VIEWS = {
  oral_sag: {
    image: 'assets/anat_sagittal.jpg',
    title: '시상면 (Sagittal) — DOI 깊이 · 피질골',
    regions: [
      { stage: 'T1', shape: 'ellipse', cx: 332, cy: 590, rx: 40, ry: 22, lx: 18, ly: 584, anchor: 'start', text: 'T1: ≤2cm · DOI ≤5mm', desc: '표층 구강 점막 국한 (≤2 cm, DOI ≤5 mm)' },
      { stage: 'T2', shape: 'ellipse', cx: 348, cy: 616, rx: 58, ry: 26, lx: 18, ly: 630, anchor: 'start', text: 'T2: 2~4cm / DOI 5~10mm', desc: '≤2cm & DOI>5mm, 또는 2~4cm & DOI≤10mm' },
      { stage: 'T3', shape: 'ellipse', cx: 356, cy: 650, rx: 64, ry: 25, lx: 18, ly: 676, anchor: 'start', text: 'T3: DOI >10mm / >4cm', desc: '2~4cm & DOI>10mm, 또는 >4cm & DOI≤10mm' },
      { stage: 'T4a', shape: 'rect', x: 252, y: 506, width: 48, height: 60, rx: 8, lx: 18, ly: 520, anchor: 'start', text: 'T4a: 상악 피질골/상악동', desc: '하악·상악 피질골 관통, 안면 피부, 상악동 침범' },
      { stage: 'T4a', shape: 'rect', x: 248, y: 610, width: 48, height: 80, rx: 8, lx: 18, ly: 722, anchor: 'start', text: 'T4a: 하악 피질골 관통', desc: '하악·상악 피질골 관통, 안면 피부, 상악동 침범' },
      { stage: 'T4b', shape: 'polygon', pts: '472,425 538,425 548,505 478,515', lx: 980, ly: 468, anchor: 'end', text: 'T4b: 두개저·저작공간', desc: '저작공간(masticator space), 익돌판, 두개저, 내경동맥(ICA) 감쌈' }
    ]
  },
  oral_ax: {
    image: 'assets/anat_axial.jpg',
    title: '횡단면 (Axial) — T4a(상악동/피부) vs T4b(저작공간/익돌판/ICA)',
    regions: [
      { stage: 'T4a', shape: 'ellipse', cx: 362, cy: 290, rx: 56, ry: 52, lx: 18, ly: 240, anchor: 'start', text: 'T4a: 상악동 침범', desc: '상악동·피질골·피부 침범' },
      { stage: 'T4b', shape: 'ellipse', cx: 295, cy: 452, rx: 56, ry: 54, lx: 18, ly: 452, anchor: 'start', text: 'T4b: 저작공간(익돌근)', desc: '저작공간 침범은 T4b' },
      { stage: 'T4b', shape: 'polygon', pts: '372,362 426,385 415,446 362,422', lx: 18, ly: 366, anchor: 'start', text: 'T4b: 익돌판(뼈)', desc: '익돌판 침범은 T4b' },
      { stage: 'T4b', shape: 'ellipse', cx: 665, cy: 600, rx: 38, ry: 34, lx: 980, ly: 602, anchor: 'end', text: 'T4b: 경동맥(ICA) 감쌈', desc: '내경동맥(ICA) 감쌈' }
    ]
  },
  npc_ax: {
    image: 'assets/anat_axial.jpg',
    title: '횡단면 (Axial) — PPS · 익돌근 · 익돌판 · 이하선',
    regions: [
      { stage: 'T1', shape: 'ellipse', cx: 500, cy: 472, rx: 84, ry: 60, lx: 980, ly: 438, anchor: 'end', text: 'T1: 비인두 (PPS 정상)', desc: '비인두 국한, 또는 PPS 침범 없이 비강/구인두 침범' },
      { stage: 'T1', shape: 'rect', x: 432, y: 175, width: 136, height: 205, rx: 22, lx: 500, ly: 32, anchor: 'middle', text: 'T1: 비강 확장 (PPS 정상)', desc: '인두곁공간(PPS) 침범 없는 비강 침범' },
      { stage: 'T2', shape: 'polygon', pts: '330,480 412,475 405,560 322,555', lx: 18, ly: 520, anchor: 'start', text: 'T2: PPS·익돌근·척추전근', desc: '인두곁공간(PPS) 및/또는 내·외측익돌근, 척추전근 침범' },
      { stage: 'T2', shape: 'polygon', pts: '588,475 670,480 678,555 595,560', lx: 980, ly: 520, anchor: 'end', text: 'T2: PPS·익돌근', desc: '인두곁공간(PPS) 및/또는 내·외측익돌근, 척추전근 침범' },
      { stage: 'T2', shape: 'rect', x: 405, y: 546, width: 190, height: 50, rx: 10, lx: 500, ly: 966, anchor: 'middle', text: 'T2: 척추전근 (노랑) / T3: 경추 (주황)', desc: '척추전근까지 T2, 경추 골침범 시 T3' },
      { stage: 'T2', shape: 'ellipse', cx: 315, cy: 448, rx: 46, ry: 44, lx: 18, ly: 438, anchor: 'start', text: 'T2: 내·외측익돌근', desc: '외측익돌근 전외측면 이내는 T2' },
      { stage: 'T3', shape: 'polygon', pts: '372,362 426,385 415,446 362,422', lx: 18, ly: 356, anchor: 'start', text: 'T3: 익돌판(뼈)·부비동', desc: '두개저 골, 경추, 익돌판(뼈), 부비동 침범' },
      { stage: 'T3', shape: 'ellipse', cx: 500, cy: 678, rx: 120, ry: 68, lx: 980, ly: 748, anchor: 'end', text: 'T3: 경추 골침범', desc: '경추 및 두개저 골구조 침범' },
      { stage: 'T4', shape: 'ellipse', cx: 238, cy: 582, rx: 62, ry: 68, lx: 18, ly: 632, anchor: 'start', text: 'T4: 이하선·익돌근 너머', desc: '두개내, 뇌신경(CN), 하인두, 안와, 이하선, 외측익돌근 전외측면 너머' },
      { stage: 'T4', shape: 'ellipse', cx: 762, cy: 582, rx: 62, ry: 68, lx: 980, ly: 632, anchor: 'end', text: 'T4: 이하선·너머', desc: '외측익돌근 전외측면 너머 광범위 연부조직 침범' }
    ]
  },
  npc_sag: {
    image: 'assets/anat_sagittal.jpg',
    title: '시상면 (Sagittal) — 수직 경계 (구인두 T1 vs 하인두 T4)',
    regions: [
      { stage: 'T1', shape: 'ellipse', cx: 462, cy: 492, rx: 38, ry: 34, lx: 980, ly: 502, anchor: 'end', text: 'T1: 비인두', desc: '비인두 국한 ± 비강·구인두 (PPS 정상)' },
      { stage: 'T1', shape: 'rect', x: 230, y: 405, width: 185, height: 85, rx: 16, lx: 18, ly: 432, anchor: 'start', text: 'T1: 비강', desc: '비강 확장은 T1' },
      { stage: 'T1', shape: 'rect', x: 428, y: 540, width: 62, height: 112, rx: 12, lx: 980, ly: 604, anchor: 'end', text: 'T1: 구인두 (주의!)', desc: '구인두 침범까지는 T1!' },
      { stage: 'T2', shape: 'rect', x: 486, y: 492, width: 22, height: 165, rx: 6, lx: 980, ly: 554, anchor: 'end', text: 'T2: 척추전근', desc: '인두곁공간(PPS)·익돌근·척추전근 침범' },
      { stage: 'T3', shape: 'ellipse', cx: 452, cy: 426, rx: 34, ry: 26, lx: 18, ly: 356, anchor: 'start', text: 'T3: 접형동·두개저', desc: '두개저 골구조(clivus), 경추, 익돌판, 부비동 침범' },
      { stage: 'T3', shape: 'rect', x: 504, y: 504, width: 58, height: 188, rx: 8, lx: 980, ly: 662, anchor: 'end', text: 'T3: 경추 골침범', desc: '경추 및 사대(clivus) 침범' },
      { stage: 'T4', shape: 'ellipse', cx: 472, cy: 318, rx: 115, ry: 58, lx: 18, ly: 204, anchor: 'start', text: 'T4: 두개내·뇌신경(CN)', desc: '두개내 침범, 뇌신경, 안와, 이하선, 하인두 침범' },
      { stage: 'T4', shape: 'rect', x: 474, y: 694, width: 32, height: 100, rx: 8, lx: 980, ly: 748, anchor: 'end', text: 'T4: 하인두 (급상승!)', desc: '하인두까지 내려가면 바로 T4!' }
    ]
  },
  opx_pos_sag: {
    image: 'assets/anat_sagittal.jpg',
    title: '시상면 (Sagittal) — 후두개 설측면(T3) vs 하악/후두(T4)',
    regions: [
      { stage: 'T1', shape: 'ellipse', cx: 458, cy: 595, rx: 34, ry: 32, lx: 980, ly: 590, anchor: 'end', text: 'T1(≤2) · T2(2~4cm)', desc: '편도/설근부/연구개 크기 기준 (T1 ≤2cm, T2 >2~4cm)' },
      { stage: 'T2', shape: 'ellipse', cx: 454, cy: 615, rx: 46, ry: 44, lx: 980, ly: 640, anchor: 'end', text: 'T2: >2cm ~ ≤4cm', desc: '원발 >2cm ~ ≤4cm' },
      { stage: 'T3', shape: 'polygon', pts: '422,648 470,645 452,695 424,690', lx: 980, ly: 692, anchor: 'end', text: 'T3: 후두개 설측면', desc: '>4cm 또는 후두개 설측면 확장 (후두 침범 아님!)' },
      { stage: 'T4', shape: 'ellipse', cx: 356, cy: 660, rx: 60, ry: 32, lx: 18, ly: 688, anchor: 'start', text: 'T4: 외재설근·하악', desc: '후두, 외재설근, 내측익돌근, 경구개, 하악 또는 그 너머' },
      { stage: 'T4', shape: 'rect', x: 300, y: 506, width: 102, height: 26, rx: 6, lx: 18, ly: 520, anchor: 'start', text: 'T4: 경구개', desc: '경구개 침범 시 T4' },
      { stage: 'T4', shape: 'ellipse', cx: 445, cy: 748, rx: 34, ry: 34, lx: 980, ly: 752, anchor: 'end', text: 'T4: 후두 침범', desc: '후두 침범 시 T4' }
    ]
  },
  opx_pos_ax: {
    image: 'assets/anat_axial.jpg',
    title: '횡단면 (Axial) — T4(내측익돌근 이상) 및 경부 림프절(cN)',
    regions: [
      { stage: 'T4', shape: 'ellipse', cx: 332, cy: 468, rx: 40, ry: 40, lx: 18, ly: 452, anchor: 'start', text: 'T4: 내·외측익돌근', desc: 'p16+는 T4a/T4b 구분 없이 내측익돌근 이상이면 T4' },
      { stage: 'T4', shape: 'polygon', pts: '372,362 426,385 415,446 362,422', lx: 18, ly: 366, anchor: 'start', text: 'T4: 익돌판', desc: '익돌판 침범도 T4' },
      { stage: 'T4', shape: 'ellipse', cx: 665, cy: 600, rx: 38, ry: 34, lx: 980, ly: 602, anchor: 'end', text: 'T4: 경동맥(ICA)', desc: '경동맥 주변 침범도 T4' }
    ]
  },
  opx_neg_sag: {
    image: 'assets/anat_sagittal.jpg',
    title: '시상면 (Sagittal) — T4a(외재설근/후두) vs T4b(두개저)',
    regions: [
      { stage: 'T1', shape: 'ellipse', cx: 458, cy: 595, rx: 30, ry: 28, lx: 980, ly: 575, anchor: 'end', text: 'T1(≤2)·T2(2~4cm)', desc: '원발 크기 기준 T1/T2' },
      { stage: 'T3', shape: 'polygon', pts: '422,648 470,645 452,695 424,690', lx: 980, ly: 650, anchor: 'end', text: 'T3: 후두개 설측면', desc: '>4cm 또는 후두개 설측면 점막 확장' },
      { stage: 'T4a', shape: 'ellipse', cx: 356, cy: 660, rx: 60, ry: 32, lx: 18, ly: 688, anchor: 'start', text: 'T4a: 외재설근·하악', desc: '후두, 외재설근, 내측익돌근, 경구개, 하악 침범' },
      { stage: 'T4a', shape: 'rect', x: 300, y: 506, width: 102, height: 26, rx: 6, lx: 18, ly: 520, anchor: 'start', text: 'T4a: 경구개', desc: '경구개 침범 시 T4a' },
      { stage: 'T4a', shape: 'ellipse', cx: 445, cy: 748, rx: 34, ry: 34, lx: 980, ly: 748, anchor: 'end', text: 'T4a: 후두', desc: '후두 침범 시 T4a' },
      { stage: 'T4b', shape: 'polygon', pts: '466,430 534,430 540,515 472,518', lx: 980, ly: 468, anchor: 'end', text: 'T4b: 두개저·ICA', desc: '외측익돌근, 익돌판, 측방 비인두, 두개저, 경동맥 감쌈' }
    ]
  },
  opx_neg_ax: {
    image: 'assets/anat_axial.jpg',
    title: '횡단면 (Axial) — 내측익돌근(T4a) vs 외측익돌근·익돌판(T4b)',
    regions: [
      { stage: 'T4a', shape: 'ellipse', cx: 340, cy: 472, rx: 36, ry: 34, lx: 18, ly: 492, anchor: 'start', text: 'T4a: 내측익돌근', desc: '내측익돌근 침범은 T4a' },
      { stage: 'T4b', shape: 'ellipse', cx: 288, cy: 422, rx: 42, ry: 44, lx: 18, ly: 416, anchor: 'start', text: 'T4b: 외측익돌근', desc: '외측익돌근 침범은 T4b' },
      { stage: 'T4b', shape: 'polygon', pts: '372,362 426,385 415,446 362,422', lx: 18, ly: 342, anchor: 'start', text: 'T4b: 익돌판(뼈)', desc: '익돌판 침범은 T4b' },
      { stage: 'T4b', shape: 'ellipse', cx: 665, cy: 600, rx: 38, ry: 34, lx: 980, ly: 602, anchor: 'end', text: 'T4b: 경동맥(ICA)', desc: '경동맥 감쌈은 T4b' }
    ]
  },
  hypo_sag: {
    image: 'assets/anat_sagittal.jpg',
    title: '시상면 (Sagittal) — 식도 점막(T3) vs 식도근/연골(T4a)',
    regions: [
      { stage: 'T1', shape: 'ellipse', cx: 486, cy: 722, rx: 18, ry: 28, lx: 980, ly: 680, anchor: 'end', text: 'T1/T2: 하인두 아부위', desc: '1아부위 ≤2cm(T1), >1아부위 또는 2~4cm(T2)' },
      { stage: 'T3', shape: 'rect', x: 472, y: 742, width: 32, height: 70, rx: 8, lx: 980, ly: 748, anchor: 'end', text: 'T3: 식도점막·고정', desc: '>4cm, 편측 후두 고정, 또는 식도 점막 침범' },
      { stage: 'T4a', shape: 'rect', x: 492, y: 810, width: 42, height: 85, rx: 8, lx: 980, ly: 838, anchor: 'end', text: 'T4a: 식도근육층', desc: '갑상/윤상연골, 설골, 갑상선, 식도근, 중심구획 연부조직' },
      { stage: 'T4a', shape: 'rect', x: 400, y: 716, width: 28, height: 80, rx: 6, lx: 18, ly: 748, anchor: 'start', text: 'T4a: 갑상·윤상연골', desc: '갑상/윤상연골, 설골, 갑상선 침범' },
      { stage: 'T4b', shape: 'rect', x: 500, y: 635, width: 24, height: 220, rx: 6, lx: 980, ly: 598, anchor: 'end', text: 'T4b: 척추전근막', desc: '척추전근막, 경동맥 감쌈, 종격동 구조물 침범' }
    ]
  },
  hypo_cor: {
    image: 'assets/anat_coronal.jpg',
    title: '관상면 (Coronal) — 연골/갑상선(T4a) · 경부/중심 림프절',
    regions: [
      { stage: 'T3', shape: 'ellipse', cx: 500, cy: 338, rx: 56, ry: 22, lx: 18, ly: 342, anchor: 'start', text: 'T3: 편측후두 고정', desc: '편측 후두 고정 시 T3' },
      { stage: 'T4a', shape: 'rect', x: 334, y: 280, width: 34, height: 175, rx: 8, lx: 18, ly: 446, anchor: 'start', text: 'T4a: 갑상/윤상연골', desc: '연골 침범 시 T4a' },
      { stage: 'T4a', shape: 'ellipse', cx: 628, cy: 650, rx: 62, ry: 82, lx: 980, ly: 646, anchor: 'end', text: 'T4a: 갑상선 침범', desc: '갑상선 침범 시 T4a (갑상선절제 고려)' },
      { stage: 'T4b', shape: 'rect', x: 420, y: 790, width: 160, height: 85, rx: 12, lx: 980, ly: 832, anchor: 'end', text: 'T4b: 종격동·ICA', desc: '종격동/경동맥/척추전근막 침범' }
    ]
  },
  supra_cor: {
    image: 'assets/anat_coronal.jpg',
    title: '성문상암 관상면 — 아부위(T1/2) · PES/PGS(T3) · 외측피질(T4a)',
    regions: [
      { stage: 'T1', shape: 'ellipse', cx: 500, cy: 235, rx: 48, ry: 30, lx: 18, ly: 225, anchor: 'start', text: 'T1: 1아부위(정상운동)', desc: '성문상부 1개 아부위 국한 + 정상 성대운동' },
      { stage: 'T2', shape: 'rect', x: 422, y: 215, width: 156, height: 96, rx: 14, lx: 980, ly: 256, anchor: 'end', text: 'T2: 인접/성문(고정-)', desc: '>1개 아부위/성문/설근·이상와내측 (고정 없음)' },
      { stage: 'T3', shape: 'rect', x: 382, y: 265, width: 32, height: 150, rx: 8, lx: 18, ly: 396, anchor: 'start', text: 'T3: PGS·내측피질', desc: '성대고정, 윤상후부, PES, PGS, 내측피질 침범' },
      { stage: 'T4a', shape: 'rect', x: 334, y: 280, width: 34, height: 175, rx: 8, lx: 18, ly: 468, anchor: 'start', text: 'T4a: 외측피질 관통', desc: '갑상연골 외측피질 관통, 후두외 침범' },
      { stage: 'T4b', shape: 'rect', x: 420, y: 790, width: 160, height: 85, rx: 12, lx: 980, ly: 832, anchor: 'end', text: 'T4b: 종격동·ICA', desc: '척추전공간, 경동맥 감쌈, 종격동 침범' }
    ]
  },
  supra_sag: {
    image: 'assets/anat_sagittal.jpg',
    title: '성문상암 시상면 — 후두개전강(PES, T3) · 설근/후두개곡(T2)',
    regions: [
      { stage: 'T1', shape: 'ellipse', cx: 448, cy: 678, rx: 22, ry: 22, lx: 980, ly: 668, anchor: 'end', text: 'T1: 1개 성문상 아부위', desc: '1개 아부위 국한 + 정상 운동' },
      { stage: 'T2', shape: 'ellipse', cx: 422, cy: 656, rx: 28, ry: 26, lx: 18, ly: 656, anchor: 'start', text: 'T2: 후두개곡·설근 점막', desc: '고정 없는 인접 외측 점막 확장' },
      { stage: 'T3', shape: 'rect', x: 416, y: 702, width: 24, height: 42, rx: 6, lx: 18, ly: 726, anchor: 'start', text: 'T3: 후두개전강(PES)', desc: '후두개전강(PES)·PGS·내측피질 침범' },
      { stage: 'T4a', shape: 'rect', x: 398, y: 735, width: 24, height: 60, rx: 6, lx: 18, ly: 790, anchor: 'start', text: 'T4a: 외측피질·갑상선', desc: '외측피질 관통, 후두외 구조 침범' },
      { stage: 'T4b', shape: 'rect', x: 498, y: 690, width: 24, height: 180, rx: 6, lx: 980, ly: 822, anchor: 'end', text: 'T4b: 척추전공간', desc: '척추전공간/경동맥/종격동' }
    ]
  },
  glot_cor: {
    image: 'assets/anat_coronal.jpg',
    title: '성문암 관상면 — T1a/b(진성대) · PGS/내측피질(T3) · 외측피질(T4a)',
    regions: [
      { stage: 'T1', shape: 'ellipse', cx: 500, cy: 338, rx: 56, ry: 20, lx: 18, ly: 338, anchor: 'start', text: 'T1a(1)/T1b(2): 성대', desc: '성대 국한(전·후교련 포함) + 정상 성대운동' },
      { stage: 'T2', shape: 'rect', x: 432, y: 298, width: 136, height: 84, rx: 12, lx: 980, ly: 306, anchor: 'end', text: 'T2: 상/하 확장·제한', desc: '성문상/하 확장 및/또는 운동 제한' },
      { stage: 'T3', shape: 'rect', x: 382, y: 280, width: 30, height: 130, rx: 8, lx: 18, ly: 406, anchor: 'start', text: 'T3: PGS·내측피질', desc: '성대고정, PGS, 갑상연골 내측피질 침범' },
      { stage: 'T4a', shape: 'rect', x: 334, y: 280, width: 34, height: 175, rx: 8, lx: 18, ly: 478, anchor: 'start', text: 'T4a: 외측피질 관통', desc: '갑상연골 외측피질 관통, 윤상연골/기관/갑상선 침범' },
      { stage: 'T4b', shape: 'rect', x: 420, y: 790, width: 160, height: 85, rx: 12, lx: 980, ly: 832, anchor: 'end', text: 'T4b: 종격동·ICA', desc: '척추전공간, 경동맥 감쌈, 종격동 침범' }
    ]
  },
  glot_sag: {
    image: 'assets/anat_sagittal.jpg',
    title: '성문암 시상면 — 진성대(T1) · 갑상연골 내/외측피질(T3/T4a)',
    regions: [
      { stage: 'T1', shape: 'ellipse', cx: 455, cy: 760, rx: 28, ry: 16, lx: 980, ly: 758, anchor: 'end', text: 'T1: 진성대 국한', desc: '정상 운동, 전·후교련 포함' },
      { stage: 'T2', shape: 'rect', x: 432, y: 720, width: 42, height: 68, rx: 8, lx: 18, ly: 716, anchor: 'start', text: 'T2: 상/하 확장', desc: '성문상/하 확장 및/또는 운동 제한' },
      { stage: 'T3', shape: 'rect', x: 416, y: 730, width: 20, height: 48, rx: 6, lx: 18, ly: 768, anchor: 'start', text: 'T3: 내측피질·PGS', desc: '성대고정, PGS, 내측피질 침범' },
      { stage: 'T4a', shape: 'rect', x: 396, y: 730, width: 22, height: 68, rx: 6, lx: 18, ly: 816, anchor: 'start', text: 'T4a: 외측피질 관통', desc: '외측피질 관통, 윤상연골/기관/갑상선 침범' },
      { stage: 'T4b', shape: 'rect', x: 498, y: 690, width: 24, height: 180, rx: 6, lx: 980, ly: 822, anchor: 'end', text: 'T4b: 척추전공간', desc: '척추전공간/경동맥/종격동' }
    ]
  },
  subglot_cor: {
    image: 'assets/anat_coronal.jpg',
    title: '성문하암 관상면 — 성문하(T1) · 윤상/갑상연골(T4a) · 중심경부 LN',
    regions: [
      { stage: 'T1', shape: 'rect', x: 446, y: 378, width: 108, height: 84, rx: 14, lx: 18, ly: 416, anchor: 'start', text: 'T1: 성문하부 국한', desc: '성문하부에 국한' },
      { stage: 'T2', shape: 'ellipse', cx: 500, cy: 338, rx: 56, ry: 22, lx: 18, ly: 336, anchor: 'start', text: 'T2: 성대 확장', desc: '성대 확장 (정상 또는 운동 제한)' },
      { stage: 'T3', shape: 'rect', x: 382, y: 330, width: 32, height: 105, rx: 8, lx: 980, ly: 382, anchor: 'end', text: 'T3: 고정·내측피질', desc: '성대 고정 및/또는 갑상연골 내측피질 침범' },
      { stage: 'T4a', shape: 'rect', x: 400, y: 472, width: 200, height: 74, rx: 12, lx: 980, ly: 516, anchor: 'end', text: 'T4a: 윤상/갑상연골', desc: '윤상연골 또는 갑상연골 침범, 기관/갑상선 침범' },
      { stage: 'T4a', shape: 'ellipse', cx: 500, cy: 845, rx: 88, ry: 48, lx: 18, ly: 848, anchor: 'start', text: 'Level VI/VII LN', desc: '중심경부(Delphian/기관주위)·상종격동 전이 흔함' },
      { stage: 'T4b', shape: 'rect', x: 420, y: 760, width: 160, height: 55, rx: 10, lx: 980, ly: 786, anchor: 'end', text: 'T4b: 종격동·ICA', desc: '척추전공간, 경동맥 감쌈, 종격동 침범' }
    ]
  },
  subglot_sag: {
    image: 'assets/anat_sagittal.jpg',
    title: '성문하암 시상면 — 윤상연골/기관/갑상선(T4a)',
    regions: [
      { stage: 'T1', shape: 'rect', x: 438, y: 782, width: 42, height: 42, rx: 8, lx: 980, ly: 788, anchor: 'end', text: 'T1: 성문하 국한', desc: '성문하부 국한' },
      { stage: 'T2', shape: 'ellipse', cx: 455, cy: 758, rx: 28, ry: 18, lx: 980, ly: 734, anchor: 'end', text: 'T2: 성대 확장', desc: '성대 확장 (정상 또는 운동 제한)' },
      { stage: 'T3', shape: 'rect', x: 416, y: 736, width: 22, height: 44, rx: 6, lx: 18, ly: 742, anchor: 'start', text: 'T3: 내측피질·고정', desc: '성대고정 / 갑상연골 내측피질' },
      { stage: 'T4a', shape: 'rect', x: 418, y: 808, width: 52, height: 95, rx: 8, lx: 18, ly: 842, anchor: 'start', text: 'T4a: 윤상·기관·갑상선', desc: '윤상/갑상연골, 기관, 갑상선, 식도 침범' },
      { stage: 'T4b', shape: 'rect', x: 498, y: 720, width: 24, height: 170, rx: 6, lx: 980, ly: 856, anchor: 'end', text: 'T4b: 척추전공간', desc: '척추전공간/경동맥/종격동' }
    ]
  },
  thyroid_cor: {
    image: 'assets/anat_coronal.jpg',
    title: '관상면 (Coronal) — 피대근(T3b) · 기관/RLN(T4a) · N1a/N1b',
    regions: [
      { stage: 'T1', shape: 'ellipse', cx: 372, cy: 650, rx: 32, ry: 36, lx: 18, ly: 638, anchor: 'start', text: 'T1/T2/T3a: 갑상선내', desc: '갑상선 내 국한 (T1 ≤2cm, T2 2~4cm, T3a >4cm)' },
      { stage: 'T3b', shape: 'ellipse', cx: 628, cy: 650, rx: 66, ry: 90, lx: 980, ly: 638, anchor: 'end', text: 'T3b: 육안적 피대근', desc: '크기 무관, 육안적 피대근(gross strap muscles) 침범' },
      { stage: 'T4a', shape: 'rect', x: 432, y: 515, width: 136, height: 105, rx: 12, lx: 980, ly: 540, anchor: 'end', text: 'T4a: 후두·기관·RLN', desc: '피하, 후두, 기관, 식도, 반회후두신경(RLN) 침범' },
      { stage: 'T4b', shape: 'rect', x: 416, y: 785, width: 168, height: 90, rx: 12, lx: 18, ly: 760, anchor: 'start', text: 'T4b: 척추전·대혈관', desc: '척추전근막, 경동맥/종격동 혈관 감쌈' },
      { stage: 'N1a', shape: 'ellipse', cx: 500, cy: 855, rx: 95, ry: 52, lx: 980, ly: 878, anchor: 'end', text: 'N1a: 중심(VI/VII)', desc: 'Level VI (기관주위·기관전) 및 Level VII (상종격동)' },
      { stage: 'N1b', shape: 'rect', x: 245, y: 270, width: 65, height: 550, rx: 22, lx: 18, ly: 340, anchor: 'start', text: 'N1b: 측경부(I~V)', desc: '편측/양측/반대측 측경부(I~V) 또는 인두후 LN' }
    ]
  },
  thyroid_sag: {
    image: 'assets/anat_sagittal.jpg',
    title: '시상면 (Sagittal) — 전경부 갑상선 · 기관/식도(T4a) · 척추전(T4b)',
    regions: [
      { stage: 'T1', shape: 'ellipse', cx: 435, cy: 920, rx: 26, ry: 26, lx: 18, ly: 916, anchor: 'start', text: 'T1~T3a: 갑상선', desc: '갑상선 내 국한 (≤2 / 2~4 / >4cm)' },
      { stage: 'T4a', shape: 'rect', x: 435, y: 815, width: 46, height: 92, rx: 8, lx: 18, ly: 836, anchor: 'start', text: 'T4a: 기관/식도 침범', desc: '기관, 후두, 식도, RLN 침범' },
      { stage: 'T4b', shape: 'rect', x: 498, y: 740, width: 26, height: 155, rx: 6, lx: 980, ly: 822, anchor: 'end', text: 'T4b: 척추전근막', desc: '척추전근막/경동맥/종격동 침범' }
    ]
  },
  maxillary_ax: {
    image: 'assets/anat_axial.jpg',
    title: '상악동암 횡단면 (Axial) — 점막(T1) · 후벽/익돌와(T3) · 익돌판/측두하와(T4a)',
    regions: [
      { stage: 'T1', shape: 'ellipse', cx: 362, cy: 290, rx: 38, ry: 34, lx: 18, ly: 222, anchor: 'start', text: 'T1: 상악동 점막 국한', desc: '상악동 점막에 국한 (골미란·파괴 없음)' },
      { stage: 'T2', shape: 'ellipse', cx: 638, cy: 290, rx: 56, ry: 50, lx: 980, ly: 256, anchor: 'end', text: 'T2: 골미란(후벽·익돌판 외)', desc: '경구개/중비도 포함 골미란·파괴 (후벽·익돌판 제외)' },
      { stage: 'T3', shape: 'rect', x: 300, y: 334, width: 112, height: 28, rx: 6, lx: 18, ly: 312, anchor: 'start', text: 'T3: 후벽 골·익돌와·사골', desc: '후벽 골, 피하조직, 안와저/내벽, 익돌와, 사골동 침범' },
      { stage: 'T4a', shape: 'polygon', pts: '372,362 426,385 415,446 362,422', lx: 18, ly: 392, anchor: 'start', text: 'T4a: 익돌판·측두하와', desc: '전안와, 볼 피부, 익돌판, 측두하와, 사상판(T4a!), 접형/전두동' },
      { stage: 'T4a', shape: 'ellipse', cx: 292, cy: 364, rx: 34, ry: 30, lx: 18, ly: 454, anchor: 'start', text: 'T4a: 볼 피부·전안와', desc: '볼 피부 및 전안와 내용물 침범' },
      { stage: 'T4b', shape: 'ellipse', cx: 500, cy: 472, rx: 78, ry: 56, lx: 980, ly: 472, anchor: 'end', text: 'T4b: 비인두·사대·경막', desc: '안와첨, 경막, 뇌, 중두개와, V2 외 뇌신경, 비인두, 사대' }
    ]
  },
  maxillary_sag: {
    image: 'assets/anat_sagittal.jpg',
    title: '상악동암 시상면 (Sagittal) — 경구개(T2) · 사상판(T4a!) · 경막/뇌(T4b)',
    regions: [
      { stage: 'T2', shape: 'rect', x: 282, y: 506, width: 114, height: 26, rx: 6, lx: 18, ly: 528, anchor: 'start', text: 'T2: 경구개/치조골 미란', desc: '후벽·익돌판 제외한 골미란/파괴(경구개·중비도 포함)' },
      { stage: 'T3', shape: 'rect', x: 344, y: 408, width: 70, height: 34, rx: 8, lx: 18, ly: 432, anchor: 'start', text: 'T3: 사골동·안와저/내벽', desc: '상악동 후벽, 안와저/내벽, 익돌와, 사골동 침범' },
      { stage: 'T4a', shape: 'rect', x: 348, y: 376, width: 68, height: 26, rx: 6, lx: 18, ly: 366, anchor: 'start', text: 'T4a: 사상판(상악동!)', desc: '주의: 사상판 침범은 비강·사골동=T3, 상악동=T4a!' },
      { stage: 'T4a', shape: 'ellipse', cx: 282, cy: 330, rx: 28, ry: 38, lx: 18, ly: 306, anchor: 'start', text: 'T4a: 전두동·접형동', desc: '전두동·접형동·익돌판·측두하와·전안와 침범' },
      { stage: 'T4b', shape: 'ellipse', cx: 456, cy: 312, rx: 110, ry: 62, lx: 980, ly: 292, anchor: 'end', text: 'T4b: 안와첨·경막·뇌', desc: '안와첨, 경막, 뇌, 중두개와, V2 외 뇌신경, 비인두, 사대' }
    ]
  },
  nasal_sag: {
    image: 'assets/anat_sagittal.jpg',
    title: '비강·사골동암 시상면 (Sagittal) — 아부위(T1/2) · 사상판(T3!) · 전두개와/접형동(T4a)',
    regions: [
      { stage: 'T1', shape: 'ellipse', cx: 318, cy: 456, rx: 56, ry: 30, lx: 18, ly: 468, anchor: 'start', text: 'T1: 1개 아부위(골무관)', desc: '1개 아부위 국한 (골침범 유무 무관)' },
      { stage: 'T2', shape: 'rect', x: 274, y: 422, width: 120, height: 64, rx: 12, lx: 18, ly: 530, anchor: 'start', text: 'T2: 2아부위·비사골복합', desc: '2개 아부위 또는 인접 비사골 영역 확장 (골침범 유무 무관)' },
      { stage: 'T3', shape: 'rect', x: 348, y: 382, width: 68, height: 34, rx: 8, lx: 18, ly: 384, anchor: 'start', text: 'T3: 사상판(비강·사골!)', desc: '주의: 사상판 침범은 비강·사골동=T3 (상악동은 T4a)' },
      { stage: 'T4a', shape: 'ellipse', cx: 282, cy: 326, rx: 30, ry: 40, lx: 18, ly: 314, anchor: 'start', text: 'T4a: 전두·접형·최소ACF', desc: '전안와, 코/볼 피부, 최소 전두개와, 익돌판, 접형동/전두동' },
      { stage: 'T4b', shape: 'ellipse', cx: 456, cy: 312, rx: 110, ry: 62, lx: 980, ly: 292, anchor: 'end', text: 'T4b: 안와첨·경막·뇌', desc: '안와첨, 경막, 뇌, 중두개와, V2 외 뇌신경, 비인두, 사대' }
    ]
  },
  nasal_ax: {
    image: 'assets/anat_axial.jpg',
    title: '비강·사골동암 횡단면 (Axial) — 비강(T1/2) · 상악동(T3) · 익돌판(T4a)',
    regions: [
      { stage: 'T1', shape: 'rect', x: 454, y: 185, width: 92, height: 150, rx: 18, lx: 500, ly: 32, anchor: 'middle', text: 'T1: 1아부위 국한', desc: '비강·사골 1개 아부위 국한 (골침범 유무 무관)' },
      { stage: 'T2', shape: 'rect', x: 432, y: 175, width: 136, height: 205, rx: 22, lx: 980, ly: 206, anchor: 'end', text: 'T2: 2개 아부위 확장', desc: '2개 아부위 또는 인접 비사골 영역 침범' },
      { stage: 'T3', shape: 'ellipse', cx: 362, cy: 290, rx: 52, ry: 48, lx: 18, ly: 256, anchor: 'start', text: 'T3: 상악동·안와내벽/저', desc: '안와 내벽/저, 상악동, 구개, 사상판 침범' },
      { stage: 'T4a', shape: 'polygon', pts: '372,362 426,385 415,446 362,422', lx: 18, ly: 392, anchor: 'start', text: 'T4a: 익돌판·코/볼피부', desc: '전안와, 코/볼 피부, 최소 전두개와, 익돌판, 접형/전두동' },
      { stage: 'T4b', shape: 'ellipse', cx: 500, cy: 472, rx: 78, ry: 56, lx: 980, ly: 472, anchor: 'end', text: 'T4b: 비인두·사대·뇌', desc: '안와첨, 경막, 뇌, 중두개와, V2 외 뇌신경, 비인두, 사대' }
    ]
  },
  salivary_ax: {
    image: 'assets/anat_axial.jpg',
    title: '횡단면 (Axial) — 이하선 실질내(T1~2) · 실질외(T3) · 안면신경(T4a)',
    regions: [
      { stage: 'T1', shape: 'ellipse', cx: 235, cy: 575, rx: 30, ry: 30, lx: 18, ly: 556, anchor: 'start', text: 'T1(≤2)·T2(2~4cm)', desc: '타액선 실질 내 국한 (실질외 침범 없음)' },
      { stage: 'T3', shape: 'ellipse', cx: 235, cy: 578, rx: 68, ry: 66, lx: 18, ly: 656, anchor: 'start', text: 'T3: >4cm / 실질외', desc: '>4cm 또는 임상적·육안적 실질외 연부조직 침범' },
      { stage: 'T4a', shape: 'ellipse', cx: 765, cy: 580, rx: 66, ry: 66, lx: 980, ly: 580, anchor: 'end', text: 'T4a: 안면신경·피부·하악', desc: '안면신경(CN VII), 피부, 하악골, 외이도 침범' },
      { stage: 'T4b', shape: 'polygon', pts: '368,365 426,385 415,446 362,422', lx: 18, ly: 356, anchor: 'start', text: 'T4b: 두개저·익돌판', desc: '두개저, 익돌판 침범 및/또는 경동맥 감쌈' }
    ]
  },
  salivary_cor: {
    image: 'assets/anat_coronal.jpg',
    title: '관상면 (Coronal) — 경부 림프절(9판: N1 1–3개 · N2 ≥4개/ENE+)',
    regions: [
      { stage: 'T3', shape: 'rect', x: 245, y: 270, width: 65, height: 550, rx: 22, lx: 18, ly: 340, anchor: 'start', text: 'N1: 1–3개 ENE- (Level II–IV)', desc: 'AJCC 9판(2026): pN0 최소 6개 LN 검사; N1 = 1–3개 ENE-' },
      { stage: 'T4b', shape: 'rect', x: 690, y: 270, width: 65, height: 550, rx: 22, lx: 980, ly: 340, anchor: 'end', text: 'N2: ≥4개 or ENE+ (N3 폐지)', desc: 'AJCC 9판(2026): N3 폐지! ≥4개 또는 iENE/pENE+ 시 N2 (Stage IIIB)' }
    ]
  },
  melanoma_sag: {
    image: 'assets/anat_sagittal.jpg',
    title: '시상면 (Sagittal) — T1/T2 없음, 점막 국한도 T3',
    regions: [
      { stage: 'T3', shape: 'ellipse', cx: 325, cy: 452, rx: 72, ry: 36, lx: 18, ly: 452, anchor: 'start', text: 'T3: 점막 국한 (두께 무관)', desc: 'T1/T2 없음! 두께·크기 무관하게 점막 및 직하부 국한' },
      { stage: 'T4a', shape: 'rect', x: 272, y: 504, width: 128, height: 34, rx: 8, lx: 18, ly: 536, anchor: 'start', text: 'T4a: 심부연부·연골·골', desc: '심부 연부조직, 연골, 골, 상부 피부 침범' },
      { stage: 'T4b', shape: 'ellipse', cx: 472, cy: 318, rx: 112, ry: 58, lx: 980, ly: 300, anchor: 'end', text: 'T4b: 뇌·경막·두개저', desc: '뇌, 경막, 두개저, 하위 CN(IX-XII), 저작공간, 경동맥' }
    ]
  },
  melanoma_ax: {
    image: 'assets/anat_axial.jpg',
    title: '횡단면 (Axial) — 심부/골(T4a) vs 저작공간/경동맥(T4b)',
    regions: [
      { stage: 'T3', shape: 'rect', x: 432, y: 175, width: 136, height: 195, rx: 22, lx: 500, ly: 32, anchor: 'middle', text: 'T3: 비강 점막 국한', desc: '비강 용종성 점막 병변도 T3' },
      { stage: 'T4a', shape: 'ellipse', cx: 362, cy: 290, rx: 52, ry: 48, lx: 18, ly: 266, anchor: 'start', text: 'T4a: 상악동 골/피부', desc: '연골·골·상부 피부 침범' },
      { stage: 'T4b', shape: 'ellipse', cx: 295, cy: 452, rx: 54, ry: 52, lx: 18, ly: 452, anchor: 'start', text: 'T4b: 저작공간·ICA', desc: '저작공간·경동맥·척추전공간 침범' }
    ]
  },
  onb_sag: {
    image: 'assets/anat_sagittal.jpg',
    title: '시상면 (Sagittal) — 비강(A) · 부비동(B) · 사상판/두개내(C)',
    regions: [
      { stage: 'T1', shape: 'ellipse', cx: 325, cy: 446, rx: 64, ry: 34, lx: 18, ly: 468, anchor: 'start', text: 'Kadish A: 비강 내 국한', desc: '비강 내에 국한 (Dulguerov T1)' },
      { stage: 'T2', shape: 'rect', x: 348, y: 388, width: 118, height: 48, rx: 10, lx: 18, ly: 388, anchor: 'start', text: 'Kadish B: 사골·접형동', desc: '비강 및 부비동 확장 (Dulguerov T2)' },
      { stage: 'T3', shape: 'ellipse', cx: 430, cy: 320, rx: 105, ry: 56, lx: 980, ly: 296, anchor: 'end', text: 'Kadish C: 안와·두개저·뇌', desc: '사상판 돌파, 안와, 경막, 뇌실질 침범 (Dulguerov T3/T4)' }
    ]
  },
  onb_ax: {
    image: 'assets/anat_axial.jpg',
    title: '횡단면 (Axial) — 비강(A) · 상악동(B) · 비부비동 외(C)',
    regions: [
      { stage: 'T1', shape: 'rect', x: 432, y: 175, width: 136, height: 195, rx: 22, lx: 500, ly: 32, anchor: 'middle', text: 'Kadish A: 비강 국한', desc: '비강 내 국한' },
      { stage: 'T2', shape: 'ellipse', cx: 362, cy: 290, rx: 52, ry: 48, lx: 18, ly: 248, anchor: 'start', text: 'Kadish B: 상악동/부비동', desc: '부비동 확장' },
      { stage: 'T3', shape: 'polygon', pts: '372,362 426,385 415,446 362,422', lx: 18, ly: 372, anchor: 'start', text: 'Kadish C: 두개저/익돌판', desc: '안와·두개저·익돌판·두개내 확장' }
    ]
  },
  cup_sag: {
    image: 'assets/anat_sagittal.jpg',
    title: '시상면 (Sagittal) — 바이러스별 숨은 원발 표적 부위',
    regions: [
      { stage: 'T1', shape: 'ellipse', cx: 462, cy: 492, rx: 40, ry: 36, lx: 980, ly: 492, anchor: 'end', text: 'EBV(+): 비인두 표적', desc: 'EBV+ CUP는 비인두암 9판 체계 및 비인두 표적 RT' },
      { stage: 'T2', shape: 'ellipse', cx: 458, cy: 598, rx: 40, ry: 42, lx: 980, ly: 604, anchor: 'end', text: 'HPV(+): 구인두 표적', desc: 'HPV+ CUP는 구인두 p16+ 9판(2026) 체계 및 구인두 표적 RT (전점막조사 지양)' }
    ]
  },
  cup_cor: {
    image: 'assets/anat_coronal.jpg',
    title: '관상면 (Coronal) — 경부 림프절(N1~N3) 전이 및 표적조사',
    regions: [
      { stage: 'T1', shape: 'rect', x: 245, y: 270, width: 65, height: 550, rx: 22, lx: 18, ly: 340, anchor: 'start', text: 'Level II~V (원발 추정)', desc: '낭성 LN은 영상유도 침생검 권장; EBV/HPV 검사 필수' },
      { stage: 'T3', shape: 'rect', x: 690, y: 270, width: 65, height: 550, rx: 22, lx: 980, ly: 340, anchor: 'end', text: '양측/반대측 (N2~N3)', desc: 'EBV-/HPV- Table 7: N1=III, N2=IVA, N3=IVB, M1=IVC' }
    ]
  },
  eac_temp: {
    image: 'assets/anat_temporal.jpg',
    title: '측두골 관상면 — Mod. Pittsburgh (T1~T4 저항선)',
    regions: [
      { stage: 'T1', shape: 'ellipse', cx: 375, cy: 534, rx: 112, ry: 32, lx: 18, ly: 530, anchor: 'start', text: 'T1: 외이도 국한(골미란-)', desc: '외이도에 국한, 골미란 및 연조직 확장 없음 (Sleeve / LTBR)' },
      { stage: 'T2', shape: 'rect', x: 332, y: 568, width: 162, height: 32, rx: 8, lx: 18, ly: 590, anchor: 'start', text: 'T2: 부분층 골미란/<0.5cm', desc: '부분층 외이도 골미란 또는 <0.5cm 연조직 침범 (LTBR)' },
      { stage: 'T3', shape: 'ellipse', cx: 455, cy: 422, rx: 82, ry: 52, lx: 18, ly: 382, anchor: 'start', text: 'T3: 전층미란·중이·유양동', desc: '골부 외이도 전층 미란(<0.5cm), 중이강, 유양동 침범 (LTBR/STBR+PORT)' },
      { stage: 'T3', shape: 'ellipse', cx: 568, cy: 524, rx: 58, ry: 74, lx: 980, ly: 524, anchor: 'end', text: 'T3: 중이강 침범', desc: '고막을 넘어 중이강/유양동 침범 시 T3' },
      { stage: 'T4', shape: 'ellipse', cx: 742, cy: 492, rx: 94, ry: 102, lx: 980, ly: 432, anchor: 'end', text: 'T4: 와우·추체첨·안면신경', desc: '와우, 추체첨, 중이 내측벽, 경막, 경동맥관, 경정맥공, >0.5cm, 안면신경 마비' },
      { stage: 'T4', shape: 'rect', x: 430, y: 312, width: 320, height: 52, rx: 12, lx: 500, ly: 140, anchor: 'middle', text: 'T4: 중두개와 경막(Dura) 침범', desc: '경막 침범 시 T4' },
      { stage: 'T4', shape: 'ellipse', cx: 642, cy: 702, rx: 108, ry: 60, lx: 980, ly: 740, anchor: 'end', text: 'T4: 경정맥구·내경동맥관', desc: '경정맥공 또는 내경동맥관 침범 시 T4' },
      { stage: 'T4', shape: 'ellipse', cx: 412, cy: 752, rx: 68, ry: 76, lx: 18, ly: 780, anchor: 'start', text: 'T4: >0.5cm 연조직/이하선', desc: '0.5cm 초과 광범위 연조직 확장 시 T4' }
    ]
  },
  eac_ax: {
    image: 'assets/anat_axial.jpg',
    title: '횡단면 (Axial) — 이하선 · 하악 · 경동맥초 인접 관계',
    regions: [
      { stage: 'T4', shape: 'ellipse', cx: 235, cy: 578, rx: 64, ry: 64, lx: 18, ly: 580, anchor: 'start', text: 'T4: 이하선/광범위(>0.5cm)', desc: '전하방 이하선 침범 및 >0.5cm 연조직 침범 시 이하선절제 동반' },
      { stage: 'T4', shape: 'ellipse', cx: 665, cy: 600, rx: 40, ry: 36, lx: 980, ly: 602, anchor: 'end', text: 'T4: 경동맥(ICA)·경정맥', desc: '경동맥관·경정맥공 침범 시 T4' }
    ]
  }
};

const DUAL_VIEW_MAP = {
  oral:     { stages: ['T1','T2','T3','T4a','T4b'], views: ['oral_sag', 'oral_ax'] },
  npc:      { stages: ['T1','T2','T3','T4'],        views: ['npc_ax', 'npc_sag'] },
  opx_pos:  { stages: ['T1','T2','T3','T4'],        views: ['opx_pos_sag', 'opx_pos_ax'] },
  opx_neg:  { stages: ['T1','T2','T3','T4a','T4b'], views: ['opx_neg_sag', 'opx_neg_ax'] },
  hypo:     { stages: ['T1','T2','T3','T4a','T4b'], views: ['hypo_sag', 'hypo_cor'] },
  supraglottis: { stages: ['T1','T2','T3','T4a','T4b'], views: ['supra_cor', 'supra_sag'] },
  glottis:      { stages: ['T1','T2','T3','T4a','T4b'], views: ['glot_cor', 'glot_sag'] },
  subglottis:   { stages: ['T1','T2','T3','T4a','T4b'], views: ['subglot_cor', 'subglot_sag'] },
  maxillary:     { stages: ['T1','T2','T3','T4a','T4b'], views: ['maxillary_ax', 'maxillary_sag'] },
  nasal_ethmoid: { stages: ['T1','T2','T3','T4a','T4b'], views: ['nasal_sag', 'nasal_ax'] },
  salivary: { stages: ['T1','T2','T3','T4a','T4b'], views: ['salivary_ax', 'salivary_cor'] },
  melanoma: { stages: ['T3','T4a','T4b'],           views: ['melanoma_sag', 'melanoma_ax'] },
  thyroid:  { stages: ['T1','T2','T3a','T3b','T4a','T4b','N1a','N1b'], views: ['thyroid_cor', 'thyroid_sag'] },
  onb:      { stages: ['T1','T2','T3'],             views: ['onb_sag', 'onb_ax'] },
  eac:      { stages: ['T1','T2','T3','T4'],        views: ['eac_temp', 'eac_ax'] },
  cup:      { stages: ['T1','T2','T3'],             views: ['cup_sag', 'cup_cor'] }
};

function renderSingleAtlasSVG(spec, activeStage) {
  const isHitFn = (stName) => activeStage === 'ALL' || stName === activeStage ||
    (activeStage === 'T4' && (stName === 'T4a' || stName === 'T4b')) ||
    (activeStage === 'T3' && stName === 'T3a') ||
    (activeStage === 'T2' && stName === 'T1/T2');

  const shapesHtml = spec.regions.map(r => {
    const st = STAGE_STYLE[r.stage] || STAGE_STYLE.T1;
    const isHit = isHitFn(r.stage);
    const op = isHit ? (activeStage === 'ALL' ? 0.34 : 0.48) : 0.05;
    const sop = isHit ? 0.95 : 0.16;
    const sw = isHit ? (activeStage === 'ALL' ? 2.5 : 4) : 1.2;
    if (r.shape === 'ellipse') return `<ellipse cx="${r.cx}" cy="${r.cy}" rx="${r.rx}" ry="${r.ry}" fill="${st.fill}" fill-opacity="${op}" stroke="${st.stroke}" stroke-width="${sw}" stroke-opacity="${sop}"/>`;
    if (r.shape === 'rect') return `<rect x="${r.x}" y="${r.y}" width="${r.width}" height="${r.height}" rx="${r.rx || 6}" fill="${st.fill}" fill-opacity="${op}" stroke="${st.stroke}" stroke-width="${sw}" stroke-opacity="${sop}"/>`;
    return `<polygon points="${r.pts}" fill="${st.fill}" fill-opacity="${op}" stroke="${st.stroke}" stroke-width="${sw}" stroke-opacity="${sop}"/>`;
  }).join('');

  const labelsHtml = spec.regions.map(r => {
    const st = STAGE_STYLE[r.stage] || STAGE_STYLE.T1;
    const isHit = isHitFn(r.stage);
    const op = isHit ? 1 : 0.2;
    let tx = r.cx, ty = r.cy;
    if (r.shape === 'rect') { tx = r.x + r.width / 2; ty = r.y + r.height / 2; }
    if (r.shape === 'polygon') {
      const pts = r.pts.split(' ').map(p => p.split(',').map(Number));
      tx = pts.reduce((a, b) => a + b[0], 0) / pts.length;
      ty = pts.reduce((a, b) => a + b[1], 0) / pts.length;
    }
    const estW = Math.min(285, Math.max(115, r.text.length * 11.2 + 22));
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
        <text x="${textX}" y="${r.ly + 5}" fill="${st.fg}" font-size="13.5" font-weight="800" text-anchor="${r.anchor}">${r.text}</text>
      </g>`;
  }).join('');

  return `
    <div class="atlas-svg-box">
      <div style="background:#0f172a; color:#f8fafc; padding:8px 14px; border-radius:9px 9px 0 0; font-size:0.86rem; font-weight:800;">${spec.title}</div>
      <svg viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg" style="border-radius:0 0 9px 9px;">
        <rect width="1000" height="1000" fill="#ffffff"/>
        <image href="${spec.image}" x="0" y="0" width="1000" height="1000" preserveAspectRatio="xMidYMid meet"/>
        ${shapesHtml}
        ${labelsHtml}
      </svg>
    </div>`;
}

function renderAtlasDiagram(cancerId, activeStage = 'ALL') {
  const cfg = DUAL_VIEW_MAP[cancerId] || DUAL_VIEW_MAP.oral;
  const viewSpecs = cfg.views.map(k => ANAT_VIEWS[k]);
  const allRegions = viewSpecs.flatMap(v => v.regions);

  const matchedDesc = activeStage === 'ALL'
    ? '좌우 두 단면이 동시에 표시됩니다. 위 버튼이나 상단 T×N 히트맵 타일을 클릭하면 양쪽 해부도 모두에서 해당 병기 구역만 강조됩니다.'
    : (allRegions.find(r => r.stage === activeStage || (activeStage === 'T4' && r.stage === 'T4a') || (activeStage === 'T3' && r.stage === 'T3a'))?.desc || '');

  const stageBtns = ['ALL', ...cfg.stages].map(s =>
    `<button class="chip ${activeStage === s ? 'active' : ''}" onclick="setDiagramStage('${s}')">${s === 'ALL' ? '전체 보기' : s}</button>`
  ).join('');

  return `
    <div class="atlas-container">
      <div class="atlas-controls">${stageBtns}</div>
      <div class="atlas-dual-grid">
        ${viewSpecs.map(spec => renderSingleAtlasSVG(spec, activeStage)).join('')}
      </div>
      <div class="atlas-desc"><strong>${activeStage === 'ALL' ? '안내' : activeStage + ' 침범 구조물'}:</strong> ${matchedDesc}</div>
    </div>`;
}
