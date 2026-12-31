export type Category =
  | 'Power & signals'
  | 'Embedded & edge AI'
  | 'Circuits & digital'
  | 'Research & DSP';

export type Filter = 'All' | Category;

export type DiagramName =
  | 'pmu'
  | 'wildfire'
  | 'timer'
  | 'vibration'
  | 'control'
  | 'optical'
  | 'opgw'
  | 'fpga'
  | 'lock';

export interface Metric {
  value: string;
  label: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  period: string;
  categories: Category[];
  stack: string[];
  summary: string;
  contributions: string[];
  focus: string[];
  metrics: Metric[];
  diagram: DiagramName;
  /** Figures extracted from the project report, in report order. */
  images: ProjectImage[];
  featured: boolean;
  /** Add the repository URL here. Leave empty to show the "to add" slot. */
  repoUrl: string;
  /** Add the project files or folder URL here. Leave empty to show the "to add" slot. */
  filesUrl: string;
  /** Path to the project report PDF in public/reports/<slug>/report.pdf. */
  reportUrl: string;
  /** Short label shown with the report button, for example "Final report". */
  reportLabel: string;
}

export const profile = {
  name: 'Mison Gautam',
  shortName: 'Mison',
  role: 'Electrical and Electronics Engineering student',
  affiliation: 'Kathmandu University School of Engineering',
  email: 'misogautam015@gmail.com',
  phone: '+977 9746476761',
  phoneHref: 'tel:+9779746476761',
  location: 'Lalitpur, Nepal',
  locationShort: 'Lalitpur, NP',
  timeZone: 'Asia/Kathmandu',
  timeZoneLabel: 'NPT',
  linkedinUrl: 'https://www.linkedin.com/in/mison-gautam',
  websiteUrl: 'https://mis-oo.github.io/',
  /** Add the GitHub profile URL here. Leave empty to show the "to add" slot. */
  githubUrl: '',
  availability: 'Feel free to contact me :)',
  availabilityDetail:
    'Internships, fellowships, and scholarships in STEM and engineering.',
  interests: [
    'Power Systems',
    'Renewable Energy',
    'Embedded Systems',
    'Control Engineering',
    'Technical Research',
  ],
  languages: ['English — Fluent', 'Nepali — Native', 'Hindi — Fluent', 'Spanish — Basic'],
  updated: 'December 2026',
};

export const education = {
  school: 'Kathmandu University School of Engineering',
  location: 'Kavre, Nepal',
  degree: 'Bachelor of Engineering in Electrical and Electronics Engineering (EEE)',
  shortDegree: 'B.E. Electrical & Electronics Engineering',
  shortUniversity: 'Kathmandu University',
  expected: '2027',
  gpa: '3.4 / 4.0',
  coursework: [
    'Circuit Theory',
    'Digital Electronics',
    'Microprocessors',
    'Power Systems',
    'Power Electronics',
    'Electrical Machinery',
    'Control Systems',
    'Advanced Calculus',
    'Differential Equations',
    'Physics',
  ],
} as const;

export const navItems = [
  { id: 'work', label: 'Work', number: '01' },
  { id: 'about', label: 'About', number: '02' },
  { id: 'experience', label: 'Experience', number: '03' },
  { id: 'contact', label: 'Contact', number: '04' },
] as const;

export const filters: Filter[] = [
  'All',
  'Power & signals',
  'Embedded & edge AI',
  'Circuits & digital',
  'Research & DSP',
];

export const tickerItems = [
  'Python',
  'MATLAB',
  'Simulink',
  'VHDL',
  'KiCAD',
  'Proteus',
  'YOLOv8n',
  'LoRa',
  'Supabase',
  'Vivado',
];

