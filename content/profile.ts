import type { ExperienceItem, HeadlineResult, SkillGroup } from "@/lib/types";

/**
 * Who I am, in the wording of my resume. Every number here also appears,
 * with its conditions, on the project page it links to.
 */
export const profile = {
  name: "Jangara Bliss",
  location: "Durango, Colorado",

  /** First screen: who. */
  who: "Computer engineering senior at Fort Lewis College. Incoming MSE in Robotics student at the University of Pennsylvania, starting Fall 2027.",
  /** First screen: what. */
  what: "I work on robot learning and control for real robots, and on the embedded and hardware layer under them.",
  /** What has and has not left simulation. Shown with `what` on the first screen. */
  whatSoFar:
    "So far, my control and embedded work has run on a real arm and hexapod, and a pretrained model I deployed has run on a real humanoid. The policies I have trained have not yet worked outside simulation.",
  /** First screen: availability. */
  availability: "Looking for a Summer 2027 internship. Available from May 6, 2027.",

  bio: [
    "I am a computer engineering senior at Fort Lewis College in Durango, Colorado, with minors in mathematics and business administration. I graduate in May 2027 and start the MSE in Robotics at the University of Pennsylvania that fall.",
    "My senior design project is a robot arm that finds a 3D-printed crack with its wrist depth camera, maps it in 3D and traces it. I brought up its seven motors over CAN, built its 200 Hz control loop, and fit gravity and friction models to its logs. With the friction model, encoder-based tracking error on the crack trace averaged 2.0 mm rms over nine traces, against 4.8 mm over three with the earlier feed-forward.",
    "Before that I spent a summer of full-time research on a Booster K1 humanoid. I ran the pretrained NaVILA navigation model live on the real robot through a relay I built, trained a reinforcement-learning walking policy for it in simulation (PPO, Isaac Lab), and measured how well one simulated benchmark result repeats from run to run. My trained policy has not yet worked outside simulation.",
    "Under the robots is the hardware layer: FPGA logic in Verilog, CMOS design in SPICE, register-level C on an ATmega2560, and a board of my own that I designed, assembled and programmed.",
  ],

  /** Direction, kept apart from results. */
  direction:
    "At Penn I want to go deep on robot learning: reinforcement and imitation learning for controllers that transfer from simulation to real machines, built on dynamics, control and estimation.",
  /** About page only. */
  longerAim: "The longer aim: making robots more general and adaptable.",

  education: [
    {
      school: "University of Pennsylvania",
      detail: "MSE in Robotics (incoming, Fall 2027)",
    },
    {
      school: "Fort Lewis College",
      detail:
        "B.S. Computer Engineering, expected May 2027. Minors in Mathematics and Business Administration. GPA 3.65 cumulative, 3.80 upper-division. Dean's List (2026).",
    },
  ],

  coursework:
    "Microcontrollers (A), Embedded Devices (A; FPGA design), Digital VLSI Design (A), Intro to Robotics (A), Statistics (A), Systems & Control, Digital Signal Processing, Data Structures & Algorithms, Analog Electronics (in progress).",

  honors: [
    "2nd Place, Fort Lewis College Physics & Engineering Symposium (2025). The highest-placing solo project.",
    "Katz School of Business Leadership Award, Fort Lewis College (2024).",
    "Selected for the Goldman Sachs Emerging Leaders Series (2024).",
    "Dean's List (2026).",
  ],

  leadership: [
    "Co-Founder and President, Entrepreneurial Ventures Association (2023 to 2024). Led an eight-person executive team to New Registered Student Organization of the Year, ran a pitch competition allocating $1,500 in micro-grants, and helped bring NASA's Technology Transfer University (T2U) program to campus.",
    "Student Representative, Strategic Implementation Committee, Fort Lewis College (2025 to 2026). One of four students working with the college president, trustees and deans on the 2025 to 2030 Strategic Plan.",
    "STEM Tutor, Fort Lewis College (2024 to 2025). Tutored math, physics and programming.",
  ],
} as const;

/** The three results on the first screen. Real hardware first. */
export const headlineResults: HeadlineResult[] = [
  {
    value: "2.0 mm rms",
    text: "Encoder-based tracking error on a real robot arm as it traced a 3D-printed crack, averaged over nine runs with a friction model I fit. My earlier feed-forward, with a flat friction term, gave 4.8 mm over three. This is joint tracking, not distance from the crack.",
    where: "hardware",
    href: "/projects/rebot-crack-inspection/",
  },
  {
    value: "200 Hz",
    text: "Host loop I built for the same arm: it streams each of the seven motors its setpoint, gains and feed-forward torque over CAN, and each motor's driver closes the position loop. Median period 5.000 ms. Worst cycles: 13 to 17 ms in runs without a chain of segments, up to 40.6 ms in chained runs.",
    where: "hardware",
    href: "/projects/rebot-crack-inspection/",
  },
  {
    value: "18.3%",
    text: "Simulated navigation benchmark on a Booster K1 humanoid: the pretrained NaVILA vision-language model steering a walking policy I trained. 197 of 1,077 episodes succeeded (95% CI 16.1 to 20.7%). The published result for the H1 humanoid, also with a blind (proprioception-only) walking policy, is 24.4%.",
    where: "simulation",
    href: "/projects/k1-navila-research/",
  },
];

