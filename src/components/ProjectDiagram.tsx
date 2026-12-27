import type { DiagramName } from '../data/portfolio';

interface ProjectDiagramProps {
  name: DiagramName;
  label: string;
  className?: string;
}

/**
 * Hand-drawn technical plates for each project. The drawings are schematic
 * illustrations of the methods described in the CV, not measured outputs.
 */
export function ProjectDiagram({ name, label, className = '' }: ProjectDiagramProps) {
  const shared = {
    viewBox: '0 0 600 300',
    role: 'img' as const,
    'aria-label': label,
    className: `diagram ${className}`.trim(),
  };

  if (name === 'pmu') {
    return (
      <svg {...shared}>
        <g className="d-grid">
          <path d="M30 50H570M30 100H570M30 150H570M30 200H570M30 250H570M120 30V270M240 30V270M360 30V270M480 30V270" />
        </g>
        <text x="34" y="38" className="d-label">400 V · 3-phase secondary feeder</text>
        <path className="d-accent" d="M42 148C72 102 102 102 132 148S192 194 222 148S282 102 312 148S372 194 402 148" />
        <path className="d-line d-soft" d="M42 166C72 124 102 124 132 166S192 208 222 166S282 124 312 166S372 208 402 166" />
        <path className="d-amber d-soft" d="M42 184C72 146 102 146 132 184S192 222 222 184S282 146 312 184S372 222 402 184" />
        <text x="42" y="226" className="d-small">voltage + current under varying load</text>
        <path className="d-line d-dash" d="M418 154H458" />
        <path className="d-accent" d="m450 147 9 7-9 7" />
        <circle cx="506" cy="118" r="56" className="d-node" />
        <path className="d-line d-dash" d="M506 62v112M450 118h112" />
        <path className="d-accent" d="M506 118 533 92" />
        <path className="d-amber" d="M506 118 475 143" />
        <path className="d-line" d="M506 118 506 166" />
        <circle cx="506" cy="118" r="4" className="d-accent-fill" />
        <text x="523" y="84" className="d-small">A</text>
        <text x="458" y="150" className="d-small">B</text>
        <text x="515" y="185" className="d-small">C</text>
        <text x="473" y="206" className="d-label">phasors</text>
        <rect x="318" y="236" width="238" height="40" rx="6" className="d-node" />
        <text x="437" y="261" textAnchor="middle" className="d-text">DFT → phasor estimate</text>
        <text x="42" y="288" className="d-small">MATLAB / Simulink model · real-time signal processing</text>
      </svg>
    );
  }

  if (name === 'wildfire') {
    return (
      <svg {...shared}>
        <g className="d-grid">
          <path d="M30 100H570M30 200H570M200 30V270M400 30V270" />
        </g>
        <text x="34" y="36" className="d-label">SENSE</text>
        <text x="210" y="36" className="d-label">LINK</text>
        <text x="410" y="36" className="d-label">DECIDE</text>
        <rect x="42" y="58" width="130" height="64" rx="8" className="d-node" />
        <path className="d-accent" d="M64 104V84a6 6 0 0 1 12 0v20" />
        <circle cx="70" cy="104" r="12" className="d-accent" />
        <text x="92" y="86" className="d-text">rotating</text>
        <text x="92" y="106" className="d-text">camera</text>
        <path className="d-amber" d="M118 74c10 10 10 24 0 32" />
        <path className="d-amber" d="M126 68c16 14 16 34 0 44" />
        <path className="d-line d-dash" d="M172 90H206" />
        <path className="d-accent" d="m199 85 7 5-7 5" />
        <rect x="214" y="58" width="148" height="64" rx="8" className="d-node" />
        <text x="288" y="86" textAnchor="middle" className="d-text">Raspberry Pi 4</text>
        <text x="288" y="106" textAnchor="middle" className="d-small">fine-tuned YOLOv8n</text>
        <path className="d-line d-dash" d="M362 90H406" />
        <path className="d-accent" d="m399 85 7 5-7 5" />
        <rect x="414" y="58" width="144" height="64" rx="8" className="d-node" />
        <text x="486" y="86" textAnchor="middle" className="d-text">LoRa 433 MHz</text>
        <text x="486" y="106" textAnchor="middle" className="d-small">SX127x / Ra-01</text>
        <path className="d-line" d="M486 122V154H84V184" />
        <path className="d-amber" d="m79 177 5 8 5-8" />
        <text x="276" y="147" textAnchor="middle" className="d-small">tested to 1,000 m</text>
        <rect x="44" y="188" width="120" height="58" rx="8" className="d-node" />
        <text x="104" y="222" textAnchor="middle" className="d-text">ESP32</text>
        <path className="d-line d-dash" d="M164 217H206" />
        <path className="d-accent" d="m199 212 7 5-7 5" />
        <rect x="214" y="188" width="136" height="58" rx="8" className="d-node" />
        <text x="282" y="222" textAnchor="middle" className="d-text">Supabase</text>
        <path className="d-line d-dash" d="M350 217H392" />
        <path className="d-accent" d="m385 212 7 5-7 5" />
        <rect x="400" y="188" width="160" height="58" rx="8" className="d-node" />
        <text x="480" y="214" textAnchor="middle" className="d-text">web dashboard</text>
        <text x="480" y="233" textAnchor="middle" className="d-small">alert in 5–6 s</text>
        <text x="34" y="282" className="d-small">0.699 mAP@50 · about 3.14 km² coverage</text>
        <circle cx="556" cy="282" r="4" className="d-amber-fill" />
      </svg>
    );
  }

  if (name === 'timer') {
    return (
      <svg {...shared}>
        <g className="d-grid">
          <path d="M30 80H570M30 160H570M30 240H570M300 30V270" />
        </g>
        <text x="34" y="36" className="d-label">discrete NE555 rebuild</text>
        <rect x="112" y="64" width="158" height="182" rx="10" className="d-node" />
        <text x="191" y="90" textAnchor="middle" className="d-text">NE555</text>
        <rect x="132" y="106" width="118" height="34" rx="4" className="d-line" />
        <text x="191" y="128" textAnchor="middle" className="d-small">voltage divider</text>
        <rect x="132" y="150" width="118" height="34" rx="4" className="d-line" />
        <text x="191" y="172" textAnchor="middle" className="d-small">comparators</text>
        <rect x="132" y="194" width="118" height="34" rx="4" className="d-line" />
        <text x="191" y="216" textAnchor="middle" className="d-small">RS flip-flop</text>
        <path className="d-line" d="M48 118H112M48 176H112" />
        <path className="d-accent" d="M270 144H330" />
        <path className="d-accent" d="m323 138 8 6-8 6" />
        <rect x="338" y="88" width="224" height="124" rx="8" className="d-node" />
        <text x="352" y="114" className="d-small">PWM output</text>
        <path className="d-line" d="M352 206H548M352 206V126" />
        <path className="d-accent" d="M354 190H386V142H418V190H450V142H482V190H514V142H548" />
        <text x="352" y="236" className="d-small">astable multivibrator → H-bridge</text>
        <text x="48" y="134" className="d-small">TRIG</text>
        <text x="48" y="192" className="d-small">THRES</text>
        <text x="352" y="72" className="d-label">Proteus · PCB · oscilloscope</text>
        <text x="48" y="276" className="d-small">error vs. reference IC: MAE 2.12% · RMSE 3.40%</text>
      </svg>
    );
  }

  if (name === 'vibration') {
    return (
      <svg {...shared}>
        <g className="d-grid">
          <path d="M30 75H570M30 150H570M30 225H570M150 30V270M300 30V270M450 30V270" />
        </g>
        <text x="34" y="36" className="d-label">natural frequency shift</text>
        <path className="d-line" d="M58 226H548M58 226V96" />
        <path className="d-line d-soft" d="M58 182C92 182 104 152 128 152S164 198 188 198S226 180 300 180S386 222 470 222H548" />
        <path className="d-accent" d="M58 226V198M78 226V176M98 226V120M118 226V152M138 226V204M158 226V212M178 226V218M198 226V222M218 226V224" />
        <path className="d-amber" d="M258 226V204M282 226V166M306 226V110M330 226V158M354 226V200M378 226V214M402 226V220M426 226V223" />
        <path className="d-line d-dash" d="M98 96V226M306 96V226" />
        <path className="d-accent" d="m294 107 12-11 12 11" />
        <text x="98" y="88" textAnchor="middle" className="d-small">f₀</text>
        <text x="306" y="88" textAnchor="middle" className="d-small">f₁</text>
        <text x="202" y="94" textAnchor="middle" className="d-label">Δf</text>
        <text x="58" y="256" className="d-small">FFT + cross-correlation</text>
        <text x="548" y="256" textAnchor="end" className="d-small">non-destructive inspection</text>
      </svg>
    );
  }

  if (name === 'control') {
    return (
      <svg {...shared}>
        <g className="d-grid">
          <path d="M30 80H570M30 160H570M30 240H570M160 30V270M330 30V270M500 30V270" />
        </g>
        <text x="34" y="36" className="d-label">single-input single-output loop</text>
        <text x="34" y="122" className="d-small">target AFR</text>
        <path className="d-line" d="M34 156H160" />
        <circle cx="176" cy="156" r="16" className="d-node" />
        <text x="176" y="162" textAnchor="middle" className="d-text">−</text>
        <path className="d-accent" d="M192 156H256" />
        <path className="d-accent" d="m249 150 8 6-8 6" />
        <rect x="262" y="120" width="126" height="72" rx="8" className="d-node" />
        <text x="325" y="150" textAnchor="middle" className="d-text">P controller</text>
        <text x="325" y="170" textAnchor="middle" className="d-small">proportional</text>
        <path className="d-accent" d="M388 156H430" />
        <path className="d-accent" d="m423 150 8 6-8 6" />
        <rect x="436" y="120" width="128" height="72" rx="8" className="d-node" />
        <text x="500" y="150" textAnchor="middle" className="d-text">engine</text>
        <text x="500" y="170" textAnchor="middle" className="d-small">air-fuel mix</text>
        <path className="d-line" d="M500 192V242H176V174" />
        <path className="d-accent" d="m170 180 6-8 6 8" />
        <text x="338" y="262" textAnchor="middle" className="d-small">feedback: measured AFR</text>
        <text x="34" y="88" className="d-label">MATLAB model</text>
        <text x="566" y="88" textAnchor="end" className="d-small">control systems engineering</text>
      </svg>
    );
  }

  if (name === 'optical') {
    const lanes = [
      { y: 72, label: 'λ₁', cls: 'd-accent' },
      { y: 104, label: 'λ₂', cls: 'd-amber' },
      { y: 136, label: 'λ₃', cls: 'd-line' },
      { y: 168, label: 'λ₄', cls: 'd-accent d-soft' },
    ];
    return (
      <svg {...shared}>
        <g className="d-grid">
          <path d="M30 90H570M30 180H570M250 30V270M440 30V270" />
        </g>
        <text x="34" y="36" className="d-label">bit-parallel WDM</text>
        <text x="342" y="278" textAnchor="middle" className="d-small">standard optical fiber</text>
        {lanes.map((lane) => (
          <g key={lane.label}>
            <text x="38" y={lane.y - 10} className="d-small">{lane.label}</text>
            <path className={lane.cls} d={`M40 ${lane.y}H212`} />
            <path className={lane.cls} d={`m205 ${lane.y - 5} 8 5-8 5`} />
          </g>
        ))}
        <rect x="224" y="54" width="66" height="140" rx="8" className="d-node" />
        <text x="257" y="118" textAnchor="middle" className="d-text">MUX</text>
        <text x="257" y="140" textAnchor="middle" className="d-small">PAM-4</text>
        <path className="d-accent" d="M290 124H420" />
        <path className="d-accent" d="m413 118 8 6-8 6" />
        <path className="d-amber" d="M290 124C340 90 385 158 430 124" />
        <path className="d-amber d-soft" d="M290 124C340 102 385 146 430 124" />
        <rect x="446" y="76" width="122" height="96" rx="8" className="d-node" />
        <text x="507" y="118" textAnchor="middle" className="d-text">+600%</text>
        <text x="507" y="140" textAnchor="middle" className="d-small">capacity target</text>
        <text x="34" y="236" className="d-label">infrared bands + multi-level coding</text>
        <text x="34" y="260" className="d-small">coursework research paper</text>
      </svg>
    );
  }

  if (name === 'opgw') {
    return (
      <svg {...shared}>
        <g className="d-grid">
          <path d="M30 80H570M30 160H570M30 240H570M200 30V270M400 30V270" />
        </g>
        <text x="34" y="36" className="d-label">OPGW on high-voltage transmission lines</text>
        <path className="d-line" d="M72 242 92 96 112 242M84 190H100M80 164H104M76 136H108M90 116H94" />
        <path className="d-line" d="M488 242 508 96 528 242M500 190H516M496 164H520M492 136H524M506 116H510" />
        <path className="d-line" d="M92 118C210 182 390 182 508 118" />
        <path className="d-line d-soft" d="M86 152C210 212 390 212 514 152" />
        <path className="d-amber" d="M104 126C214 186 386 186 496 126" />
        <path className="d-line" d="M72 242H200M400 242H528" />
        <text x="300" y="94" textAnchor="middle" className="d-label">OPGW</text>
        <circle cx="300" cy="174" r="5" className="d-amber-fill" />
        <rect x="218" y="206" width="164" height="34" rx="6" className="d-node" />
        <text x="300" y="228" textAnchor="middle" className="d-small">ground wire + fiber</text>
        <text x="34" y="274" className="d-small">mechanical · electrical · lightning protection · link budget</text>
      </svg>
    );
  }

  if (name === 'fpga') {
    return (
      <svg {...shared}>
        <g className="d-grid">
          <path d="M30 80H570M30 160H570M30 240H570M220 30V270M430 30V270" />
        </g>
        <text x="34" y="36" className="d-label">FPGA controller in VHDL</text>
        <rect x="54" y="100" width="128" height="110" rx="10" className="d-node" />
        <text x="118" y="146" textAnchor="middle" className="d-text">FPGA</text>
        <text x="118" y="168" textAnchor="middle" className="d-small">debounce</text>
        <text x="118" y="186" textAnchor="middle" className="d-small">exp. PWM</text>
        <path className="d-line" d="M182 142H236" />
        <path className="d-accent" d="m229 136 8 6-8 6" />
        {[0, 1, 2, 3, 4].map((index) => (
          <g key={index}>
            <rect
              x={252 + index * 58}
              y={204 - (index + 1) * 24}
              width="38"
              height={(index + 1) * 24}
              rx="3"
              className={index >= 3 ? 'd-amber-fill' : 'd-accent-fill d-opacity'}
              opacity={index >= 3 ? 1 : 0.35 + index * 0.2}
            />
            <text x={271 + index * 58} y="226" textAnchor="middle" className="d-small">L{index + 1}</text>
          </g>
        ))}
        <path className="d-line" d="M54 256H184M54 256V112" />
        <path className="d-accent" d="M56 244H76V228H96V244H116V220H136V244H156V220H176" />
        <text x="334" y="64" textAnchor="middle" className="d-label">multi-state brightness</text>
        <text x="548" y="278" textAnchor="end" className="d-small">Vivado · VHDL</text>
      </svg>
    );
  }

  return (
    <svg {...shared}>
      <g className="d-grid">
        <path d="M30 80H570M30 160H570M30 240H570M200 30V270M400 30V270" />
      </g>
      <text x="34" y="36" className="d-label">no microcontroller</text>
      <g className="d-node">
        {[0, 1, 2].map((row) =>
          [0, 1, 2].map((col) => (
            <rect
              key={`${row}-${col}`}
              x={54 + col * 40}
              y={88 + row * 40}
              width="30"
              height="30"
              rx="5"
            />
          )),
        )}
      </g>
      <text x="54" y="242" className="d-small">button array</text>
      <path className="d-accent" d="M180 144H220" />
      <path className="d-accent" d="m213 138 8 6-8 6" />
      <rect x="228" y="104" width="102" height="80" rx="8" className="d-node" />
      <text x="279" y="138" textAnchor="middle" className="d-text">555</text>
      <text x="279" y="160" textAnchor="middle" className="d-small">timer</text>
      <path className="d-line" d="M330 144H366" />
      <path className="d-accent" d="m359 138 8 6-8 6" />
      <rect x="374" y="104" width="102" height="80" rx="8" className="d-node" />
      <text x="425" y="138" textAnchor="middle" className="d-text">4017</text>
      <text x="425" y="160" textAnchor="middle" className="d-small">decade counter</text>
      <path className="d-line" d="M476 144H510" />
      <path className="d-accent" d="m503 138 8 6-8 6" />
      <rect x="518" y="116" width="46" height="56" rx="6" className="d-node" />
      <path className="d-accent" d="M541 160V142a9 9 0 0 1 18 0v18" />
      <rect x="531" y="148" width="26" height="20" rx="3" className="d-amber-fill" />
      <text x="34" y="276" className="d-small">password verification → lock release</text>
      <text x="566" y="276" textAnchor="end" className="d-small">digital logic system</text>
    </svg>
  );
}
