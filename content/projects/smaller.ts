import type { Project } from "@/lib/types";
import { GH, KUKA, XEM, LIDAR } from "@/content/repos";

export const kinematics: Project = {
  slug: "kuka-kr6-kinematics",
  title: "Kinematics library for an industrial arm",
  dateLabel: "Spring 2026",
  role: "Final project for Intro to Robotics at Fort Lewis College, grade A. Later cleaned up into a package.",
  stack: "Python, NumPy, tests in CI.",
  summary:
    "A small Python package that works out where a KUKA KR 6 arm ends up for given joint angles, and which angles reach a given point. 39 tests, the main ones checking one method against another.",
  code: [
    { label: "Repository", href: KUKA },
    {
      label: "Jacobian test",
      href: `${KUKA}/blob/b1a16919ed44ae9f278e67f44fa786353eba096d/tests/test_jacobian.py#L17-L49`,
    },
    {
      label: "Inverse kinematics",
      href: `${KUKA}/blob/b1a16919ed44ae9f278e67f44fa786353eba096d/kr6_kinematics/ik.py#L89-L149`,
    },
  ],
  media: [
    {
      kind: "image",
      src: "/media/kuka-urdf-crosscheck.webp",
      srcSmall: "/media/kuka-urdf-crosscheck-800.webp",
      width: 1676,
      height: 810,
      alt:
        "Two 3D plots of the same arm pose: a stick figure from DH parameters on the left and a cylinder model from the URDF on the right.",
      caption: "The same pose drawn from the DH model (left) and from the generated URDF (right).",
    },
    {
      kind: "image",
      src: "/media/kuka-wrist-singularity.webp",
      width: 1120,
      height: 980,
      alt:
        "Two plots showing the smallest singular value of the Jacobian and the manipulability falling to zero as the fifth joint angle goes to zero.",
      caption:
        "Wrist singularity: the Jacobian's smallest singular value and the manipulability go to zero as the joint 5 angle goes to zero.",
    },
  ],
  story: [
    {
      id: "method",
      heading: "What it does and how it is checked",
      body: [
        "The package has forward kinematics, a closed-form inverse solution, the Jacobian (how joint speeds become tool speeds) and two kinds of trajectories, all from one table of the robot's published dimensions.",
        "The main formulas are checked against a second method. The Jacobian is compared with finite differences at random poses. The inverse solution is run forward again to see if it lands on the target. The model file it writes is loaded by another library and compared.",
        "Those checks share one table of dimensions, so a wrong length would pass most of them. The outside check is the reach on KUKA's data sheet, 0.901 m, matched within 5 mm.",
      ],
    },
  ],
  results: [
    {
      label: "Test suite",
      value: "39 tests",
      detail: "Run in CI on Linux and macOS across three Python versions.",
      where: "software",
      source: { label: "Tests", href: `${KUKA}/tree/main/tests` },
    },
    {
      label: "Wrist-center reach against the KUKA data sheet",
      value: "within 5 mm",
      detail: "At the zero pose, against the data-sheet reach of 0.901 m.",
      where: "software",
      source: { label: "Reach test", href: `${KUKA}/blob/main/tests/test_dh.py` },
    },
    {
      label: "URDF cross-check",
      value: "within 50 µm",
      detail:
        "A URDF generated from the same parameters must agree with the DH model's end-effector position at the ready pose. 50 µm is the test tolerance; the measured difference is about 2 µm. The URDF comes from my own parameters, so this checks the frame conventions and the export, not the geometry.",
      where: "software",
      source: { label: "URDF test", href: `${KUKA}/blob/main/tests/test_urdf.py` },
    },
    {
      label: "Jacobian: analytic vs finite differences",
      value: "tested",
      detail: "The analytic Jacobian is tested against central finite differences at random configurations.",
      where: "software",
      source: { label: "Jacobian test", href: `${KUKA}/blob/main/tests/test_jacobian.py` },
    },
  ],
  limits: [
    "A model and its tests. Nothing here ran on a physical KUKA.",
    "Only the two shoulder-front inverse-kinematics branches are verified to reach the target.",
    "It does not raise an error for a target the arm can't reach.",
  ],
  credit: [
    "Course project for Intro to Robotics at Fort Lewis College.",
  ],
  seoDescription:
    "A Python kinematics package for the KUKA KR 6 R900 sixx: forward and inverse kinematics, Jacobian and trajectories, with 39 tests run in CI.",
};