export const experience: ExperienceItem[] = [
  {
    title: "Senior Design: Bridge Crack-Inspection Robot Arm",
    organization: "Fort Lewis College. Advisor: Dr. Yiyan Li.",
    dateLabel: "Sep 2026 to present",
    summary:
      "Brought up seven motors over CAN and built a 200 Hz control loop. Built the Jacobian, damped-least-squares IK and a minimum-jerk planner. The arm runs the full inspection on a 3D-printed crack with a wrist depth camera. A friction model I fit held encoder-based tracking error at 2.0 mm rms over nine traces, against 4.8 mm over three with the earlier feed-forward.",
    href: "/projects/rebot-crack-inspection/",
  },
  {
    title: "Research Assistant, Humanoid Robot Intelligence",
    organization: "Fort Lewis College. Advisor: Dr. Yiyan Li. Full-time, solo project.",
    dateLabel: "May to Aug 2026",
    summary:
      "Deployed the pretrained NaVILA model on a Booster K1 humanoid: my relay drove Booster's built-in walker from natural-language commands with zero teleoperation. Trained a 50 Hz reinforcement-learning walking policy in simulation (PPO, Isaac Lab), which has not yet worked outside simulation. Fixed errors in my evaluation pipeline and retrained the policy, which took benchmark success from under 1% to 18.3% of 1,077 simulated episodes, and ran a preregistered 2,400-episode ablation.",
    href: "/projects/k1-navila-research/",
  },
  {
    title: "Team Lead, Colorado Robotics Challenge",
    organization: "Presented by NASA's Colorado Space Grant Consortium. Advisor: Dr. Charles Hakes. Four-person team.",
    dateLabel: "Oct 2025 to Apr 2026",
    summary:
      "Led a four-person team building an autonomous 18-DoF hexapod. Designed its electrical system, extended its C firmware with heading hold and bump avoidance, and built its coupled-oscillator gait generator, tested in simulation and then run on the robot.",
    href: "/projects/hexapod-nasa-challenge/",
  },
  {
    title: "Research Assistant, Computer Vision & Robotics",
    organization: "Fort Lewis College. Advisor: Dr. Kevin Wedeward. Solo project.",
    dateLabel: "May to Sep 2025",
    summary:
      "Trained a YOLOv8 thermal hotspot detector for solar panels on synthetic data from a Blender pipeline I built; with Baxter holding the thermal camera, it flagged an induced hotspot on every saved frame (qualitative). Revived two Rethink Robotics arms, a Sawyer and a Baxter, with no vendor support.",
    href: "/projects/legacy-robot-restoration-inspection/",
  },
  {
    title: "Research Assistant, AI & Data",
    organization: "Fort Lewis College. Advisor: Dr. Matthew Welz. Part-time, solo project.",
    dateLabel: "Aug 2024 to Oct 2025",
    summary:
      "Built a Power Apps music-library database with the college radio station, designed for 60+ daily users, and prototyped LLM agents that query a Neo4j graph.",
    href: "/projects/kdur-data-platform/",
  },
];

/** Skill groups in the wording of my resume. */
export const skills: SkillGroup[] = [
  {
    title: "Machine learning and vision",
    items:
      "PyTorch, computer vision (YOLOv8, YOLO-World, OpenCV), vision-language model deployment, reinforcement learning (PPO, Isaac Lab), Blender synthetic data, statistics; familiar with scikit-learn and TensorFlow",
  },
  {
    title: "Embedded and hardware",
    items:
      "Embedded C firmware and drivers (GPIO, PWM, ADC, timers, ISRs; UART, SPI, I2C, CAN), board bring-up, schematic capture, PCB layout, digital logic (Verilog, Vivado), SPICE, Cadence Virtuoso, oscilloscope, logic analyzer",
  },
  {
    title: "Robotics and control",
    items:
      "ROS 1 and ROS 2, MoveIt, MuJoCo, kinematics (Jacobian, IK), trajectory planning, PD plus feed-forward control",
  },
  {
    title: "Programming",
    items: "Python (NumPy), C, C++, Verilog, PicoBlaze assembly, basic Swift; Linux, Git",
  },
  {
    title: "Languages",
    items: "English; Spanish (conversational)",
  },
];
