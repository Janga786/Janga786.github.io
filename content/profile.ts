import type { ExperienceItem, SkillGroup } from "@/lib/types";

/** The one place for the role and season I am looking for. Every page and link preview reads it from here. */
export const internship = {
  short: "Summer 2027 internship",
  role: "Summer 2027 internship in machine learning, perception or software engineering",
  dates: "Available mid-May to mid-August 2027",
} as const;
export const availability = `Looking for a ${internship.role}. ${internship.dates}.`;

/** Courses and grades, in the order the site lists them. */
export const courseList: [name: string, grade: string][] = [
  ["Data Structures and Algorithms", "A-"],
  ["Advanced Algorithms and Data Structures", "A-"],
  ["Engineering Statistics", "A"],
  ["Intro to Robotics", "A"],
  ["Object-Oriented Programming with C++", "A"],
  ["Computer Organization and Architecture", "A-"],
  ["Microcontrollers", "A"],
  ["Embedded Devices: FPGA Design", "A"],
  ["Digital VLSI Design", "A"],
  ["Analog Electronics", "A"],
  ["Discrete Mathematics", "A-"],
];

/** Who I am, in the wording of my resume. */
export const profile = {
  name: "Jangara Bliss",
  title: "Robotics engineer",
  line: "Robotics engineer and computer engineering senior. I build perception and machine learning software for robots.",

  bio: [
    "I'm a robotics engineer and a computer engineering senior at Fort Lewis College in Durango, Colorado. I graduate in May 2027 and start the MSE in Robotics at the University of Pennsylvania that fall.",
    "Most of the software I build helps robots see and move. My senior design project is a robot arm that finds a 3D-printed crack with its wrist camera, maps it in 3D and traces it. I built the perception around a public crack model, the planner, and the Python loop that commands seven motors 200 times a second.",
    "In summer 2026 I worked full-time on a humanoid robot. I built the relay that let a pretrained vision-language model steer it from a GPU workstation. In simulation I trained a walking policy with reinforcement learning, and ran it under the same model through 1,077 benchmark episodes. The policy has not yet worked outside simulation.",
    "The summer before, I trained a detector for hot spots on solar panels with thermal images I rendered in Blender, and got two unsupported robot arms running again.",
    "Closer to the hardware, I have worked in register-level C on an ATmega2560 and in Verilog on an FPGA, and I designed, assembled and programmed a microcontroller board of my own.",
  ],

  education: [
    {
      school: "University of Pennsylvania",
      detail: "MSE in Robotics, incoming, Fall 2027. Expected May 2029.",
    },
    {
      school: "Fort Lewis College",
      detail:
        "B.S. Computer Engineering, expected May 2027. Minors in Mathematics and Business Administration. GPA 3.67 cumulative, 3.80 upper-division. Dean's List (2026).",
    },
  ],

  courses: courseList.map(([name, grade]) => name + " (" + grade + ")").join(", ") + ".",

  honors: [
    "2nd Place, Fort Lewis College Physics & Engineering Symposium (2025). The highest-placing solo project.",
    "Katz School of Business Leadership Award, Fort Lewis College (2024).",
    "Selected for the Goldman Sachs Emerging Leaders Series (2024).",
    "Dean's List (2026).",
    "Undergraduate research supply grant, $1,000, for the crack-following robot arm (2026 to 2027), and a $500 travel grant (2026), Fort Lewis College.",
  ],

  leadership: [
    "Co-Founder and President, Entrepreneurial Ventures Association (2023 to 2024). Led an eight-person executive team to New Registered Student Organization of the Year, ran a pitch competition allocating $1,500 in micro-grants, and helped bring NASA's Technology Transfer University (T2U) program to campus.",
    "Student Representative, Strategic Implementation Committee, Fort Lewis College (2025 to 2026). One of four students working with the college president, trustees and deans on the 2025 to 2030 Strategic Plan.",
    "STEM Tutor, Fort Lewis College (2024 to present, with short breaks). Tutors math, physics and programming.",
  ],
} as const;