export const rethinkArms: Project = {
  slug: "legacy-robot-restoration-inspection",
  title: "A detector trained on rendered images, and two dead robot arms",
  dateLabel: "May to September 2025",
  role: "Solo project. Paid summer research at Fort Lewis College with Dr. Kevin Wedeward.",
  stack: "Python, YOLOv8, Blender, ROS 1 and ROS 2, Docker, Linux.",
  summary:
    "I trained a hotspot detector for solar panels on thermal images rendered in Blender, and checked it on real frames from a thermal camera held by a robot arm. First I had to get that robot running again: its maker had gone bankrupt.",
  code: [
    { label: "Troubleshooting guide", href: `${GH}/Baxter-Troubleshooting` },
    { label: "Docker setup", href: `${GH}/Baxter-Sawyer_Work_Station_Windows` },
  ],
  media: [
    {
      kind: "image",
      src: "/media/baxter-over-panel.webp",
      srcSmall: "/media/baxter-over-panel-800.webp",
      width: 1200,
      height: 1600,
      alt:
        "A red and gray Baxter robot with its screen on, one arm reaching down over a small black solar panel on a folding table.",
      caption: "Baxter with its arm over a small solar test panel on the bench.",
    },
    {
      kind: "image",
      src: "/media/baxter-lab.webp",
      srcSmall: "/media/baxter-lab-800.webp",
      width: 1600,
      height: 1200,
      alt:
        "A red and gray two-armed Baxter robot powered on in a lab with its arms raised, and a laptop in the foreground showing a robot model on a grid.",
      caption: "Baxter powered on in the lab, with a robot model open on the laptop in front.",
    },
    {
      kind: "image",
      src: "/media/sawyer-gazebo.webp",
      srcSmall: "/media/sawyer-gazebo-800.webp",
      width: 1600,
      height: 888,
      alt:
        "Gazebo simulator window showing a red single-arm robot on a pedestal beside a table with a red cube.",
      caption: "A Sawyer model in the Gazebo simulator, from the workstation setup.",
    },
  ],
  story: [
    {
      id: "detector",
      heading: "The detector",
      body: [
        "The detector is meant to find overheated cells in solar panels, in images from a thermal camera. I built a Blender pipeline that renders thermal images of panels, and trained YOLOv8 on them.",
        "For a check on the real thing, Baxter held the thermal camera over four small test modules while I heated one cell with a heat gun. The detector flagged the hot cell on every saved frame.",
        "That is one induced hotspot, not a validated detector. I withdrew an earlier validation score because its validation set reused training images.",
      ],
      media: [
        {
          kind: "image",
          src: "/media/thermal-hotspot-1.webp",
          width: 212,
          height: 288,
          alt:
            "Thermal camera frame of a small two-by-two panel with one bright cell inside a detection box labeled hotspot.",
          caption: "Saved thermal-camera frame from the check, with the detector's box on the heated cell.",
        },
        {
          kind: "image",
          src: "/media/thermal-hotspot-2.webp",
          width: 212,
          height: 288,
          alt:
            "A second thermal camera frame of the same panel from farther away, with a detection box labeled hotspot on one cell.",
          caption: "A second saved frame, from farther away.",
        },
      ],
    },
    {
      id: "revival",
      heading: "Bringing the arms back",
      body: [
        "Rethink Robotics went bankrupt, and the company that acquired it dropped support. Neither arm worked, and nobody supported them any more.",
        "Sawyer would not boot. I traced it through the BIOS settings to a dead CMOS battery, which had reset the BIOS into an incompatible Secure Boot setting. I got the software update it needed by writing to other universities. The fixes from this work are in a public guide, except the battery one.",
      ],
    },
  ],
  results: [
    {
      label: "Induced hotspot flagged, end-to-end check (qualitative)",
      value: "every saved frame",
      detail:
        "August 2025. Baxter's end effector held the thermal camera over four small test modules. Four modules cannot drive a real hotspot, so I induced one by heating a single cell with a heat gun. Qualitative only: no live thermal feed, no closed-loop inspection, and no mAP or accuracy figure is claimed.",
      where: "hardware",
    },
    {
      label: "Sawyer boot failure",
      value: "dead CMOS battery",
      detail:
        "The dead battery had reset the BIOS into an incompatible Secure Boot setting. I got the Intera software update I needed through outreach to other universities.",
      where: "hardware",
    },
  ],
  limits: [
    "The detector result is qualitative. It is one induced hotspot on saved frames, not a validated detector.",
    "I withdrew an earlier validation score for the detector because its validation set reused training images.",
    "MoveIt and Gazebo were set up; this page does not show them in use on a task.",
  ],
  credit: [
    "2nd place at the Fort Lewis College Physics & Engineering Symposium, 2025: the highest-placing solo project. First place went to a multi-person team.",
    "Sawyer and Baxter are Rethink Robotics products.",
  ],
  seoDescription:
    "A thermal hotspot detector for solar panels, trained on images rendered in Blender and checked on real frames, and two unsupported robot arms brought back to life.",
};

