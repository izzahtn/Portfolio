export interface ProjectSpec {
  label: string;
  value: string;
}

export interface ProjectImage {
  url: string;
  caption?: string;
  wide?: boolean;
  hideLabel?: boolean;
}

export interface FeaLoadCaseRow {
  name: string;
  maxStress: string;
  fos: string;
  fosNote?: string;
  highlight?: boolean;
  notes: string;
}

export interface ProjectSection {
  title: string;
  subtitle?: string;
  content: string;
  bulletPoints?: string[];
  images?: ProjectImage[];
  compactRow?: boolean;
  feaTable?: FeaLoadCaseRow[];
  callout?: {
    type: 'spec' | 'note' | 'formula';
    title: string;
    text?: string;
    equations?: Array<{ label?: string; tex: string; note?: string }>;
  };
}

export interface Project {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  organization: string;
  category: string;
  timeline: string;
  role: string;
  summary: string;
  heroImage?: string;
  inlineLayout?: boolean;
  terms?: Array<{ term: string; definition: string }>;
  techReport?: {
    url: string;
    title: string;
    filename: string;
    pageCount?: number;
  };
  images?: Array<{ url: string; caption: string }>;
  has3dModel: boolean;
  modelUrl?: string;
  tags: string[];
  specs: ProjectSpec[];
  sections: ProjectSection[];
}