export const experience: ExperienceItem[] = [
  {
    title: "Senior design, robot arm",
    organization: "Fort Lewis College, advised by Dr. Yiyan Li",
    dateLabel: "Sep 2026 to present",
    short: "Perception, control software, motor bring-up and all testing for one arm.",
    summary:
      "The arm finds, maps and traces a 3D-printed crack with a wrist depth camera in 7 of 9 full runs. Built the filter that decides which marks are a crack, and a test that scores the detected line against a plate of known shape: 0.45 mm mean error on 12 real frames. Assembled the arm from a kit, brought up its seven motors over CAN and built the 200 Hz Python loop that commands them, the arm's inverse kinematics, and a guard that checks every command.",
    href: "/projects/rebot-crack-inspection/",
  },
  {
    title: "Research assistant, humanoid robot",
    organization: "Fort Lewis College, advised by Dr. Yiyan Li. Full-time, paid, solo project",
    dateLabel: "May to Aug 2026",
    short: "A pretrained model on the live robot, a trained walking policy, and the benchmark that tested both in simulation.",
    summary:
      "Built a relay that let the pretrained NaVILA model steer a Booster K1 humanoid's built-in walker from natural-language commands, with nobody driving. Ran all 1,077 episodes of a simulated navigation benchmark, found errors in my own evaluation setup, and took success from under 1% to 18.3% with pipeline fixes and a retrained walking policy. That policy has not yet worked outside simulation. Built a ROS 2 stack that walks the robot to a cart and circles it to read a QR code.",
    href: "/projects/k1-navila-research/",
  },
  {
    title: "Team lead, Colorado Robotics Challenge",
    organization: "Presented by NASA's Colorado Space Grant Consortium. Advised by Dr. Charles Hakes. Paid, team of four",
    dateLabel: "Oct 2025 to Apr 2026",
    short: "Build, firmware and electrical system of a six-legged robot.",
    summary:
      "Led a four-person team building an autonomous six-legged robot with 18 servos. 3D-printed and assembled it, designed its electrical system, and built its firmware on open-source walking code: a state machine, heading hold and bump avoidance. Built a separate gait simulator in Python, open source with 34 tests in CI. It has not driven the robot.",
    href: "/projects/hexapod-nasa-challenge/",
  },
  {
    title: "Research assistant, computer vision and robotics",
    organization: "Fort Lewis College, advised by Dr. Kevin Wedeward. Paid, solo project",
    dateLabel: "May to Aug 2025",
    short: "Two dead robot arms brought back; a detector trained on rendered images.",
    summary:
      "Got two Rethink Robotics arms running again with no vendor support. Traced one boot failure to a dead CMOS battery that had reset the BIOS. Built a Blender pipeline that renders thermal images and trained a hotspot detector on them. The check on real frames was qualitative.",
    href: "/projects/legacy-robot-restoration-inspection/",
  },
  {
    title: "Research assistant, AI and data",
    organization: "Fort Lewis College, advised by Dr. Matthew Welz. Part-time, paid, solo project",
    dateLabel: "Aug 2024 to Oct 2025",
    short: "A music-library database for the college radio station.",
    summary:
      "Built a Power Apps music-library database with the college radio station, designed for 60+ daily users, and prototyped LLM agents that query a Neo4j graph.",
    href: "/projects/kdur-data-platform/",
  },
];

export const skills: SkillGroup[] = [
  { title: "Languages", items: "Python (NumPy, PyTorch), C, C++ and Verilog from coursework" },
  {
    title: "Machine learning and perception",
    items:
      "PyTorch, reinforcement learning (PPO in Isaac Lab), YOLOv8 and YOLO-World detection, segmentation with a pretrained nnU-Net, synthetic training images in Blender, depth cameras and point clouds (Open3D)",
  },
  { title: "Evaluation", items: "Scoring against ground truth, confidence intervals and bootstrap, repeat runs" },
  { title: "Robotics and tools", items: "ROS 2, Isaac Lab, MuJoCo, Linux, Git, Docker" },
  {
    title: "Embedded",
    items:
      "Register-level C drivers (GPIO, PWM, ADC, UART, SPI, timers, interrupts), CAN bus, board bring-up, oscilloscope, logic analyzer, FPGA (Vivado)",
  },
  { title: "Spoken", items: "English; Spanish (conversational)" },
];