export const xembench: Project = {
  slug: "xembench",
  title: "xembench: one test bench for two simulated robots",
  dateLabel: "2026",
  role: "Solo project.",
  stack: "Python, PyTorch, ManiSkill3, CI on GitHub Actions.",
  summary:
    "A simulation benchmark that asks whether one control interface can serve two different robot bodies. I built the pipeline and ran 6,550 evaluation episodes. The question is still open: the baselines are too weak to answer it.",
  code: [
    { label: "Repository", href: XEM },
    { label: "Campaign report", href: `${XEM}/blob/master/reports/phase_b_campaign_report.md` },
  ],
  media: [
    {
      kind: "image",
      src: "/media/xembench-task-montage.webp",
      width: 960,
      height: 640,
      alt:
        "Six simulated scenes: a robot arm above small colored cubes and blocks on a table, a T-shaped block on a white table, and a humanoid's two hands reaching toward a bin and a block.",
      caption: "Simulated tabletop tasks from the benchmark.",
    },
  ],
  story: [
    {
      id: "setup",
      heading: "The setup",
      body: [
        "xembench asks whether one policy interface can drive two different robot bodies on matched tasks: a Franka Panda arm and the upper body of a Unitree G1 humanoid, both in ManiSkill3. Both bodies share a canonical 21-dimensional action space.",
        "A transfer pair is two matched tasks, one per body: pick_cube on the Panda with apple_bowl on the G1, and stack_cube on the Panda with transport_box on the G1. A transfer cell trains a policy on one task of a pair and tests it on the other body's task.",
        "The main result is negative. Every transfer cell scored 0%, and in every transfer pair at least one task also scores 0% on its own body, so the benchmark cannot yet separate a transfer failure from a baseline failure.",
      ],
      list: [
        "Designed the canonical action interface and the adapters for each body.",
        "Built the demonstration, training and evaluation pipeline and ran the baseline campaign.",
        "Reported a confidence interval and the failure counts for every cell.",
      ],
    },
  ],
  results: [
    {
      label: "Evaluation matrix",
      value: "6,550 episodes",
      detail:
        "5,400 episodes with behavior-cloning (BC) policies and 1,150 with BC policies fine-tuned with PPO. The fine-tuned policies scored 0% in every row of the summary table. 750 of the episodes are cross-embodiment transfer. The campaign report counts 73 evaluation cells; the summary table groups them into 33 rows.",
      where: "simulation",
      source: { label: "Summary table", href: `${XEM}/blob/master/reports/summary.md` },
      source2: { label: "Campaign report", href: `${XEM}/blob/master/reports/phase_b_campaign_report.md` },
    },
    {
      label: "Cross-embodiment transfer, every cell",
      value: "0%",
      detail:
        "Not yet a finding about transfer: in each transfer pair, at least one task also scores 0% on its own body.",
      where: "simulation",
      source: { label: "Transfer matrix", href: `${XEM}/blob/master/reports/transfer_matrix.md` },
    },
    {
      label: "Box transport, trained and tested on the G1",
      value: "17%",
      detail:
        "300 episodes with the instruction wording used in training (95% interval 13 to 21%); 21% (17 to 26%) with held-out wording. The demonstrations came from a PPO expert I trained. The campaign report lists three training seeds per task; the interval pools them, so it does not show seed-to-seed spread.",
      where: "simulation",
      source: { label: "Summary table", href: `${XEM}/blob/master/reports/summary.md` },
    },
    {
      label: "Pick, stack and apple-in-bowl, each trained and tested on its own body",
      value: "0%",
      detail:
        "Behavior cloning scored 0% in every one of these rows, with the training wording and with held-out wording: every episode ran out of time. I generated the pick and stack demonstrations with motion planning, and the apple-in-bowl demonstrations with a PPO expert I trained. Tool pull, from ManiSkill's published demonstrations, scored 2% (1 to 5%) with the training wording and 0% (0 to 2%) with held-out wording.",
      where: "simulation",
      source: { label: "Summary table", href: `${XEM}/blob/master/reports/summary.md` },
    },
    {
      label:
        "Push-T (push a T-shaped block onto its target) on the Panda arm with a stick tool, from ManiSkill's published demonstrations",
      value: "45%",
      detail:
        "Trained on ManiSkill's published Push-T demonstrations, not on demonstrations I generated. 300 episodes with the instruction wording used in training (95% interval 39 to 51%); 46% (41 to 52%) with held-out wording. Three training seeds, pooled, as above.",
      where: "simulation",
      source: { label: "Summary table", href: `${XEM}/blob/master/reports/summary.md` },
    },
  ],
  limits: [
    "Simulation only. No real robot.",
    "The baselines score 0% on the pick, stack and apple-in-bowl tasks, which is why transfer is not yet measurable. Fine-tuning with PPO did not change that.",
    "Code, configs, tests and aggregated result tables are in the repository. Per-episode data, demonstrations and checkpoints are not.",
  ],
  credit: [
    "ManiSkill3 is the simulator. The Panda and G1 are other companies' robots, used here as simulation models.",
    "The Push-T and PullCubeTool demonstrations are ManiSkill's published demos. I generated the pick and stack demonstrations with motion planning and trained the PPO experts for the two G1 tasks.",
  ],
  seoDescription:
    "xembench: a ManiSkill3 benchmark for language-conditioned manipulation across a Panda arm and a Unitree G1, with behavior-cloning baselines and 6,550 evaluation episodes.",
};

