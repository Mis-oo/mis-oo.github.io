import type { DiagramName } from '../data/portfolio';

interface ProjectDiagramProps {
  name: DiagramName;
  label: string;
  className?: string;
}

/**
 * Hand-drawn technical plates for each project. The drawings are schematic
 * illustrations of the methods described in the CV and project reports, not
 * measured outputs.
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
        <path className="d-accent" d="M42 148C72 102 102 102 132 148S192 194 222 148S282 102 312 148" />
        <path className="d-line d-soft" d="M42 166C72 124 102 124 132 166S192 208 222 166S282 124 312 166" />
        <path className="d-amber" d="M42 184C72 146 102 146 132 184S192 222 222 184S282 146 312 184" />
        <text x="42" y="240" className="d-small">voltage + current under varying load</text>
        <path className="d-line d-dash" d="M322 148H432" />
        <path className="d-accent" d="m432 142 8 6-8 6" />
        <circle cx="500" cy="118" r="56" className="d-node" />
        <path className="d-line d-dash d-soft" d="M500 62v112M444 118h112" />
        <path className="d-accent" d="M500 118V82" />
        <path className="d-amber" d="M500 118 535 138" />
        <path className="d-line" d="M500 118 465 138" />
        <text x="500" y="74" textAnchor="middle" className="d-small">A</text>
        <text x="538" y="154" className="d-small">B</text>
        <text x="462" y="154" className="d-small">C</text>
        <circle cx="500" cy="118" r="4" className="d-accent-fill" />
        <text x="500" y="200" textAnchor="middle" className="d-label">phasors</text>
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
        <text x="42" y="36" className="d-label">SUBSTATION</text>
        <text x="560" y="178" textAnchor="end" className="d-label">MAIN STATION</text>

        <rect x="42" y="58" width="130" height="64" rx="8" className="d-node" />
        <rect x="62" y="71" width="16" height="7" rx="2" className="d-line" />
        <rect x="54" y="78" width="40" height="26" rx="4" className="d-line" />
        <circle cx="74" cy="91" r="8" className="d-accent" />
        <circle cx="86" cy="84" r="2" className="d-amber-fill" />
        <text x="102" y="86" className="d-text">rotating</text>
        <text x="102" y="106" className="d-text">camera</text>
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

        <path className="d-line" d="M486 122V154H104V184" />
        <path className="d-amber" d="m99 177 5 8 5-8" />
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
        <path
          className="d-bar d-bar--accent"
          d="M62 226V196M78 226V176M98 226V120M118 226V152M138 226V204M158 226V212M178 226V218M198 226V222M218 226V224"
        />
        <path
          className="d-bar d-bar--amber"
          d="M258 226V204M282 226V166M306 226V110M330 226V158M354 226V200M378 226V214M402 226V220M426 226V223M450 226V224M474 226V225"
        />
        <path className="d-line d-dash" d="M98 110V226M306 110V226" />
        <text x="98" y="86" textAnchor="middle" className="d-small">f₀</text>
        <text x="306" y="86" textAnchor="middle" className="d-small">f₁</text>
        <text x="202" y="86" textAnchor="middle" className="d-label">Δf</text>
        <path className="d-accent" d="M104 102H300" />
        <path className="d-accent" d="m111 97-8 5 8 5" />
        <path className="d-accent" d="m293 97 8 5-8 5" />
        <text x="58" y="256" className="d-small">FFT + cross-correlation</text>
        <path className="d-bar d-bar--accent" d="M400 252H414" />
        <text x="420" y="256" className="d-small">healthy</text>
        <path className="d-bar d-bar--amber" d="M486 252H500" />
        <text x="506" y="256" className="d-small">damaged</text>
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
        <text x="34" y="88" className="d-label">MATLAB model</text>
        <text x="566" y="88" textAnchor="end" className="d-small">control systems engineering</text>

        <text x="34" y="142" className="d-small">λ ref = 1.0</text>
        <path className="d-line" d="M34 156H134" />
        <text x="126" y="150" textAnchor="end" className="d-text">+</text>
        <circle cx="150" cy="156" r="16" className="d-node" />

        <path className="d-accent" d="M166 156H180" />
        <path className="d-accent" d="m179 150 8 6-8 6" />
        <rect x="188" y="120" width="112" height="72" rx="8" className="d-node" />
        <text x="244" y="151" textAnchor="middle" className="d-text">P controller</text>
        <text x="244" y="171" textAnchor="middle" className="d-small">ECU · Kp</text>

        <path className="d-accent" d="M300 156H310" />
        <path className="d-accent" d="m309 150 8 6-8 6" />
        <rect x="318" y="120" width="108" height="72" rx="8" className="d-node" />
        <text x="372" y="151" textAnchor="middle" className="d-text">injectors</text>
        <text x="372" y="171" textAnchor="middle" className="d-small">fuel PWM</text>

        <path className="d-accent" d="M426 156H436" />
        <path className="d-accent" d="m435 150 8 6-8 6" />
        <rect x="444" y="120" width="108" height="72" rx="8" className="d-node" />
        <text x="498" y="151" textAnchor="middle" className="d-text">engine</text>
        <text x="498" y="171" textAnchor="middle" className="d-small">air–fuel mix</text>

        <path className="d-line" d="M498 192V238H150V172" />
        <path className="d-accent" d="m144 180 6-8 6 8" />
        <text x="157" y="186" className="d-text">−</text>
        <text x="324" y="262" textAnchor="middle" className="d-small">feedback: wideband λ sensor</text>
      </svg>
    );
  }

  if (name === 'optical') {
    const lanes = [
      { y: 78, label: '1270 nm', cls: 'd-accent' },
      { y: 122, label: '1330 nm', cls: 'd-amber' },
      { y: 166, label: '1490 nm', cls: 'd-line' },
    ];
    return (
      <svg {...shared}>
        <g className="d-grid">
          <path d="M30 90H570M30 180H570M250 30V270M440 30V270" />
        </g>
        <text x="34" y="36" className="d-label">bit-parallel WDM</text>
        {lanes.map((lane) => (
          <g key={lane.label}>
            <text x="34" y={lane.y - 10} className="d-small">{lane.label}</text>
            <path className={lane.cls} d={`M92 ${lane.y}H212`} />
            <path className={lane.cls} d={`m205 ${lane.y - 5} 8 5-8 5`} />
          </g>
        ))}
        <rect x="224" y="54" width="66" height="136" rx="8" className="d-node" />
        <text x="257" y="118" textAnchor="middle" className="d-text">MUX</text>
        <text x="257" y="140" textAnchor="middle" className="d-small">PAM-4</text>
        <path className="d-accent" d="M290 124H420" />
        <path className="d-accent" d="m413 118 8 6-8 6" />
        <path className="d-amber" d="M290 124C340 90 385 158 430 124" />
        <path className="d-amber d-soft" d="M290 124C340 102 385 146 430 124" />
        <text x="356" y="158" textAnchor="middle" className="d-small">standard optical fiber</text>
        <rect x="446" y="76" width="122" height="96" rx="8" className="d-node" />
        <text x="507" y="120" textAnchor="middle" className="d-text">+600%</text>
        <text x="507" y="142" textAnchor="middle" className="d-small">capacity target</text>
        <text x="34" y="232" className="d-label">infrared bands + multi-level coding</text>
        <text x="34" y="256" className="d-small">coursework research paper</text>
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
        <path className="d-line d-soft" d="M86 160C210 214 390 214 514 160" />
        <path className="d-amber" d="M92 120C210 184 390 184 508 120" />
        <path className="d-line" d="M72 242H200M400 242H528" />
        <text x="300" y="92" textAnchor="middle" className="d-label">OPGW</text>
        <circle cx="300" cy="168" r="5" className="d-amber-fill" />
        <rect x="218" y="212" width="164" height="34" rx="6" className="d-node" />
        <text x="300" y="234" textAnchor="middle" className="d-small">ground wire + fiber</text>
        <text x="34" y="276" className="d-small">mechanical · electrical · lightning protection · link budget</text>
      </svg>
    );
  }

  if (name === 'fpga') {
    const levels = [
      { label: 'OFF', height: 4, fill: 'd-node', opacity: 1 },
      { label: '25%', height: 26, fill: 'd-accent-fill', opacity: 0.28 },
      { label: '50%', height: 52, fill: 'd-accent-fill', opacity: 0.5 },
      { label: '75%', height: 78, fill: 'd-accent-fill', opacity: 0.78 },
      { label: '100%', height: 104, fill: 'd-amber-fill', opacity: 1 },
    ];
    return (
      <svg {...shared}>
        <g className="d-grid">
          <path d="M30 80H570M30 160H570M30 240H570M210 30V270M540 30V270" />
        </g>
        <text x="34" y="36" className="d-label">FPGA controller in VHDL</text>
        <rect x="54" y="84" width="136" height="104" rx="10" className="d-node" />
        <text x="122" y="120" textAnchor="middle" className="d-text">FPGA</text>
        <text x="122" y="142" textAnchor="middle" className="d-small">debounce</text>
        <text x="122" y="160" textAnchor="middle" className="d-small">FSM · exp. PWM</text>
        <path className="d-line" d="M52 264H190M52 264V228" />
        <text x="56" y="218" className="d-small">1 kHz PWM</text>
        <path className="d-accent" d="M56 254H76V232H96V254H116V232H136V254H156V232H176" />
        <path className="d-accent" d="M190 136H229" />
        <path className="d-accent" d="m229 130 8 6-8 6" />
        <path className="d-line" d="M244 102V206M244 102h6M244 206h6" />
        <text x="386" y="64" textAnchor="middle" className="d-label">five brightness states</text>
        {levels.map((level, index) => {
          const x = 252 + index * 58;
          return (
            <g key={level.label}>
              <rect
                x={x}
                y={206 - level.height}
                width="36"
                height={level.height}
                rx="3"
                className={level.fill}
                opacity={level.opacity}
              />
              <text x={x + 18} y="226" textAnchor="middle" className="d-small">{level.label}</text>
            </g>
          );
        })}
        <text x="566" y="278" textAnchor="end" className="d-small">Vivado · VHDL</text>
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
      <path className="d-accent" d="M188 148H213" />
      <path className="d-accent" d="m213 142 8 6-8 6" />
      <rect x="228" y="104" width="102" height="88" rx="8" className="d-node" />
      <text x="279" y="142" textAnchor="middle" className="d-text">555</text>
      <text x="279" y="164" textAnchor="middle" className="d-small">monostable</text>
      <path className="d-line" d="M330 148H359" />
      <path className="d-accent" d="m359 142 8 6-8 6" />
      <rect x="374" y="104" width="102" height="88" rx="8" className="d-node" />
      <text x="425" y="136" textAnchor="middle" className="d-text">4017</text>
      <text x="425" y="156" textAnchor="middle" className="d-small">decade</text>
      <text x="425" y="172" textAnchor="middle" className="d-small">counter</text>
      <path className="d-line" d="M476 148H503" />
      <path className="d-accent" d="m503 142 8 6-8 6" />
      <rect x="516" y="104" width="48" height="88" rx="6" className="d-node" />
      <path className="d-accent" d="M531 150V139a9 9 0 0 1 18 0v11" />
      <rect x="525" y="148" width="30" height="22" rx="3" className="d-amber-fill" />
      <text x="34" y="276" className="d-small">password verification → lock release</text>
      <text x="566" y="276" textAnchor="end" className="d-small">digital logic system</text>
    </svg>
  );
}