export const projects: Project[] = [
  {
    slug: "baja-rear-control-arms",
    number: "01",
    title: "TG23 Rear Suspension Links",
    shortTitle: "Rear Suspension Links",
    organization: "Cornell Baja SAE Racing",
    category: "Vehicle Suspension & FEA",
    timeline: "Fall 2026",
    role: "Mechanical Engineer — Suspension Subteam",
    summary: "The rear suspension links (control arms) connect each rear wheel and upright to the Cornell Baja Racing TG23 chassis frame. Acting like a double wishbone suspension, they guide wheel travel over rough off-road terrain while the lower links support the rear shock absorbers.",
    heroImage: "/images/rear-links/rear_corner_hero.png",
    inlineLayout: true,
    techReport: {
      url: "/docs/reports/TG23_Rear_Links_FA26.pdf",
      title: "TG23 Rear Suspension Links — Fall 2026 Technical Report",
      filename: "Izzah_Nishad_TG23_Rear_Links_FA26.pdf",
      pageCount: 16
    },
    has3dModel: true,
    modelUrl: "/models/rear-links/Rear_Links_assem_positions.glb",
    tags: [],
    terms: [
      { term: "TG23 / TG22 / TG21", definition: "Cornell Baja car names by year: TG23 is this year, TG22 is last year, and TG21 is the year before." },
      { term: "Links (A-Arms)", definition: "Rear control arms forming a double wishbone suspension between the wheel and chassis." },
      { term: "Upright", definition: "Wheel hub carrier (steering knuckle) connecting the upper and lower links." },
      { term: "Kiss Miter", definition: "Coped joint where two suspension tubes meet at an angle on a bearing cup." },
      { term: "Bearing Cup", definition: "Machined sleeve holding a spherical bearing pivot." },
      { term: "Shock Tabs", definition: "Welded brackets on the lower link mounting the bottom shock bolt." },
      { term: "FOS", definition: "Factor of Safety — material strength divided by peak stress (above 1.0 avoids yielding)." }
    ],
    specs: [
      { label: "Vehicle Platform", value: "Cornell Baja Racing TG23 (Fall 2026)" },
      { label: "Upper A-Arms", value: "Al 7005" },
      { label: "Lower A-Arms", value: "4130 Chromoly Steel (Heat Treated)" },
      { label: "Analysis Tool", value: "ANSYS Mechanical (6 Load Cases)" },
    ],
    sections: [
      {
        title: "Overview & Key Changes",
        content: "Last year's car ran into general issues such as thicker tubes and tight welding clearances. TG23 addresses these with a flat, straight-tube layout and a single crossbar aligned perpendicular to the shock axis—simplifying fabrication while cutting weight. Full design rationale and iterations are in the technical report above.",
        bulletPoints: [
          "Flat straight-tube geometry removes bending setups and simplifies welding.",
          "One-crossbar shock tabs (one bent, one straight flush-welded) align directly with the shock axis.",
          "Dedicated Upper and Lower A-arm weld fixtures hold pivot bores aligned during welding."
        ],
        compactRow: true,
        images: [
          {
            url: "/images/rear-links/links_side_view.png",
            caption: "Figure 1: Side profile of the flat, straight-tube lower link."
          },
          {
            url: "/images/rear-links/links_shock_tabs_detail.png",
            caption: "Figure 2: Single-crossbar lower shock tabs (one bent, one straight)."
          },
          {
            url: "/images/rear-links/shock_tab_clearance.png",
            caption: "Figure 3: Clearance check between shock body, crossbar, and tabs."
          },
          {
            url: "/images/rear-links/upper_spherical_pivot.png",
            caption: "Figure 4: Upper spherical bearing pivot and miter joint."
          }
        ]
      },
      {
        title: "ANSYS Structural FEA",
        content: "Evaluated in ANSYS Mechanical across 6 dynamic load cases based on different car scenarios (Landing, Outboard Curbslam, Inboard Curbslam, Rear End, Tree Boom, and Tree Toast) using remote forces at the upright center and cylindrical supports at the inboard pivots. Check out the full technical report above if you are interested in the detailed results, stress plots, and weld modeling notes."
      }
    ]
  },
  {
    slug: "baja-brake-lines",
    number: "02",
    title: "TG22 Brake Lines & Hydraulic Distribution",
    shortTitle: "Brake Lines",
    organization: "Cornell Baja SAE Racing",
    category: "Automotive Hydraulics & CNC Machining",
    timeline: "Spring 2026",
    role: "Mechanical Engineer — Brakes Subteam",
    summary: "The hydraulic brake lines carry pressurized fluid from the tandem master cylinders through custom 6061 aluminum distribution blocks to the corner calipers, slowing and stopping the Cornell Baja Racing vehicle across rough off-road terrain.",
    inlineLayout: true,
    techReport: {
      url: "/docs/reports/TG22_Brake_Lines_SP26.pdf",
      title: "TG22 Brake Lines — Spring 2026 Technical Report",
      filename: "Izzah_Nishad_TG22_Brake_Lines_SP26.pdf",
      pageCount: 10
    },
    has3dModel: true,
    modelUrl: "/models/brake-lines/TG22_Brake_Lines_Assembly.glb",
    tags: [],
    specs: [
      { label: "Vehicle Platform", value: "Cornell Baja Racing (Spring 2026)" },
      { label: "Tubing", value: "Metal Braided w/ Protective Outer Coating" },
      { label: "Manifold Blocks", value: "Custom 6061 Aluminum X-Block & T-Block" },
      { label: "Machine Tool", value: "CNC Tormach Mill (Multi-Setup)" },
      { label: "Port Threads", value: "6mm (Lines) • 7/16\" (Pressure Sensor)" },
      { label: "Line Lengths", value: "M–X: 17\" • X–Long: 35\" • X–Short: 26\" • M–T: 38\" • T–Rear: 50\"" },
    ],
    sections: [
      {
        title: "Core Design Constraints & Results",
        content: "Redesigned front and rear hydraulic routing and machined custom 6061 aluminum distribution blocks to fix air-bleed traps and cockpit interference.",
        callout: {
          type: "spec",
          title: "Core Design Constraints & Objectives",
          text: "• Tubing: Durable braided metal with protective outer coating (no plastic lines)\n• Routing Rule: Eliminate elevation humps to avoid air bubble traps\n• Clearance: Zero undercarriage drop below terrain-exposed frame; zero tension under suspension travel\n• Packaging: Relocate blocks to protect driver ingress/egress and optimize pit maintenance"
        },
        bulletPoints: [
          "Relocated rear T-block sideways behind the cockpit and top-mounted outboard calipers to cut steering-induced line travel.",
          "CNC-machined X and T blocks (plus 2 hot-spare sets) on a Tormach mill with faced copper crush-washer seals.",
          "Vacuum-bled lines showed virtually zero air bubbles in front, minimal micro-bubbles in rear, and zero leaks."
        ],
        images: [
          {
            url: "/images/brake-lines/t_block_combined.png",
            caption: "Figure 1: Custom 6061 aluminum T-Block CAD model and ANSI drawing.",
            wide: true
          },
          {
            url: "/images/brake-lines/x_block_combined.png",
            caption: "Figure 2: Custom 6061 aluminum 4-way X-Block CAD model and ANSI drawing.",
            wide: true
          }
        ]
      }
    ]
  },
  {
    slug: "nitrogen-laser-pulse-amplifier",
    number: "03",
    title: "Pulse Amplifier & Discharge Circuit for Nitrogen Laser",
    shortTitle: "Nitrogen Laser Pulse Amp",
    organization: "Cornell University — Applied Physics (AEP 1100)",
    category: "Pulsed Power & Optoelectronics",
    timeline: "Fall 2025",
    role: "Lead Hardware & Circuit Builder (Dr. J. Velazquez Lab)",
    summary: "A molecular nitrogen laser uses a high-voltage, nanosecond-scale electrical discharge to emit ultraviolet light at 337.1 nm. This multi-stage pulse amplifier bridges a low-voltage 555-timer trigger to a 1,600 V spike that fires a Hydrogen Thyratron gas switch.",
    heroImage: "/images/laser/pulse_amplifier_box.jpeg",
    inlineLayout: true,
    techReport: {
      url: "/docs/reports/AEP1100_Nitrogen_Laser_Lab_Report.pdf",
      title: "AEP 1100 Nitrogen Laser — Lab Report",
      filename: "Izzah_Nishad_AEP1100_Nitrogen_Laser_Report.pdf",
      pageCount: 10
    },
    has3dModel: false,
    tags: [],
    specs: [
      { label: "Wavelength", value: "337.1 nm (UV C-band)" },
      { label: "Pulse Duration", value: "18.1 ns (Oscilloscope)" },
      { label: "Lasing Threshold", value: "Vth ≈ 10.5 ± 0.3 kV" },
      { label: "Saturation Voltage", value: "Vsat ≈ 13.5 ± 0.5 kV" },
      { label: "Trigger Output", value: "1,600 V Spike (from 400 VDC)" },
      { label: "Cavity Length", value: "72.5 ± 0.5 cm (~300 Electrode Pairs)" },
    ],
    sections: [
      {
        title: "Summary & Key Measurements",
        content: "Because nitrogen's population inversion is self-terminating (~40 ns upper state vs. ~10 µs lower state), the discharge pulse must arrive in nanoseconds. This three-stage system synchronizes a 555 timer, SCR switch, 1:4 pulse transformer, and Hydrogen Thyratron.",
        images: [
          {
            url: "/images/laser/pulse_amplifier_box.jpeg",
            caption: "Figure 1: Custom pulse amplifier hardware enclosure built in lab."
          },
          {
            url: "/images/laser/pulse_amplifier_circuit_diagram.png",
            caption: "Figure 2: Full electrical schematic (555 timer → SCR → 1:4 transformer → thyratron)."
          },
          {
            url: "/images/laser/experimental_plots_combined.png",
            caption: "Figure 3: Combined verification plots — threshold/saturation, pressure curve (15–50 Torr), and speed-of-light delay.",
            wide: true
          }
        ],
        bulletPoints: [
          "Pulse generator outputs a steady 3 Hz, 18 V BNC trigger pulse into an SCR gating stage.",
          "Steps 400 VDC through a 1:4 pulse transformer into a sharp 1,600 V trigger pulse for the Hydrogen Thyratron.",
          "Confirmed optimal UV lasing between 15–50 Torr with an 18.1 ns pulse duration."
        ],
        callout: {
          type: "formula",
          title: "Experimental Timing Summary (AEP 1100)",
          equations: [
            { tex: "t_{\\text{round-trip}} = \\frac{2L}{c} = 4.83 \\pm 0.03\\text{ ns} \\qquad \\tau_{\\text{pulse}} = 18.1\\text{ ns} \\qquad V_{\\text{threshold}} = 10.5 \\pm 0.3\\text{ kV}" }
          ]
        }
      }
    ]
  },
  {
    slug: "vex-competition-robotics",
    number: "04",
    title: "High-Speed VEX World Finalist Competition Robot",
    shortTitle: "VEX World Finalist Robot",
    organization: "Danbury Robotics",
    category: "Competitive Robotics & Autonomous Systems",
    timeline: "Sep 2021 – June 2025",
    role: "Lead Designer & Builder",
    summary: "High-speed competition robots built for the VEX Robotics Competition, combining multi-stage pneumatic intakes, custom gearing, and autonomous C++ odometry pathing to score rapidly within strict volumetric size limits.",
    has3dModel: false,
    tags: [],
    specs: [
      { label: "Team Output", value: "11 Robots • 4 Seasons • 51 Awards" },
      { label: "Major Titles", value: "CT State Champ • WAVE@WPI Champ • World Finalist" },
      { label: "Drivetrain", value: "6-Motor All-Omni Wheel Base" },
      { label: "Autonomous", value: "3-Wheel Odometry + Closed-Loop PID (C++ / PROS)" },
    ],
    sections: [
      {
        title: "Summary & Key Contributions",
        content: "Took part in mechanical design, physical assembly, engineering documentation, and autonomous C++ programming across four competitive seasons with Danbury Robotics.",
        bulletPoints: [
          "Built multi-stage intake rollers and regulated pneumatic indexers achieving sub-2.0 s scoring cycles inside VEX size limits.",
          "Programmed 15-second C++ autonomous routines using optical-encoder 3-wheel odometry and closed-loop PID control.",
          "Documented sketches, CAD iterations, and match testing in engineering notebooks; team earned 51 regional, state, and international awards."
        ]
      }
    ]
  }
];