export const pointClouds: Project = {
  slug: "clida-lidar-motion",
  title: "Size and rotation from point clouds",
  dateLabel: "Fall 2024",
  role: "My algorithm work on a team project, CE 315, Fort Lewis College.",
  stack: "Python, Open3D.",
  summary:
    "My algorithm work on a junior design team project: estimating an object's size, orientation and rotation rate from time-of-flight point clouds with Open3D.",
  code: [
    { label: "Repository", href: LIDAR },
  ],
  media: [
    {
      kind: "image",
      src: "/media/clida-point-cloud.webp",
      srcSmall: "/media/clida-point-cloud-800.webp",
      width: 1600,
      height: 953,
      alt: "A sparse point cloud inside a yellow wireframe box on a dark blue background.",
      caption: "A point cloud with its fitted bounding box.",
    },
    {
      kind: "image",
      src: "/media/clida-hardware-setup.webp",
      width: 315,
      height: 430,
      alt:
        "A black box-shaped sensor behind an aluminum plate that holds a red and green ring-shaped part, on an optical table.",
      caption: "Bench hardware from the team project, on an optical table. Low-resolution photo.",
    },
  ],
  story: [
    {
      id: "pipeline",
      heading: "The pipeline",
      body: [
        "This grew out of a junior-design team project at Fort Lewis College (CE 315, Fall 2024). My part was the algorithms: point-cloud dimension and rotation-axis estimation, rotation-rate estimation, and conversion of the sensor vendor's file format.",
        "The public package has four stages: bounding-box size, PCA orientation, a motion gate, and ICP for rotation rate and axis.",
      ],
      list: [
        "Built the dimension, orientation and rotation-rate estimators.",
        "Built the converter from the vendor's binary format to standard point-cloud files.",
      ],
    },
  ],
  results: [
    {
      label: "Unit tests",
      value: "12",
      detail: "All on synthetic point clouds.",
      where: "software",
      source: { label: "Tests", href: `${LIDAR}/tree/main/tests` },
    },
    {
      label: "Sample data",
      value: "10 frames",
      detail: "320 × 240 time-of-flight captures of a rotating rectangle, included in the repository.",
      where: "software",
      source: { label: "Sample frames", href: `${LIDAR}/tree/main/data/sample` },
    },
  ],
  limits: [
    "The pipeline has not been checked against independent ground truth on real captures. No accuracy figure is claimed.",
  ],
  credit: [
    "A team project for CE 315. The package covers my algorithm work, not the team's whole system.",
  ],
  seoDescription:
    "Open3D methods for estimating an object's size, orientation and rotation rate from time-of-flight point clouds, from a junior-design team project.",
};

