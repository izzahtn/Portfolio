export interface ProjectSpec {
  label: string;
  value: string;
}

export interface ProjectSection {
  title: string;
  subtitle?: string;
  content: string;
  bulletPoints?: string[];
  callout?: {
    type: 'spec' | 'note' | 'formula';
    title: string;
    text: string;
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
    summary: "Complete redesign, parametric CAD modeling, custom weld fixturing, and Ansys structural FEA for Cornell Baja Racing's TG23 rear suspension links—iterated 4 times into a straight-tube Al 7005 / heat-treated 4130 chromoly architecture evaluated across 6 dynamic load cases.",
    heroImage: "/images/rear-links/rear_corner_hero.png",
    has3dModel: false,
    tags: ["Ansys Mechanical", "FEA", "SolidWorks", "Al 7005", "4130 Chromoly", "Weld Fixturing", "Baja SAE"],
    images: [
      {
        url: "/images/rear-links/rear_corner_hero.png",
        caption: "Full TG23 rear corner CAD assembly showing the rear tire, blue coilover shock, tie rod, and redesigned upper and lower suspension links."
      },
      {
        url: "/images/rear-links/rear_corner_overview.png",
        caption: "Rear corner overview illustrating the upright, tie rod, shock absorber, and straight-tube upper and lower A-arms connecting via spherical bearings."
      },
      {
        url: "/images/rear-links/links_shock_tabs_detail.png",
        caption: "Redesigned rear lower shock tabs working off a single cross tube: one bent tab tucked close to the tube paired with a straight tab welded flush with no gap."
      },
      {
        url: "/images/rear-links/shock_tab_clearance.png",
        caption: "Close-up clearance check between the coilover shock body, lower link cross tube, and clevis mounting tabs through full articulation."
      },
      {
        url: "/images/rear-links/upper_spherical_pivot.png",
        caption: "Upper spherical bearing pivot and tube miter connecting the Al 7005 upper A-arm directly to the rear upright, using wider cups with unnecessary cutouts removed."
      },
      {
        url: "/images/rear-links/links_side_view.png",
        caption: "Side profile of the flat, straight-tube lower link geometry—removing last year's bends to simplify fabrication while aligning shock tabs with the shock axis."
      },
      {
        url: "/images/rear-links/fea_load_case_overview.png",
        caption: "Load case overview diagram showing all 6 remote forces (Landing, Outboard/Inboard Curbslam, Rear End, Tree Boom, Tree Toast) applied at the upright center."
      },
      {
        url: "/images/rear-links/fea_setup_boundary_conditions.png",
        caption: "Example ANSYS Mechanical setup for the Landing load case: 720 lbf remote force (t = 0.22605 s) with four cylindrical supports constraining the inboard pivot bores."
      },
      {
        url: "/images/rear-links/fea_all_load_cases_combined.png",
        caption: "Equivalent von-Mises stress contour plots and Factor of Safety (FOS) summary across all 6 dynamic vehicle load cases. Note: Tree Boom FOS (0.795 pre-welds) is expected to rise to ~1.095 once kiss-miter welds are included."
      },
      {
        url: "/images/rear-links/fixture_assembly_combined.png",
        caption: "Custom weld fixture assemblies designed for both the Lower (left) and Upper (right) A-arms to maintain strict pivot-bore alignment during fabrication."
      }
    ],
    specs: [
      { label: "Vehicle Platform", value: "Cornell Baja Racing TG23 (Fall 2026)" },
      { label: "Upper A-Arms", value: "Al 7005 • 0.875\" × 0.065\" Rear Member & Cups" },
      { label: "Lower A-Arms", value: "4130 Steel (Heat Treated) • 1\" × 0.049\" & 0.035\" Members" },
      { label: "Lower Cross Tube & Cups", value: "Cross Tube: 1\" × 0.065\" • Cups: 1\" × 0.049\"" },
      { label: "Design Iterations", value: "4 Major Iterations (Robust Parametric CAD)" },
      { label: "Fatigue Life Target", value: "50 Hours (Testing & Competition)" },
      { label: "FEA Solver & Setup", value: "Ansys Mechanical • Upright-Center Remote Forces" },
      { label: "Lowest Primary FOS", value: "Landing: 1.262 (Max 94,586 psi, 720 lbf load)" },
      { label: "Highest FOS Cases", value: "Rear End & Tree Toast: 1.692 (Max 46,183 psi)" },
      { label: "Critical Pre-Weld Case", value: "Tree Boom: 0.795 pre-welds (~1.095 est. w/ welds)" },
      { label: "Current Status", value: "Design & Weld Fixtures Complete • Sourcing Laser-Cut Tubes" },
    ],
    sections: [
      {
        title: "01. Design Requirements & Prior-Year Research",
        subtitle: "Learning from TG22 fabrication hurdles and TG21 lower-link failures",
        content: "On a Baja SAE vehicle, the rear links act like a double wishbone suspension constraining the upright and wheel to the frame while carrying the rear shock absorber. Heavily tested during S&T (rock crawls, jumps, logs), endurance, and hill climb events, the links face unpredictable multi-axis loads from debris and terrain. After reviewing the two preceding cars, I targeted a balance of strength, weight reduction, and simpler fabrication over a required 50-hour fatigue life.",
        bulletPoints: [
          "TG22 Findings: Performed well on track, but bends in the lower links for ground clearance increased fabrication complexity, forced thicker trailing/leading tubes (adding weight), and created tight welding clearance around the Y-shaped crossbar.",
          "TG21 Findings: Used a straight-tube layout with a single crossbar perpendicular to the shock axis, which closely inspired TG23. Resolved TG21's bending issues (proper heat treat) and high spherical friction (wider bearing cups from weld-warp prevention), while dropping unnecessary cutouts in the bearing cups.",
          "Constraints & Objectives: Adhere strictly to inboard/outboard suspension geometry points, maintain clearance to driveshafts and suspension components, hit 50-hour fatigue life, simplify fabrication, reduce weight, and lower stress concentrations in ANSYS."
        ],
        callout: {
          type: "spec",
          title: "Rear Suspension Link Tube Summary (Table 1)",
          text: "Upper A-Arms (Al 7005)\n• Rear member: 0.875\" × 0.065\"  |  Cups: 0.875\" × 0.065\"\n\nLower A-Arms (Steel 4130 Heat Treated)\n• Rear member: 1\" × 0.049\" & 1\" × 0.035\"\n• Cross tube: 1\" × 0.065\"  |  Cups: 1\" × 0.049\""
        }
      },
      {
        title: "02. Straight-Tube Geometry, Shock Tabs & Clearances",
        subtitle: "Returning to a flat design with a single crossbar aligned to the shock axis",
        content: "TG23 removes last year's ground-clearance bends in favor of a flat, straight-tube design with a single crossbar matched to the width of the main tubes and oriented perpendicular to the shock axis. Over four major CAD iterations, the model reached a parametric state where upstream geometry updates no longer break downstream links or tab fitup.",
        bulletPoints: [
          "Aligned shock tabs directly with the shock axis so the single cross arm carries the bulk of the shock force instead of overloading the mounting tabs.",
          "Simplified lower shock tabs to work off one cross arm rather than two, solving TG21's tight shock-point constraint by pairing one bent tab tucked close to the tube with one straight tab welded directly to the tube with no gap.",
          "Verified packaging clearance between the coilover shock body, cross tube, and mounting clevis, as well as upper spherical pivot articulation and miter fitup at the rear upright."
        ],
        callout: {
          type: "formula",
          title: "Hand Calculations (Beam Deflection & Eccentric Buckling)",
          text: "Off-center beam load deflection & slope:\n  c = ∛((1/3) · b · (L + a))    |    θ_B = (W·a·c²) / (2·L·E·I)\n  θ_A = ((L + b)/(L + a)) · θ_B   |    y_c = (W·a·c³) / (3·L·E·I)    |    δ = (W·a·b) / L\n\nEccentric axial column stress (Secant Formula):\n  σ_max = (P / A) · [1 + (e·c / r²) · sec((L_eff / 2r) · √(P / (A·E)))]"
        }
      },
      {
        title: "03. Ansys Structural FEA Across 6 Load Cases",
        subtitle: "Upright-center remote forces and Factor of Safety verification",
        content: "All six load cases were modeled in Ansys Mechanical using remote forces applied at the center of the upright with four cylindrical supports constraining the inboard pivot bores (e.g., 720 lbf Landing remote force at t = 0.22605 s). Evaluating von-Mises equivalent stress across every case highlighted localized weld and kiss-miter concentrations prior to explicit weld modeling:",
        bulletPoints: [
          "Landing (Max 94,586 psi | FOS = 1.262): Primary vertical load case expected to yield the lowest overall FOS; peak stress sits off the link tubes (local probes ~81.1–81.7 ksi along the lower arm), confirming solid load capacity.",
          "Outboard Curbslam (Max 73,148 psi | FOS = 1.408, ~1.1 w/ welds): Lateral impact from the outside of the wheel pushing in; peak stress occurs at the weld where the lower tubes join the bearing cup.",
          "Inboard Curbslam (Max 73,147 psi | FOS = 1.408, ~1.1 w/ welds): Opposite lateral strike sharing the same bearing-cup weld concern.",
          "Rear End (Max 46,183 psi | FOS = 1.692): Impact from behind; mild stress concentration at the upper kiss miter where tubes meet the bearing cup (13,804 psi probed at lower cup Node 35052).",
          "Tree Boom (Max 80,936 psi | FOS = 0.795 pre-welds, ~1.095 est. w/ welds): High off-center side impact (tree or log strike); stress peaks at the kiss miter where adding weld fillets is expected to raise FOS by ~0.3 into the safe zone.",
          "Tree Toast (Max 46,183 psi | FOS = 1.692): Front-of-wheel strike (unlikely for rears); minor concern slightly above the upper kiss miter (23,400 psi probed at Node 33271)."
        ]
      },
      {
        title: "04. Weld Fixturing, Current Status & Next Steps",
        subtitle: "Completed fixtures, upcoming laser-cut tubing, and ANSYS weld improvements",
        content: "Both the rear suspension link design and the dedicated weld fixture assemblies for the Upper and Lower A-arms are complete. The links will be welded together on these jigs to preserve tight inboard and outboard pivot alignment, with full build documentation planned for the Spring Technical Report.",
        bulletPoints: [
          "Current Status: CAD designs for the links and weld fixtures are finished and being prepared for send-out; coordinating tube ordering and laser-cutting of the straight tubes.",
          "ANSYS Weld Modeling Tradeoff: Explicit solid weld modeling in ANSYS Discovery proved too complex and time-consuming for the Fall deadline—factoring expected weld reinforcement at kiss miters and bearing-cup joints into FOS interpretation instead.",
          "Future Improvements: Model full welds directly inside ANSYS, continue refining the shock-tab geometry, and build hands-on welding practice during fabrication."
        ]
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
    role: "Mechanical Engineer — Brake Lines (Brakes Subteam)",
    summary: "Complete redesign, CNC machining, and packaging of the vehicle brake lines and custom 6061 aluminum X & T distribution blocks for Cornell Baja Racing, resolving prior air-bubble bleed traps and cockpit interference.",
    has3dModel: true,
    modelUrl: "/models/brake-lines/TG22_Brake_Lines_Assembly.glb",
    tags: ["SolidWorks", "CNC Tormach", "6061 Aluminum", "Hydraulic Routing", "Brake Lines", "Baja SAE"],
    specs: [
      { label: "Vehicle Platform", value: "Cornell Baja Racing (Spring 2026)" },
      { label: "Core Subsystems", value: "Brake Lines & Custom Distribution Blocks" },
      { label: "Tubing Specification", value: "Metal Braided with Protective Outer Coating" },
      { label: "Manifold Blocks", value: "Custom 6061 Aluminum X-Block & T-Block" },
      { label: "Machine Tool", value: "CNC Tormach Mill (Multi-Setup Machining)" },
      { label: "Block Sealing", value: "Flat Machined Faces with Copper Crush Washers" },
      { label: "Port Thread Standards", value: "6mm Tapped (Brake Lines) + 7/16\" Tapped (Pressure Sensor)" },
      { label: "Tubing Cut Lengths", value: "Masters-X: 17\" • X-Long: 35\" • X-Short: 26\" • Masters-T: 38\" • T-Rear: 50\"" },
      { label: "Caliper Configuration", value: "Top-Mounted Calipers on Rotor Assembly" },
      { label: "Fluid Bleed Protocol", value: "Syringe Vacuum & Caliper Piston Actuation" },
      { label: "Validation Results", value: "Zero Fluid Leaks • Bubble-Free Front & Rear Circuits" },
      { label: "Competition Spares", value: "2 Fully Machined Hot-Spare Blocks" },
    ],
    images: [
      {
        url: "/images/brake-lines/brake_lines_schematic.png",
        caption: "Figure 1: Complete vehicle brake lines CAD routing layout, illustrating tandem master cylinders, distribution blocks, pressure sensors, and corner caliper plumbing."
      },
      {
        url: "/images/brake-lines/front_lines_suspension.png",
        caption: "Figure 2: Front brake lines routing: tubing drops cleanly near the brake pedal to the X-block and branches directly along upper suspension links to calipers."
      },
      {
        url: "/images/brake-lines/t_block_combined.png",
        caption: "Figure 3: Custom 6061-T6 aluminum T-Block manifold: 3D CAD model (left) and ANSI engineering part drawing (right) detailing dimensions, tolerances, and port centerlines."
      },
      {
        url: "/images/brake-lines/x_block_combined.png",
        caption: "Figure 4: Custom 6061-T6 aluminum 4-way X-Block manifold: 3D CAD model (left) and ANSI engineering part drawing (right) detailing multi-port 6mm and 7/16\" tapping specifications."
      }
    ],
    sections: [
      {
        title: "01. Design Requirements & Root-Cause Failure Analysis",
        subtitle: "Eliminating bubble traps and driver cockpit interference from previous designs",
        content: "The primary function of the brake lines is to transmit hydraulic fluid pressure from the tandem master cylinders to the brake calipers. Under pedal application, hydraulic pressure displaces caliper pistons against the brake rotors to decelerate the vehicle. In previous car iterations, routing suffered from a critical failure mode: the front line arched down one side and then climbed up and over to the opposite side, creating a high-elevation bump. Any entrained air migrated to this peak, preventing a complete bleed and causing a dangerously soft pedal. Furthermore, the previous rear T-block faced downward near the front cockpit, obstructing driver egress and complicating pit-lane servicing.",
        bulletPoints: [
          "Mandated non-plastic, high-durability metal braided lines with protective outer coating to prevent tearing, rock strike puncture, and off-road trail abrasion.",
          "Maintained strict routing boundary constraints: lines must never fall below exposed undercarriage terrain clearance zones and must be securely fastened to chassis tubes.",
          "Engineered line slack to ensure tubing is never in tension across full suspension rebound, bump travel, and maximum steering lock.",
          "Re-architected front routing to travel cleanly down near the brake pedal to the X-block and branch outward along the upper suspension links, permanently eliminating the high-point air trap."
        ],
        callout: {
          type: "spec",
          title: "Core Design Constraints & Objectives",
          text: "• Tubing: Durable braided metal with protective outer coating (no plastic lines)\n• Routing Rule: Eliminate elevation humps to avoid air bubble traps\n• Clearance: Zero undercarriage drop below terrain-exposed frame; zero tension under suspension travel\n• Packaging: Relocate blocks to protect driver ingress/egress and optimize pit maintenance"
        }
      },
      {
        title: "02. CNC Tormach Machining & CAM Toolpathing for Distribution Blocks",
        subtitle: "Multi-setup milling, precision tapping, and hermetic copper crush washer sealing",
        content: "To distribute hydraulic pressure from the tandem master cylinders to the corner calipers and pressure transducers, custom X-junction and T-junction blocks were manufactured in Cornell's machine shop. Both manifolds were machined from solid 6061 aluminum billet stock using CAM programming and a CNC Tormach mill: first facing and squaring raw stock to rectangular bounds, followed by multi-setup precision drilling and thread-tapping multiple 6mm ports for brake lines and a 7/16\" port for the inline hydraulic pressure transducer.",
        bulletPoints: [
          "Executed multi-setup CAM operations on the CNC Tormach to machine each block slide face flat, guaranteeing a hermetic, leak-proof hydraulic seal with copper crush washers under dynamic braking pressures.",
          "Programmed final 2D adaptive pocketing operations to remove non-structural material, achieving significant weight savings while maintaining full thread integrity.",
          "Fabricated two complete sets of newly machined X and T blocks as competition hot spares for immediate trackside swap capability.",
          "Prepared custom line lengths: Masters-to-X (17 in), X-to-Longer Side (35 in), X-to-Shorter Side (26 in), Masters-to-T (38 in), and T-to-Rear Caliper (50 in)."
        ]
      },
      {
        title: "03. Chassis Routing, Caliper Placement & Fluid Bleed Testing",
        subtitle: "Under-chassis packaging, top-mounted calipers, and vacuum syringe validation",
        content: "Packaging was refined across both ends of the vehicle. For the rear circuit, the T-block was moved farther back closer to the driver's seat and mounted on its side rather than pointing downward, resolving cockpit interference. Tubing was routed underneath along transverse frame cross-tubes before connecting to the rear caliper. Outboard calipers were repositioned to the top of the rotor mounts, drastically reducing line displacement during steering movements and permitting tighter, snag-free chassis attachment.",
        bulletPoints: [
          "Validation Procedure: Filled and bled the system using a vacuum syringe at the calipers to draw entrained air and brake fluid through the circuits, followed by dynamic pedal actuation to measure caliper piston displacement.",
          "Empirical Results: Discovered virtually zero air bubbles in the front lines and minimal micro-bubbles in the rear circuit, confirming the success of the new non-inverted routing path.",
          "Inspection Integrity: Verified zero fluid leakage across all 6mm fittings and pressure sensor ports; confirmed lines withstand dynamic braking cycles with zero damage or tension.",
          "Future Iterations: Identified next steps including sourcing ultra-compact pressure transducers and CNC machining custom banjo bolts to reduce assembly costs and prevent fitting fragility."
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
    summary: "Constructed and tested a multi-stage high-voltage pulse amplifier system for a molecular nitrogen laser, integrating a 555-timer astable pulse generator, SCR fast electronic switch, 1:4 pulse transformer, and a Hydrogen Thyratron gas switch to achieve nanosecond-scale stimulated ultraviolet emission at 337.1 nm.",
    heroImage: "/images/laser/pulse_amplifier_box.jpeg",
    images: [
      {
        url: "/images/laser/pulse_amplifier_box.jpeg",
        caption: "Figure 1: Custom pulse amplifier hardware chassis and electronic enclosure constructed in the laboratory, housing the high-voltage pulse-forming circuitry, step-up transformer, and trigger output lines."
      },
      {
        url: "/images/laser/pulse_amplifier_circuit_diagram.png",
        caption: "Figure 2: Complete electrical schematic and timing architecture for the pulse amplifier and discharge circuit, detailing the 555 astable oscillator, 2N4443 SCR gating stage, 1:4 pulse transformer, and spark-gap/thyratron excitation stage."
      },
      {
        url: "/images/laser/experimental_plots_combined.png",
        caption: "Figure 3: Combined experimental verification plots: (A) Photodiode output voltage vs. high-voltage power supply establishing lasing threshold at Vth ≈ 10.5 kV and saturation at ~13.5 kV; (B) Laser output vs. nitrogen cavity pressure identifying optimal 15–50 Torr regime; and (C) Speed of light time-delay transit measurement (m = 0.0396 ns/cm)."
      },
      {
        url: "/images/laser/nitrogen-laser-apparatus.jpg",
        caption: "Figure 4: Molecular nitrogen laser laboratory apparatus in Dr. J. Velazquez's Cornell laboratory, showing the high-voltage chassis, thyratron housing, and ultraviolet discharge chamber."
      }
    ],
    has3dModel: false,
    tags: ["AEP 1100", "Optoelectronics", "Pulsed Power", "Thyratron", "High Voltage", "Fast Switching"],
    specs: [
      { label: "Laser Wavelength", value: "337.1 nm (Ultraviolet C-band)" },
      { label: "Measured Pulse Duration", value: "18.1 nanoseconds (Oscilloscope Verified)" },
      { label: "Lasing Threshold Voltage", value: "Vth ≈ 10.5 ± 0.3 kV" },
      { label: "Saturation Voltage", value: "Vsat ≈ 13.5 ± 0.5 kV" },
      { label: "Trigger Pulse Output", value: "1,600 V Sharp Spike (Stepped up from 400 VDC)" },
      { label: "Timing Pulse Generator", value: "555 Timer in Astable Mode (~3 Hz Repetition Rate, 18 V Amplitude)" },
      { label: "Primary Gas Switch", value: "Hydrogen Thyratron with Heater & Reservoir Circuits" },
      { label: "Laser Cavity Length", value: "L = 72.5 ± 0.5 cm (~300 Electrode Pairs)" },
    ],
    sections: [
      {
        title: "01. Physics Principle: Population Inversion in Molecular Nitrogen",
        subtitle: "Why ultra-fast excitation circuitry is mandatory for 337.1 nm lasing",
        content: "A molecular nitrogen laser operates on the second positive band transition (C³Πᵤ → B³Π_g) emitting in the ultraviolet at 337.1 nm. The radiative lifetime of the excited C-state is approximately 40 ns, but the lower B-state lifetime is ~10 microseconds. Because the lower state empties much more slowly than the upper state fills, population inversion is self-terminating: the electrical discharge pulse must dump thousands of volts into the nitrogen gas in mere nanoseconds before stimulated emission ceases.",
        bulletPoints: [
          "Measured laser cavity length: L = 72.5 ± 0.5 cm, giving an intracavity light round-trip time of 4.83 ± 0.03 ns.",
          "Low reflectivity quartz exit window (R ≈ 0.08) confirms the laser operates in a superradiant, high-gain regime where light needs only 1-2 passes through the excited medium."
        ]
      },
      {
        title: "02. Three-Stage Circuit Architecture",
        subtitle: "From a 555 astable timer to a 1,600V thyratron trigger pulse",
        content: "The complete laser system comprises three carefully synchronized hardware subsystems:",
        bulletPoints: [
          "Pulse Generator: Stepped-down 120 VAC to 12 VAC, rectified and smoothed to 18 VDC. Configured a 555 timer in astable mode with a 2.2 µF capacitor and 100 kΩ / 16 kΩ resistor network to produce a steady 3 Hz, 18 V trigger pulse train via BNC output.",
          "Pulse Amplifier (Low-Voltage Input): An SCR (Silicon Controlled Rectifier) fast electronic switch receives the 18 V pulse at Pin G, closing the conduction path to trigger discharge.",
          "Pulse Amplifier (High-Voltage Conversion): 110 VAC stepped up to 270 VAC via transformer, rectified by a diode network and smoothed to ~400 VDC. A 20 kΩ 5W resistor charges a 1.0 µF capacitor, which dumps rapidly through a 1:4 pulse transformer upon SCR closure to produce a sharp 1,600 V trigger pulse with a clean negative trailing edge."
        ]
      },
      {
        title: "03. Chassis Discharge & Hydrogen Thyratron Switching",
        subtitle: "Dumping parallel storage capacitors across 300 electrode pairs",
        content: "The 1,600 V pulse from the pulse amplifier arrives at the grid of the Hydrogen Thyratron within the main chassis. The thyratron utilizes a cathode heater and a titanium hydride reservoir to maintain an optimal low-pressure hydrogen plasma environment. Upon grid trigger, the thyratron becomes fully conductive, rapidly transferring energy from ten parallel storage capacitors (C₁) into four peaking capacitors (C₂) across bandsaw blade electrodes containing ~300 electrode pairs inside the gas tube.",
        bulletPoints: [
          "Lasing Threshold: Light first appeared at 10.0 kV (spontaneous emission) and focused into a sharp, coherent beam at 11.0 kV (stimulated emission). Measured lasing threshold Vth = 10.5 ± 0.3 kV.",
          "Saturation Voltage: Output power plateaued at Vsat = 13.5 ± 0.5 kV as all available nitrogen molecules reached the excited state.",
          "Gas Pressure Dynamics: Optimal lasing output was recorded between 15 Torr and 50 Torr. At low pressures (<15 Torr), too few collisions occur; at high pressures (>50 Torr), excess collisions prematurely de-excite the upper lasing state."
        ],
        callout: {
          type: "formula",
          title: "Experimental Timing Results (AEP 1100 Lab)",
          text: "t_{round-trip} = \\frac{2L}{c} = 4.83 \\pm 0.03\\text{ ns} \\quad | \\quad \\tau_{pulse} = 18.1\\text{ ns} \\quad | \\quad V_{threshold} = 10.5 \\pm 0.3\\text{ kV}"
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
    summary: "Took part in mechanical design, physical build, and autonomous C++ programming for competition robots over four seasons, earning 51 awards including CT State Champion and VEX World Championship Finalist.",
    has3dModel: false,
    tags: ["Robotics", "C++", "CAD Modeling", "Mechanism Design", "51 Awards", "Odometry"],
    specs: [
      { label: "Competition Honors", value: "51 Awards • World Finalist (Top 0.5% Worldwide)" },
      { label: "Major Titles", value: "CT State Champion • WAVE@WPI Champion • Spirit Division Champion" },
      { label: "Drivetrain", value: "High-Torque 6-Motor All-Omni Wheel Base" },
      { label: "Autonomous Tracking", value: "Three-Wheel Odometry + Closed-Loop PID" },
      { label: "Programming", value: "C++ (VS Code / PROS Kernel)" },
      { label: "Cycle Speed", value: "Sub-2.0s Scoring Cycle with Pneumatic Indexing" },
    ],
    sections: [
      {
        title: "01. Competition Engineering & Design Rigor",
        subtitle: "Managing design iterations from hand-drawn schematics to high-performance hardware",
        content: "Contributed to the mechanical design and physical assembly of multiple generations of competition robots. Every mechanism was developed through rigorous hand-drawn engineering sketches, CAD modeling, and continuous testing to comply with strict VEX volumetric size boxes and pneumatic rules.",
        bulletPoints: [
          "Designed multi-stage intake rollers with custom polyurethane gearing for rapid object acquisition.",
          "Engineered pneumatic indexers with pressure regulators to maximize piston actuations per air tank charge.",
          "Maintained meticulous engineering design notebooks documenting mechanical iterations, failure modes, and match strategies."
        ]
      },
      {
        title: "02. Autonomous Pathing & Control Systems",
        subtitle: "Custom C++ routines with three-wheel odometry and PID tracking",
        content: "Programmed 15-second autonomous routines in C++ executing multi-step scoring tasks without human driver intervention. Developed a custom tracking algorithm utilizing unpowered tracking wheels equipped with optical quadrature encoders to compute global robot position (X, Y, Theta) in real-time.",
        bulletPoints: [
          "Implemented closed-loop PID control loops for drive motor velocity and heading corrections.",
          "Optimized motion profiles using trapezoidal velocity curves to prevent wheel slippage on competition foam tiles."
        ]
      }
    ]
  }
];
