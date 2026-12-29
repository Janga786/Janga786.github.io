import { ARM, CART, CPP, FPGA, VLSI, GH, HEX, K1, KUKA, LIDAR, MEGA, RELAY, XEM } from "@/content/repos";
import type { NavItem } from "@/lib/types";

export interface ProjectRow {
  name: string;
  /** Project page, if there is one. */
  page?: string;
  stack: string;
  does: string;
  /** Measured or counted outcomes only. A row without one leaves this empty. */
  results: [value: string, what: string][];
  code?: NavItem;
  /** Thumbnail for the work page. The title beside it says what it is. */
  image?: string;
}

const armPage = "/projects/rebot-crack-inspection/";
const humanoid = "/projects/k1-navila-research/";
const labs = "/projects/embedded-hardware-systems/";

export const mainProjects: ProjectRow[] = [
  {
    name: "Crack detection for a robot arm",
    image: "/media/arm-wrist-loop-poster.webp",
    page: `${armPage}#perception`,
    stack: "Python, nnU-Net, depth camera. 2026",
    does: "Finds a crack in a wrist camera's image, rejects what only looks like one, and turns it into a 3D path that the arm traces. The crack model is public; I built what goes around it.",
    results: [
      ["0.45 mm", "mean error of the detected line in 12 real frames, with 86% of the main crack line found against a 90% target"],
      ["7 of 9", "full find, map and trace runs"],
    ],
    code: { label: "GitHub", href: ARM },
  },
  {
    name: "Walking policy and benchmark",
    image: "/media/k1-sim-red-box-800.webp",
    page: `${humanoid}#training`,
    stack: "Python, PyTorch, Isaac Lab. 2026",
    does: "I trained a humanoid's walking policy with reinforcement learning and ran it under a pretrained navigation model for 1,077 simulated episodes. I found bugs in my own evaluator that cut early episodes short.",
    results: [
      ["18.3%", "success in simulation, from under 1%, after fixes and a retrained walking policy; published results on this benchmark run from 24.4% to 50.2%"],
      ["33 of 300", "episodes changed outcome between two identical runs"],
    ],
    code: { label: "GitHub", href: K1 },
  },
  {
    name: "Vision-language model on a humanoid",
    image: "/media/k1-walk-to-volleyball-poster.webp",
    page: `${humanoid}#relay`,
    stack: "Python, TCP. 2026",
    does: "Sends the robot's camera frames to a GPU workstation, where a pretrained model picks the next move, and sends the answer to the robot's built-in walker.",
    results: [
      ["about 350 ms", "per model call; the full path from camera to robot is not measured"],
      ["2 episodes", "live, with nobody driving; a demonstration, not scored"],
    ],
    code: { label: "GitHub", href: RELAY },
  },
  {
    name: "Control software for the arm",
    image: "/media/arm-wrist-over-plate-800.webp",
    page: `${armPage}#processes`,
    stack: "Python, CAN bus. 2026",
    does: "One program plans, another commands seven motors 200 times a second and checks every command first.",
    results: [
      ["17 to 18 ms at p99", "loop period over whole crack runs on 18 November, against a 5 ms target; the slow part is long holds"],
      ["180,000", "random commands in the guard's tests"],
    ],
    code: { label: "GitHub", href: ARM },
  },
  {
    name: "Hotspot detector",
    image: "/media/baxter-over-panel-800.webp",
    page: "/projects/legacy-robot-restoration-inspection/",
    stack: "Python, YOLOv8, Blender. 2025",
    does: "Looks for overheated solar cells in thermal images. Trained on images I rendered in Blender.",
    results: [["one heated cell", "flagged in every saved frame; a check on real frames, not an accuracy figure"]],
  },
  {
    name: "Six-legged robot firmware",
    image: "/media/hexapod-sand-800.webp",
    page: "/projects/hexapod-nasa-challenge/",
    stack: "Arduino C, Python. 2025 to 2026. Led a team of four",
    does: "I printed and assembled the robot and designed its firmware on top of open-source walking code. One loop reads the sensors, takes commands and drives 18 servos. A separate gait simulator in Python has not driven the robot.",
    results: [["34 tests", "of the simulator, run in CI"]],
    code: { label: "GitHub", href: HEX },
  },
];