export const musicDatabase: Project = {
  slug: "kdur-data-platform",
  title: "Radio station music-library database",
  dateLabel: "August 2024 to October 2025",
  role: "Solo project. Paid, part-time research at Fort Lewis College with Dr. Matthew Welz.",
  stack: "Power Apps, Neo4j, LLM agents.",
  summary:
    "A Power Apps music-library database built with the Fort Lewis College radio station, designed for 60+ daily users, plus prototypes of LLM agents that query a Neo4j graph.",
  code: [],
  media: [
    {
      kind: "image",
      src: "/media/kdur-app.webp",
      srcSmall: "/media/kdur-app-800.webp",
      width: 1600,
      height: 894,
      alt:
        "Home screen of an app titled KDUR Database, with tiles for Songs, Albums, Artists, DJs and Analytics.",
      caption: "Home screen of the music-library app.",
    },
    {
      kind: "image",
      src: "/media/kdur-graph.webp",
      srcSmall: "/media/kdur-graph-800.webp",
      width: 1600,
      height: 984,
      alt: "A graph view with many colored circular nodes joined by labeled edges.",
      caption: "Graph view from the Neo4j prototype.",
    },
  ],
  story: [
    {
      id: "work",
      heading: "The work",
      body: [
        "I built a Power Apps music-library database with the college radio station, KDUR, designed for 60+ daily users.",
        "I handed it off before deployment when I moved to robotics research. The station has since deployed it on another platform built on my work.",
      ],
      list: [
        "Built the music-library database and its screens in Power Apps.",
        "Prototyped embedding-based matching of artist names.",
        "Prototyped LLM agents that query a Neo4j graph in natural language.",
      ],
    },
  ],
  results: [],
  limits: [
    "Handed off before deployment. The version in use is the station's, on another platform. I do not have a user count; 60+ daily users was the design target.",
    "The matching and agent work are prototypes.",
  ],
  credit: [],
  seoDescription:
    "A Power Apps music-library database built with the Fort Lewis College radio station, designed for 60+ daily users, with LLM-agent prototypes over a Neo4j graph.",
};
