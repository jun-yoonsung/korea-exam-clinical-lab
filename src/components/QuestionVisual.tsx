import type { QuestionVisual as QuestionVisualSpec } from '../types'

function EcgStrip({ variant }: { variant: string }) {
  const paths: Record<string, string> = {
    'normal-sinus':
      'M0,40 L20,40 L26,20 L32,55 L38,10 L44,40 L60,40 L66,36 L72,44 L78,40 L120,40 L140,40 L146,20 L152,55 L158,10 L164,40 L180,40 L186,36 L192,44 L198,40 L240,40',
    afib:
      'M0,41 Q8,34 16,41 T32,39 T48,43 T64,38 L70,40 L76,8 L82,55 L88,40 Q96,35 104,41 T120,37 T136,44 T152,39 L158,40 L164,8 L170,55 L176,40 Q184,36 192,42 T208,38 T224,43 T240,40',
    'st-elevation':
      'M0,40 L20,40 L26,20 L32,55 L38,10 L44,30 L60,30 L66,27 L72,33 L78,30 L120,30 L140,40 L146,20 L152,55 L158,10 L164,30 L180,30 L186,27 L192,33 L198,30 L240,30',
    'long-qt':
      'M0,40 L20,40 L26,20 L32,55 L38,10 L44,40 L54,40 L62,30 L74,46 L86,40 L120,40 L140,40 L146,20 L152,55 L158,10 L164,40 L174,40 L182,30 L194,46 L206,40 L240,40',
    pvc: 'M0,40 L20,40 L26,20 L32,55 L38,10 L44,40 L60,40 L66,36 L72,44 L78,40 L92,40 L100,60 L112,2 L124,40 L140,40 L146,20 L152,55 L158,10 L164,40 L180,40 L186,36 L192,44 L198,40 L240,40',
  }
  return (
    <svg viewBox="0 0 240 64" className="visual-svg" role="img" aria-label="심전도 스트립">
      <rect width="240" height="64" fill="#0f1b12" />
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={i} x1={i * 20} y1={0} x2={i * 20} y2={64} stroke="#1d3a26" strokeWidth={1} />
      ))}
      <path d={paths[variant] ?? paths['normal-sinus']} fill="none" stroke="#4fd37a" strokeWidth={2} />
    </svg>
  )
}

function GramStainField({ variant }: { variant: string }) {
  const purpleCocci = (
    <>
      {[
        [40, 30], [48, 34], [44, 42], [90, 60], [98, 58], [94, 66], [150, 40], [158, 44], [154, 48],
        [200, 70], [208, 68], [204, 76],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={5} fill="#5b3f8f" />
      ))}
    </>
  )
  const pinkRods = (
    <>
      {[
        [40, 30], [90, 55], [150, 35], [200, 65], [60, 80], [170, 90],
      ].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width={22} height={7} rx={3} fill="#d87a99" transform={`rotate(${(i * 23) % 60} ${x + 11} ${y + 3.5})`} />
      ))}
    </>
  )
  return (
    <svg viewBox="0 0 240 110" className="visual-svg" role="img" aria-label="그람염색 현미경 시야">
      <rect width="240" height="110" fill="#f3ead4" />
      <circle cx="120" cy="55" r="52" fill="none" stroke="#c9bb95" strokeWidth={1.5} />
      {variant === 'rods-chains-pink' ? pinkRods : variant === 'mixed-flora' ? <>{purpleCocci}{pinkRods}</> : purpleCocci}
    </svg>
  )
}

function ColonyPlate({ variant }: { variant: string }) {
  const colonies: Record<string, { dots: [number, number][]; color: string; halo?: string }> = {
    'beta-hemolysis': { dots: [[70, 60], [95, 75], [120, 55], [145, 80], [160, 60]], color: '#caa6a6', halo: 'rgba(255,255,255,0.75)' },
    'lactose-pink': { dots: [[70, 60], [95, 75], [120, 55], [145, 80], [160, 60]], color: '#d9607f' },
    'h2s-black-center': { dots: [[75, 60], [100, 78], [125, 55], [150, 78]], color: '#e9d9b8' },
  }
  const cfg = colonies[variant] ?? colonies['beta-hemolysis']
  return (
    <svg viewBox="0 0 240 150" className="visual-svg" role="img" aria-label="배지 위 균 집락">
      <circle cx="120" cy="80" r="70" fill="#8a6a4a" opacity={0.25} />
      <circle cx="120" cy="80" r="64" fill="#c9825e" opacity={0.5} />
      {cfg.dots.map(([x, y], i) => (
        <g key={i}>
          {cfg.halo && <circle cx={x} cy={y} r={14} fill={cfg.halo} />}
          <circle cx={x} cy={y} r={7} fill={cfg.color} />
          {variant === 'h2s-black-center' && <circle cx={x} cy={y} r={2.5} fill="#2b2420" />}
        </g>
      ))}
    </svg>
  )
}

function BloodSmearCell({ variant }: { variant: string }) {
  return (
    <svg viewBox="0 0 160 160" className="visual-svg" role="img" aria-label="혈액도말 세포">
      <rect width="160" height="160" fill="#f6e4ea" />
      {variant === 'auer-rod' && (
        <>
          <circle cx="80" cy="80" r="46" fill="#caa6cf" stroke="#8b5f94" strokeWidth={2} />
          <circle cx="78" cy="72" r="24" fill="#5b3f8f" />
          <line x1="95" y1="95" x2="118" y2="118" stroke="#2b1f3d" strokeWidth={3} strokeLinecap="round" />
        </>
      )}
      {variant === 'target-cell' && (
        <>
          <circle cx="80" cy="80" r="46" fill="#e9b3bd" stroke="#c6788a" strokeWidth={2} />
          <circle cx="80" cy="80" r="28" fill="#f6e4ea" stroke="#c6788a" strokeWidth={2} />
          <circle cx="80" cy="80" r="11" fill="#c6485f" />
        </>
      )}
      {variant === 'sickle-cell' && (
        <path d="M60,100 C40,80 45,50 70,45 C100,38 120,55 118,80 C116,105 90,120 70,112 C65,110 62,106 60,100 Z" fill="#b9475b" stroke="#7a2636" strokeWidth={2} />
      )}
      {variant === 'spherocyte' && (
        <circle cx="80" cy="80" r="34" fill="#c6485f" stroke="#7a2636" strokeWidth={2} />
      )}
    </svg>
  )
}