export const projects: Project[] = [
  {
    slug: 'pmu',
    title: 'Phasor Measurement Unit for Secondary Distribution',
    period: 'Nov 2026 – Present',
    categories: ['Power & signals'],
    stack: ['MATLAB', 'Simulink', 'Circuit Design'],
    summary:
      'A simulated PMU for a 400 V three-phase secondary distribution system, built to support real-time state estimation and event detection.',
    contributions: [
      'Developing and simulating a Phasor Measurement Unit (PMU) for a 400 V three-phase secondary distribution system to enable real-time state estimation and event detection.',
      'Implementing Discrete Fourier Transform (DFT) based phasor estimation algorithms in MATLAB/Simulink to analyze voltage and current behavior under varying load conditions.',
      'Working across Wide Area Measurement Systems (WAMS), power electronics, data logging, and real-time signal processing.',
    ],
    focus: [
      'Wide Area Measurement Systems (WAMS)',
      'Power Electronics',
      'Data Logging',
      'Real-time Signal Processing',
    ],
    metrics: [
      { value: '400 V', label: 'three-phase secondary distribution' },
      { value: 'DFT', label: 'phasor estimation method' },
      { value: '3-phase', label: 'voltage and current analysis' },
    ],
    diagram: 'pmu',
    images: [
      {
        src: '/projects/pmu/01-phasor-diagram.jpg',
        alt: 'Phasor diagram of a sinusoidal waveform with a rotating phasor and a time-domain sine wave',
      },
      {
        src: '/projects/pmu/02-block-diagram.png',
        alt: 'Block diagram of the PMU: transducers, signal conditioning, ADC, phase calculator, GPS and display output',
      },
    ],
    featured: true,
    repoUrl: '',
    filesUrl: '',
    reportUrl: '/reports/pmu/report.pdf',
    reportLabel: 'Proposal',
  },
  {
    slug: 'wildfire',
    title: 'Wildfire Detection System for Community Forests',
    period: 'Nov 2025 – Sep 2026',
    categories: ['Embedded & edge AI'],
    stack: ['Python', 'YOLO', 'Raspberry Pi', 'LoRa', 'MATLAB', 'Supabase'],
    summary:
      'An edge-based early smoke detection system with long-range LoRa telemetry and a real-time monitoring dashboard for community forests in Nepal.',
    contributions: [
      'Developed an edge-based early smoke detection system using a fine-tuned YOLOv8n model — 0.699 mAP@50, 65.3% precision, and 74.2% recall — deployed on a Raspberry Pi 4 with a rotating camera covering around 3.14 km².',
      'Implemented 433 MHz LoRa wireless telemetry (SX127x/Ra-01) paired with an ESP32 receiver for long-range data transmission tested up to 1,000 m, validated through MATLAB path-loss and SNR simulations.',
      'Integrated real-time cloud logging via Supabase and a web-based monitoring dashboard that gives timestamp, direction, and status alerts within 5–6 seconds per event.',
      'Worked across edge computer vision, wireless telemetry, cloud database integration, and embedded systems.',
    ],
    focus: [
      'Edge Computer Vision',
      'Wireless Telemetry',
      'Cloud Database Integration',
      'Embedded Systems',
    ],
    metrics: [
      { value: '0.699', label: 'mAP@50 on YOLO v8n' },
      { value: '5–6 s', label: 'alert time per event' },
      { value: '3.14 km²', label: 'area covered by rotating camera' },
      { value: '1,000 m', label: 'LoRa link tested' },
    ],
    diagram: 'wildfire',
    images: [
      {
        src: '/projects/wildfire/01-block-diagram.png',
        alt: 'Block diagram: substation camera and microcontroller with a LoRa link to the main station, powered by a solar panel and battery',
      },
      {
        src: '/projects/wildfire/02-system-architecture.png',
        alt: 'System architecture: a rotating camera at the substation covers 3.141 square kilometres, with a 4500 m link to the main station',
      },
      {
        src: '/projects/wildfire/03-working-flow-diagram.png',
        alt: 'Working flow diagram from camera capture and image processing to smoke detection, LoRa transmission, database and dashboard update',
      },
      {
        src: '/projects/wildfire/04-yolo-detection.jpg',
        alt: 'Output image from the YOLOv8n model showing a smoke detection with confidence 0.36',
      },
      {
        src: '/projects/wildfire/05-station-hardware.jpg',
        alt: 'Hardware setup for communication between the two stations',
      },
    ],
    featured: true,
    repoUrl: '',
    filesUrl: '',
    reportUrl: '/reports/wildfire/report.pdf',
    reportLabel: 'Final report',
  },
  {
    slug: 'timer-555',
    title: '555 Timer Circuit and PWM Implementation',
    period: 'Jan 2025 – Aug 2025',
    categories: ['Circuits & digital'],
    stack: ['Proteus', 'PCB Design', 'Analog & Digital Electronics'],
    summary:
      'A discrete rebuild of the NE555 timer, taken from internal architecture to a working PWM circuit and H-bridge inverter.',
    contributions: [
      'Replicated the internal architecture of an NE555 timer IC using discrete components, including a voltage divider, comparators, and an RS flip-flop.',
      'Developed an astable multivibrator circuit to generate controllable PWM signals, and integrated an H-bridge inverter for AC signal conversion.',
      'Performed Proteus simulation, breadboard prototyping, and custom PCB fabrication, validating output waveforms using an oscilloscope.',
      'Ran a comparative error analysis against a reference 555 IC, reaching an MAE of 2.12% and RMSE of 3.40%.',
    ],
    focus: [
      'Analog Circuit Design',
      'IC Architecture',
      'PCB Fabrication',
      'Signal Analysis',
    ],
    metrics: [
      { value: '2.12%', label: 'mean absolute error' },
      { value: '3.40%', label: 'root mean square error' },
      { value: 'NE555', label: 'rebuilt from discrete components' },
    ],
    diagram: 'timer',
    images: [
      {
        src: '/projects/timer-555/01-block-diagram.png',
        alt: 'Block diagram of the project: capacitor charging, voltage divider, comparators, RS flip-flop, output stage and H-bridge',
      },
      {
        src: '/projects/timer-555/02-circuit-simulation.png',
        alt: 'Circuit simulation of the project with comparators and a MOSFET output stage',
      },
      {
        src: '/projects/timer-555/03-breadboard-model.jpg',
        alt: 'Breadboard model of the 555 timer circuit',
      },
      {
        src: '/projects/timer-555/04-pcb-layout.jpg',
        alt: 'PCB layout of the main circuit',
      },
      {
        src: '/projects/timer-555/05-duty-cycle-comparison.jpg',
        alt: 'Comparison of model and actual circuit duty cycle',
      },
    ],
    featured: true,
    repoUrl: '',
    filesUrl: '',
    reportUrl: '/reports/timer-555/report.pdf',
    reportLabel: 'Final report',
  },
  {
    slug: 'vibrational-analysis',
    title: 'Vibrational Analysis for Structural Integrity',
    period: 'Research topic',
    categories: ['Research & DSP'],
    stack: [],
    summary:
      'A non-destructive method using FFT and cross-correlation to detect internal structural defects through natural frequency shifts.',
    contributions: [
      'Developed a non-destructive Fast Fourier Transform (FFT) and cross-correlation method to detect internal structural defects through natural frequency shifts.',
    ],
    focus: ['Digital Signal Processing'],
    metrics: [],
    diagram: 'vibration',
    images: [
      {
        src: '/projects/vibrational-analysis/01-block-diagram.png',
        alt: 'Block diagram of the project: apply force, data acquisition, FFT algorithm, cross-correlation and anomaly detection',
      },
      {
        src: '/projects/vibrational-analysis/02-healthy-spectrum.png',
        alt: 'Fast Fourier transform of the healthy block, with a dominant peak near 90 Hz',
      },
      {
        src: '/projects/vibrational-analysis/03-damaged-spectrum.png',
        alt: 'Fast Fourier transform of the damaged block, with peaks shifted to about 80 Hz, 110 Hz and 180 Hz',
      },
      {
        src: '/projects/vibrational-analysis/04-cross-correlation.png',
        alt: 'Cross-correlation between the healthy and damaged block spectra',
      },
    ],
    featured: false,
    repoUrl: '',
    filesUrl: '',
    reportUrl: '/reports/vibrational-analysis/report.pdf',
    reportLabel: 'Concept paper',
  },
  {
    slug: 'fuel-injection',
    title: 'Combustion Engine Fuel Injection System',
    period: 'Research topic',
    categories: ['Research & DSP'],
    stack: [],
    summary:
      'A single-input single-output proportional control loop, modeled and analyzed for air-fuel ratio regulation in internal combustion engines.',
    contributions: [
      'Modeled and analyzed a single-input single-output proportional control loop for air-fuel ratio (AFR) regulation in internal combustion engines.',
    ],
    focus: ['Control Systems Engineering'],
    metrics: [],
    diagram: 'control',
    images: [
      {
        src: '/projects/fuel-injection/01-closed-loop-system.jpg',
        alt: 'Fuel injection closed-loop system with ECU, injector, spark plug, piston, oxygen sensors and exhaust valve',
      },
      {
        src: '/projects/fuel-injection/02-control-system-diagram.png',
        alt: 'Control system diagram: reference lambda, ECU, fuel injectors, engine and lambda sensor feedback',
      },
      {
        src: '/projects/fuel-injection/03-injector-timing.png',
        alt: 'Injector timing lag and output fuel rate plot',
      },
      {
        src: '/projects/fuel-injection/04-time-response.png',
        alt: 'Closed-loop time response of the fuel injection system',
      },
      {
        src: '/projects/fuel-injection/05-bode-plot.png',
        alt: 'Bode plot of the open-loop and closed-loop fuel injection system',
      },
    ],
    featured: false,
    repoUrl: '',
    filesUrl: '',
    reportUrl: '/reports/fuel-injection/report.pdf',
    reportLabel: 'Final report',
  },
  {
    slug: 'optical-wavelength-coding',
    title: 'Multi-Level Wavelength Coding in Optical Fiber',
    period: 'Coursework research paper',
    categories: ['Research & DSP'],
    stack: [],
    summary:
      'A bit-parallel WDM architecture that combines infrared bands with PAM-4 modulation, proposed to increase standard optical fiber capacity by 600%.',
    contributions: [
      'Proposed a bit-parallel WDM architecture combining infrared bands and PAM-4 modulation to achieve a 600% capacity increase in standard optical fiber.',
    ],
    focus: ['Optical Fiber'],
    metrics: [{ value: '600%', label: 'proposed capacity increase' }],
    diagram: 'optical',
    images: [
      {
        src: '/projects/optical-wavelength-coding/01-multicore-fiber-cable.jpg',
        alt: 'Multicore optical fiber cable',
      },
      {
        src: '/projects/optical-wavelength-coding/02-wavelength-bands.png',
        alt: 'Wavelength bands from O-band to L-band with their centre wavelengths',
      },
      {
        src: '/projects/optical-wavelength-coding/03-dichroic-beam-combiner.png',
        alt: 'Example of a dichroic beam combiner for multiplexing and demultiplexing',
      },
      {
        src: '/projects/optical-wavelength-coding/04-system-architecture.png',
        alt: 'System architecture diagram with transmitters, wavelength multiplexer, demultiplexer and receivers',
      },
    ],
    featured: false,
    repoUrl: '',
    filesUrl: '',
    reportUrl: '/reports/optical-wavelength-coding/report.pdf',
    reportLabel: 'Report',
  },
  {
    slug: 'opgw-case-study',
    title: 'Case Study of OPGW by OPTCL',
    period: 'Research topic',
    categories: ['Power & signals', 'Research & DSP'],
    stack: [],
    summary:
      'An evaluation of Optical Fiber Ground Wire systems on high-voltage transmission lines, covering mechanical, electrical, lightning protection, and link-budget performance.',
    contributions: [
      'Evaluated the mechanical, electrical, lightning protection, and link-budget performance of Optical Fiber Ground Wire (OPGW) systems on high-voltage transmission lines.',
    ],
    focus: ['Optical Fiber', 'Power Systems'],
    metrics: [],
    diagram: 'opgw',
    images: [
      {
        src: '/projects/opgw-case-study/01-system-parameters.png',
        alt: 'System parameters table for the 400 kV OPGW link',
      },
      {
        src: '/projects/opgw-case-study/02-link-budget.png',
        alt: 'Link budget calculation table with a total path loss of 24.30 dB',
      },
    ],
    featured: false,
    repoUrl: '',
    filesUrl: '',
    reportUrl: '/reports/opgw-case-study/report.pdf',
    reportLabel: 'Report',
  },
  {
    slug: 'multi-intensity-lamp',
    title: 'Multi Intensity Table Lamp',
    period: 'Project',
    categories: ['Embedded & edge AI', 'Circuits & digital'],
    stack: ['VHDL', 'FPGA'],
    summary:
      'An FPGA-based digital controller in VHDL with debouncing logic and exponential PWM generation for multi-state LED brightness control.',
    contributions: [
      'Designed an FPGA-based digital controller in VHDL featuring debouncing logic and exponential PWM generation for multi-state LED brightness control.',
    ],
    focus: ['FPGA Digital Design'],
    metrics: [],
    diagram: 'fpga',
    images: [
      {
        src: '/projects/multi-intensity-lamp/01-block-diagram.png',
        alt: 'Block diagram: push buttons, debouncing logic, FPGA finite state machine, PWM generator and LED',
      },
      {
        src: '/projects/multi-intensity-lamp/02-state-machine-diagram.png',
        alt: 'State machine diagram with five states from off to 100 percent brightness',
      },
    ],
    featured: false,
    repoUrl: '',
    filesUrl: '',
    reportUrl: '/reports/multi-intensity-lamp/report.pdf',
    reportLabel: 'Proposal',
  },
  {
    slug: 'combination-lock',
    title: 'Combination Lock Circuit',
    period: 'Project',
    categories: ['Circuits & digital'],
    stack: [],
    summary:
      'A microcontroller-free digital security lock using a 555 timer and a 4017 decade counter with button-array password verification.',
    contributions: [
      'Designed and fabricated a microcontroller-free digital security lock using a 555 timer and a 4017 decade counter with button-array password verification.',
    ],
    focus: ['Digital Logic System'],
    metrics: [],
    diagram: 'lock',
    images: [
      {
        src: '/projects/combination-lock/01-block-diagram.png',
        alt: 'Block diagram: input from buttons, 555 timer, 4017 decade counter and signal output',
      },
      {
        src: '/projects/combination-lock/02-signal-timing.png',
        alt: 'Signals created by the buttons, 555 timer and 4017 counter, shown as an oscilloscope view',
      },
      {
        src: '/projects/combination-lock/03-proteus-simulation.png',
        alt: 'Circuit simulation done in Proteus with the 555 timer, CD4017 and relay',
      },
      {
        src: '/projects/combination-lock/04-pcb-layout.png',
        alt: 'PCB layout',
      },
      {
        src: '/projects/combination-lock/05-final-look.jpg',
        alt: 'Final look of the combination lock door setup',
      },
    ],
    featured: false,
    repoUrl: '',
    filesUrl: '',
    reportUrl: '/reports/combination-lock/report.pdf',
    reportLabel: 'Final report',
  },
];

