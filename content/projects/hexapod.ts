import type { Project } from "@/lib/types";
import { HEX } from "@/content/repos";

export const hexapod: Project = {
  slug: "hexapod-nasa-challenge",
  title: "Firmware for a six-legged robot",
  dateLabel: "October 2025 to April 2026",
  role: "Team lead, four people, paid. Advised by Dr. Charles Hakes at Fort Lewis College.",
  stack: "Arduino C on an ATmega2560; Python for the simulator.",
  summary:
    "One loop on a microcontroller reads the sensors, takes commands and drives 18 servos. I 3D-printed and assembled the robot, designed its electrical system, and designed the firmware on top of open-source walking code. I also built a separate gait simulator in Python.",
  code: [
    { label: "Repository", href: HEX },
    {
      label: "The main loop",
      href:
        `${HEX}/blob/76678a41af0d702bc6fd2e23c39e5d69fe26feee/firmware/hexapod_full/hexapod_full.ino#L276-L443`,
    },
    { label: "Simulator tests", href: `${HEX}/tree/main/sim/tests` },
  ],
  media: [
    {
      kind: "image",
      src: "/media/hexapod-sand.webp",
      srcSmall: "/media/hexapod-sand-800.webp",
      width: 1600,
      height: 1122,
      alt:
        "A six-legged robot with gray printed legs, blue feet and exposed wiring walking on sand, with a low course barrier behind it.",
      caption: "The hexapod on sand at Great Sand Dunes during the Colorado Robotics Challenge.",
    },
    {
      kind: "image",
      src: "/media/hexapod-field.webp",
      srcSmall: "/media/hexapod-field-800.webp",
      width: 1600,
      height: 1201,
      alt:
        "A six-legged robot with gray printed legs and blue feet standing on rippled sand, with its tracks in the foreground.",
      caption: "On rippled sand, with its tracks in front of it.",
    },
    {
      kind: "image",
      src: "/media/hexapod-rocks.webp",
      srcSmall: "/media/hexapod-rocks-800.webp",
      width: 1600,
      height: 1096,
      alt: "The six-legged robot among rocks on rough sand, with one leg lifted over a stone.",
      caption: "On rough ground with rocks.",
    },
    {
      kind: "image",
      src: "/media/hexapod-bench.webp",
      srcSmall: "/media/hexapod-bench-800.webp",
      width: 1600,
      height: 1215,
      alt: "The hexapod on a stand on a folding table, showing its wiring, controller board and servos.",
      caption: "On its stand at the field table: wiring, controller and servos.",
    },
    {
      kind: "video",
      src: "/media/hexapod-dance.mp4",
      seconds: 25,
      poster: "/media/hexapod-dance-poster.webp",
      width: 640,
      height: 360,
      alt: "The hexapod on a wood floor lifting its legs and swaying its body through a routine.",
      caption: "The hexapod running a dance routine on a wood floor.",
    },
    {
      kind: "image",
      src: "/media/hexapod-gaits-sim.webp",
      srcSmall: "/media/hexapod-gaits-sim-800.webp",
      width: 1650,
      height: 1125,
      alt: "Three gait diagrams, each with colored bars for six legs over ten seconds: wave, ripple and tripod.",
      caption:
        "Gait diagrams from the simulator for wave, ripple and tripod gaits. The target phase offsets are designed: the drive frequency blends a wave pattern into a tripod pattern, and ripple is the blend in between.",
    },
  ],
  story: [
    {
      id: "context",
      heading: "The robot",
      body: [
        "We built it for the 2026 Colorado Robotics Challenge, presented by NASA's Colorado Space Grant Consortium and held on 11 April at Great Sand Dunes National Park. The chassis and the original gamepad firmware are an open-source design by Mark W. I 3D-printed all the parts, assembled the robot and designed its electrical system.",
        "Mark W's code gave us walking and inverse kinematics. The rest of the firmware is ours: the command input, the state machine, heading hold, bump avoidance and the gyro calibration.",
      ],
    },
    {
      id: "loop",
      heading: "The main loop",
      body: [
        "After startup the firmware never calls delay(). Each frame it reads the motion sensor (IMU), the command pins and two bump switches, computes the joint angles for six legs and writes 18 servos.",
        "Three pins carry a 3-bit command and a fourth confirms it. A state machine then runs one of eight behaviors. In the walk, a new press on a bump switch makes the robot back up, turn, walk on and steer back to its original heading. Bumps during that move are ignored.",
        "If the IMU does not answer at startup, the firmware reports it over the serial port and the robot walks without heading hold. That check runs only at startup.",
        "In field tests the heading drifted, because the gyro reads a small rate even at rest. The firmware now averages the gyro for one second at startup and subtracts the result.",
      ],
      links: [
        {
          label: "Loop, sensing and bump logic",
          href:
            `${HEX}/blob/76678a41af0d702bc6fd2e23c39e5d69fe26feee/firmware/hexapod_full/hexapod_full.ino#L276-L443`,
        },
      ],
    },
    {
      id: "simulator",
      heading: "The gait simulator",
      body: [
        "This is a separate Python program. Six coupled oscillators, one per leg, lock into step from random starting positions and produce wave, ripple and tripod gaits (a central pattern generator, or CPG). It runs in simulation only and has never driven the robot. The robot walks under the Arduino firmware above.",
        "The simulator has 34 tests that run in CI. They check that the legs lock into step, recover after a disturbance, and that the leg math agrees with itself in both directions. They do not cover the robot's firmware.",
      ],
      links: [
        { label: "Oscillator model", href: `${HEX}/blob/main/sim/hexapod_cpg/cpg.py` },
        { label: "Tests", href: `${HEX}/tree/main/sim/tests` },
      ],
    },
  ],
  results: [
    {
      label: "Behaviors selected by the firmware's state machine",
      value: "8",
      detail:
        "Three input pins carry a 3-bit command and a fourth confirms it. A state machine then runs the chosen behavior, replacing the original gamepad control. The eight are idle, a forward walk with heading hold and bump avoidance, and six scripted routines: wave, dance, body pump, twist, stomp and a full routine. Only the walk uses sensor feedback.",
      where: "hardware",
      source: { label: "Firmware", href: `${HEX}/tree/main/firmware` },
    },
    {
      label: "Gait model in simulation",
      value: "3 gaits",
      detail:
        "Tripod, wave and ripple from one coupled-oscillator network, in an open-source Python simulator with 34 tests run in CI. The target phase offsets are designed; the coupling makes the legs lock onto them from random starting phases. It has not run on the robot.",
      where: "simulation",
      source: { label: "Oscillator model", href: `${HEX}/blob/main/sim/hexapod_cpg/cpg.py` },
      source2: { label: "Tests", href: `${HEX}/tree/main/sim/tests` },
    },
  ],
  limits: [
    "No competition result is claimed.",
    "The robot's firmware walks a tripod gait and has no oscillator code. The original gamepad firmware, kept in the repository unchanged, has tripod, wave, ripple and tetrapod gaits as fixed step sequences. The Python model is a kinematic simulation with no dynamics or contact.",
    "The firmware has no automated tests, and no field logs are kept in the repository.",
    "The simulator's figures and animations are simulation output, not robot footage.",
  ],
  credit: [
    "A four-person team; I was the team lead, and the role was paid. Advisor: Dr. Charles Hakes.",
    "The 3D-printed chassis design and the original gamepad firmware are Mark W's open-source hexapod. Our firmware starts from his.",
    "Field photos courtesy of Fort Lewis College, used with permission.",
  ],
  seoDescription:
    "Arduino firmware for an 18-servo six-legged robot: one loop for sensing, commands and motion, a state machine with bump avoidance, and a Python gait simulator with 34 tests in CI.",
};
