import { ARM, CART, CPP, FPGA, GH, HEX, K1, KUKA, LIDAR, MEGA, RELAY, XEM } from "@/content/repos";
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
}

const humanoid = "/projects/k1-navila-research/";
const labs = "/projects/embedded-hardware-systems/";

export const mainProjects: ProjectRow[] = [
  {
    name: "Control software for a robot arm",
    page: "/projects/rebot-crack-inspection/",
    stack: "Python, CAN bus. 2026",
    does: "One program plans, another commands seven motors 200 times a second and checks every command first. Finds a 3D-printed crack with a wrist camera, maps it and traces it.",
    results: [
      ["7 of 9", "full find, map and trace runs"],
      ["17 to 18 ms at p99", "loop period over whole crack runs on 18 November, against a 5 ms target; 5.2 ms while moving, slower in long holds"],
    ],
    code: { label: "GitHub", href: ARM },
  },
  {
    name: "Benchmark pipeline",
    page: `${humanoid}#benchmark`,
    stack: "Python, PyTorch, Isaac Lab. 2026",
    does: "Runs a pretrained navigation model through 1,077 episodes on a simulated humanoid. I found bugs in my own evaluator that cut early episodes short.",
    results: [
      ["18.3%", "success in simulation, from under 1%, after fixes and a retrained walking policy; published results on this benchmark run from 24.4% to 50.2%"],
      ["33 of 300", "episodes changed outcome between two identical runs"],
    ],
    code: { label: "GitHub", href: K1 },
  },
  {
    name: "Robot to GPU relay",
    page: `${humanoid}#relay`,
    stack: "Python, TCP. 2026",
    does: "Sends a humanoid's camera frames to a workstation, where a pretrained model picks the next move, and sends the answer to the robot's built-in walker.",
    results: [
      ["about 350 ms", "per model call; the full path from camera to robot is not measured"],
      ["2 episodes", "live, with nobody driving; a demonstration, not scored"],
    ],
    code: { label: "GitHub", href: RELAY },
  },
  {
    name: "Cart finder",
    page: `${humanoid}#cart`,
    stack: "Python, ROS 2, YOLO-World. 2026",
    does: "Walks the same humanoid to a cart, stops about 1 m away and circles it to read a QR code.",
    results: [["about 25", "supervised live runs; no success rate claimed"]],
    code: { label: "GitHub", href: CART },
  },
  {
    name: "Six-legged robot firmware",
    page: "/projects/hexapod-nasa-challenge/",
    stack: "Arduino C, Python. 2025 to 2026. Led a team of four",
    does: "I extended an open-source firmware: one loop reads the sensors, takes commands and drives 18 servos. A separate gait simulator in Python has not driven the robot.",
    results: [["34 tests", "of the simulator, run in CI"]],
    code: { label: "GitHub", href: HEX },
  },
];

export const smallerProjects: ProjectRow[] = [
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
    name: "FPGA and chip design labs",
    page: `${labs}#fpga`,
    stack: "Verilog, SPICE. Coursework, 2025 to 2026",
    does: "An LCD driver, state machines and a serial link checked on an oscilloscope, on a Basys 3. An 8-bit ALU in SPICE (files not public).",
    results: [],
    code: { label: "GitHub", href: FPGA },
  },
  {
    name: "C++17 algorithms",
    stack: "C++. Coursework, 2025",
    does: "Seven small programs: union-find, Kruskal and Prim, topological sort, radix sort, Huffman coding, an optimal search tree and a maze.",
    results: [],
    code: { label: "GitHub", href: CPP },
  },
  {
    name: "Kinematics library",
    page: "/projects/kuka-kr6-kinematics/",
    stack: "Python. Course final, 2026",
    does: "Forward and inverse kinematics for an industrial arm, the main formulas checked against a second method. 39 tests run in CI.",
    results: [],
    code: { label: "GitHub", href: KUKA },
  },
  {
    name: "Two dead robot arms, and a hotspot detector",
    page: "/projects/legacy-robot-restoration-inspection/",
    stack: "Linux, ROS, Blender, YOLOv8. 2025",
    does: "Brought back two arms with no vendor support, one from a flat BIOS battery. Trained a thermal detector on rendered images; the check on real frames was qualitative.",
    results: [],
    code: { label: "Repair guide", href: `${GH}/Baxter-Troubleshooting` },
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
    name: "Point-cloud size and rotation",
    page: "/projects/clida-lidar-motion/",
    stack: "Python, Open3D. Team project, 2024",
    does: "My algorithms for an object's size, orientation and rotation rate. Tested on made-up boxes, not validated on real captures.",
    results: [],
    code: { label: "GitHub", href: LIDAR },
  },
  {
    name: "Radio station music database",
    page: "/projects/kdur-data-platform/",
    stack: "Power Apps, Neo4j. 2024 to 2025",
    does: "A music-library database for the college radio station, handed off before deployment.",
    results: [],
  },
];