function UrineDipstick({ variant }: { variant: string }) {
  const rows: Record<string, { label: string; color: string }[]> = {
    'glucose-high-protein-neg': [
      { label: '포도당', color: '#5a8f4f' },
      { label: '단백질', color: '#f4e9c1' },
      { label: '잠혈', color: '#f4e9c1' },
    ],
    'blood-positive': [
      { label: '포도당', color: '#f4e9c1' },
      { label: '단백질', color: '#f4e9c1' },
      { label: '잠혈', color: '#8a3b3b' },
    ],
    'all-negative': [
      { label: '포도당', color: '#f4e9c1' },
      { label: '단백질', color: '#f4e9c1' },
      { label: '잠혈', color: '#f4e9c1' },
    ],
  }
  const cfg = rows[variant] ?? rows['all-negative']
  return (
    <svg viewBox="0 0 240 90" className="visual-svg" role="img" aria-label="요검사 시험지 색상표">
      <rect width="240" height="90" fill="#faf7ef" />
      {cfg.map((row, i) => (
        <g key={i}>
          <rect x={20 + i * 76} y={20} width={56} height={30} rx={4} fill={row.color} stroke="#998" />
          <text x={48 + i * 76} y={66} fontSize="11" textAnchor="middle" fill="#333">
            {row.label}
          </text>
        </g>
      ))}
    </svg>
  )
}

function PipetteDiagram() {
  return (
    <svg viewBox="0 0 280 160" className="visual-svg" role="img" aria-label="피펫 구조도">
      <rect x="90" y="10" width="20" height="50" rx="4" fill="#9aa0ad" />
      <text x="130" y="30" fontSize="12" fill="#333">① 플런저 버튼</text>
      <rect x="85" y="60" width="30" height="40" rx="3" fill="#cfd3db" />
      <text x="130" y="80" fontSize="12" fill="#333">② 볼륨 조절부</text>
      <polygon points="92,100 108,100 102,140 98,140" fill="#e6e8ee" stroke="#9aa0ad" />
      <text x="130" y="115" fontSize="12" fill="#333">③ 샤프트</text>
      <rect x="94" y="140" width="12" height="14" fill="#f5d36b" />
      <text x="130" y="150" fontSize="12" fill="#333">④ 팁(tip)</text>
    </svg>
  )
}

function HistoStainSwatch() {
  return (
    <svg viewBox="0 0 220 90" className="visual-svg" role="img" aria-label="H&E 염색 색상 견본">
      <rect x="10" y="15" width="90" height="60" rx="6" fill="#4b3f72" />
      <text x="55" y="88" fontSize="11" textAnchor="middle" fill="#333">핵 (A)</text>
      <rect x="120" y="15" width="90" height="60" rx="6" fill="#e39bb0" />
      <text x="165" y="88" fontSize="11" textAnchor="middle" fill="#333">세포질 (B)</text>
    </svg>
  )
}

function MicroscopeParts() {
  return (
    <svg viewBox="0 0 280 200" className="visual-svg" role="img" aria-label="현미경 구조도">
      <rect x="92" y="10" width="16" height="30" fill="#8a8f99" />
      <text x="130" y="28" fontSize="12" fill="#333">① 접안렌즈</text>
      <rect x="70" y="40" width="60" height="18" rx="4" fill="#aeb4bf" />
      <text x="140" y="52" fontSize="12" fill="#333">② 경통</text>
      <circle cx="100" cy="75" r="10" fill="#6b7280" />
      <text x="130" y="79" fontSize="12" fill="#333">③ 대물렌즈</text>
      <rect x="50" y="95" width="100" height="10" fill="#9aa0ad" />
      <text x="160" y="103" fontSize="12" fill="#333">④ 재물대</text>
      <rect x="85" y="110" width="10" height="60" fill="#8a8f99" />
      <rect x="40" y="170" width="120" height="14" rx="4" fill="#6b7280" />
      <text x="130" y="165" fontSize="12" fill="#333">⑤ 받침대</text>
    </svg>
  )
}

export function QuestionVisual({ visual }: { visual: QuestionVisualSpec }) {
  return (
    <figure className="question-visual">
      {visual.kind === 'ecg-strip' && <EcgStrip variant={visual.variant} />}
      {visual.kind === 'gram-stain-field' && <GramStainField variant={visual.variant} />}
      {visual.kind === 'colony-plate' && <ColonyPlate variant={visual.variant} />}
      {visual.kind === 'blood-smear-cell' && <BloodSmearCell variant={visual.variant} />}
      {visual.kind === 'urine-dipstick' && <UrineDipstick variant={visual.variant} />}
      {visual.kind === 'pipette-diagram' && <PipetteDiagram />}
      {visual.kind === 'histo-stain-swatch' && <HistoStainSwatch />}
      {visual.kind === 'microscope-parts' && <MicroscopeParts />}
      {visual.caption && <figcaption className="visual-caption">{visual.caption}</figcaption>}
    </figure>
  )
}