export const smallerProjects: ProjectRow[] = [
  {
    name: "Cart finder",
    page: `${humanoid}#cart`,
    stack: "Python, ROS 2, YOLO-World. 2026",
    does: "Walks the same humanoid to a cart, stops about 1 m away and circles it to read a QR code.",
    results: [["about 25", "supervised live runs; no success rate claimed"]],
    code: { label: "GitHub", href: CART },
  },
  {
    name: "xembench",
    page: "/projects/xembench/",
    stack: "Python, PyTorch, ManiSkill3. 2026",
    does: "A simulation benchmark for one control interface on two robot bodies. 6,550 evaluation episodes so far; every transfer test scored 0%, and the baselines are too weak to say why.",
    results: [],
    code: { label: "GitHub", href: XEM },
  },
  {
    name: "C++17 algorithms",
    stack: "C++. Coursework, 2025",
    does: "Seven small programs: union-find, Kruskal and Prim, topological sort, radix sort, Huffman coding, an optimal search tree and a maze.",
    results: [],
    code: { label: "GitHub", href: CPP },
  },
  {
    name: "Point-cloud size and rotation",
    page: "/projects/clida-lidar-motion/",
    stack: "Python, Open3D. Team project, 2024",
    does: "My algorithms for an object's size, orientation and rotation rate. Tested on made-up boxes, not validated on real captures.",
    results: [],
    code: { label: "GitHub", href: LIDAR },
  },
  {
    name: "Kinematics library",
    page: "/projects/kuka-kr6-kinematics/",
    stack: "Python. Course final, 2026",
    does: "Forward and inverse kinematics for an industrial arm, the main formulas checked against a second method. 48 tests run in CI.",
    results: [],
    code: { label: "GitHub", href: KUKA },
  },
  {
    name: "Register-level C labs",
    page: `${labs}#atmega`,
    stack: "C, ATmega2560. Coursework, 2025",
    does: "A sampler built on timer and ADC interrupts, and an infrared link with checksummed messages.",
    results: [],
    code: { label: "GitHub", href: MEGA },
  },
  {
    name: "My own microcontroller board",
    page: `${labs}#custom-board`,
    stack: "Autodesk EAGLE. Course project, 2025",
    does: "Schematic, two-layer layout, assembly and programming of an ATmega2560 board.",
    results: [],
    code: { label: "Design files", href: `${MEGA}/tree/main/custom-mega-pcb` },
  },
  {
    name: "Heart-rate monitor on an FPGA",
    page: `${labs}#heart-rate`,
    stack: "Verilog, PicoBlaze assembly. Course final, 2026",
    does: "Reads a finger sensor, works out beats per minute on a processor inside the FPGA, and draws the number and waveform on a small screen.",
    results: [],
    code: { label: "GitHub", href: `${FPGA}/tree/main/pmod-oled-system` },
  },
  {
    name: "8-bit ALU, drawn by hand",
    page: `${labs}#vlsi`,
    stack: "Electric VLSI, SPICE. Coursework, 2025",
    does: "A 438-transistor chip design, from single gates up to the full layout. It gave the right answer for all 200 inputs in a circuit simulation. It was never made.",
    results: [],
    code: { label: "GitHub", href: VLSI },
  },
  {
    name: "FPGA labs",
    page: `${labs}#fpga`,
    stack: "Verilog. Coursework, 2026",
    does: "An LCD driver, state machines and a serial link checked on an oscilloscope, on a Basys 3.",
    results: [],
    code: { label: "GitHub", href: FPGA },
  },
  {
    name: "Two dead robot arms",
    page: "/projects/legacy-robot-restoration-inspection/#revival",
    stack: "Linux, ROS, Docker. 2025",
    does: "Brought back two arms with no vendor support, one from a dead CMOS battery.",
    results: [],
    code: { label: "Repair guide", href: `${GH}/Baxter-Troubleshooting` },
  },
  {
    name: "Radio station music database",
    page: "/projects/kdur-data-platform/",
    stack: "Power Apps, Neo4j. 2024 to 2025",
    does: "A music-library database for the college radio station, handed off before deployment.",
    results: [],
  },
];