export const skillGroups = [
  {
    label: 'Programming',
    items: ['Python', 'C', 'C++', 'SQL', 'VHDL'],
  },
  {
    label: 'Tools & Platforms',
    items: ['Proteus', 'KiCAD', 'Git/GitHub', 'VS Code', 'Arduino IDE', 'Google Colab', 'Tailscale'],
  },
  {
    label: 'Engineering Software',
    items: ['MATLAB', 'Simulink', 'Vivado Design Suite', 'AutoCAD'],
  },
  {
    label: 'Engineering Skills',
    items: ['Technical Writing', 'Circuit Analysis', 'Collaboration', 'Research', 'Leadership'],
  },
] as const;

export const achievements = [
  {
    year: '2025',
    title: 'Best 2nd Year Undergraduate Project',
    detail: 'Awarded in the EEE Department among 20+ projects.',
  },
  {
    year: '2023',
    title: 'Merit Scholarship',
    detail: 'For top performance on the University Entrance Examination.',
  },
  {
    year: '2021',
    title: 'Batch Topper, Grade 11 (+2)',
    detail: 'Chelsea International Academy.',
  },
] as const;

export const experience = [
  {
    period: '2025 – Present',
    role: 'Organizer and Volunteer',
    org: 'ICT Foundation Nepal (IFN)',
    highlights: [
      'Volunteered and helped organize conferences and events hosted by ICT Foundation Nepal, including ICT Award (2025 & 2026), Digital Nepal Conclave (2025 & 2026), Digital Karnali Conclave (2025), and Digital Leadership Dialogue (2026).',
      'Volunteered at the IEEE International Conference on ICT and Photonics (ICTP 2026) through IFN — created digital media and projections for the conference, gave technical support to speakers, and managed a team of four volunteers.',
    ],
    tags: [
      'ICT Award 2025 & 2026',
      'IEEE ICTP 2026',
      'Digital Nepal Conclave 2025 & 2026',
      'Digital Karnali Conclave 2025',
      'Digital Leadership Dialogue 2026',
    ],
  },
  {
    period: '2024 – 2026',
    role: 'Video and Graphics Editor',
    org: 'DoEEE, Kathmandu University',
    highlights: [
      'Created multiple promotional videos and graphics for the department’s annual event, EEPEx (2024 & 2025).',
      'Co-hosted and managed complete audio-visual production for Wired In (2025), the official podcast of the Society of Electrical and Electronics Engineers (SEEE) at Kathmandu University.',
      'Edited and co-directed the official promotional video (2024) for the Department of Electrical and Electronics Engineering (DoEEE).',
    ],
    tags: ['EEPEx 2024 & 2025', 'Wired In 2025', 'DoEEE promotional video 2024'],
  },
] as const;
