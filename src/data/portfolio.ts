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
