import type { Project } from "@/lib/types";

/**
 * Every project on the site. Each result row carries its conditions, and
 * each figure caption says exactly what is shown. Real-hardware results
 * are listed before simulation results.
 */

const GH = "https://github.com/Janga786";
const ARM = `${GH}/rebot-crack-vision`;
const K1 = `${GH}/k1-navila-research`;
const CART = `${GH}/k1_checkout_validator`;
const HEX = `${GH}/hexapod-cpg`;
const MEGA = `${GH}/arduino-mega-microcontrollers`;
const FPGA = `${GH}/basys3-fpga-portfolio`;
const VLSI = `${GH}/cmos-vlsi-spice-portfolio`;
const KUKA = `${GH}/kuka-kr6-kinematics`;
const XEM = `${GH}/xembench`;
const LIDAR = `${GH}/lidar-pointcloud-motion-pipeline`;

export const projects: Project[] = [
  /* ── Real robots ──────────────────────────────────────────────────── */
  {
    slug: "rebot-crack-inspection",
    title: "Crack-inspection robot arm",
    shortTitle: "Inspection arm",
    group: "robots",
    where: ["hardware"],
    dateLabel: "Sep 2026 to present",
    summary:
      "A robot arm with seven motors on a CAN bus that finds a 3D-printed crack with its wrist depth camera, maps it in 3D and traces it. A friction model I fit held encoder-based tracking error at 2.0 mm rms over nine traces, against 4.8 mm over three with the earlier feed-forward.",
    lead: [
      "This is my senior design project at Fort Lewis College, advised by Dr. Yiyan Li. The arm is a commercial one, a Seeed Studio reBot B601-DM: six joints plus a gripper, driven by seven Damiao motors on a CAN bus. All work on this arm is mine. I brought up all seven motors over CAN and built a 200 Hz control loop that streams each motor its setpoint, stiffness and damping gains, and feed-forward torque. The loop runs on an Ubuntu workstation and reaches the motors through a USB-to-CAN bridge.",
      "The arm now runs the full inspection on a 3D-printed crack. It finds the crack in its wrist depth camera's image, using public pretrained segmentation weights as released, maps it in 3D, and traces it from a hover above the plate. The project's target is bridge crack inspection. The work so far is on a bench, with one 3D-printed crack plate.",
    ],
    results: [
      {
        label: "Encoder-based tracking error on the crack trace: fitted friction model (9 traces) against the earlier feed-forward (3)",
        value: "2.0 vs 4.8 mm rms",
        detail:
          "In a 74-run session on 21 Nov 2026, nine repeated traces averaged 2.0 mm rms with the friction model, against 4.8 mm over three traces with the earlier feed-forward (my gravity model plus a flat friction term). Encoder-based: the error is the distance between the gripper position computed from the measured joint angles and the one computed from the commanded angles. It is joint tracking, not distance from the crack. The model was fit to runs logged on 11 and 15 Nov, so none of these traces is data it was fit to. Most of the difference is at joint 2: its error was 16.9 to 17.7 mrad rms with the earlier feed-forward and 3.4 to 6.4 mrad with the friction model.",
        where: "hardware",
        source: {
          label: "Per-run table",
          href: `${ARM}/blob/main/evidence/operator/lab-session-2026-11-20/analysis/block_tables.md`,
        },
      },
      {
        label: "Wrist-camera check, same session: sideways offset of the tool from the crack, friction model (not yet explained)",
        value: "about 6 mm",
        detail:
          "The 2.0 mm above is how closely the joints followed the plan. This is a different measurement: where the camera saw the tool relative to the crack. It read about 6 mm to the side of the centerline with the friction model (15 runs, 4.4 to 7.5 mm) and 3.7 mm with the earlier feed-forward (3 runs, 2.1 to 5.2 mm). So better joint tracking did not bring the tool closer to the crack. Each run plans its trace again, so the camera number includes the plan. The cause is not verified; the candidates are the plan's plane fit, the plate having been re-placed, and the camera calibration.",
        where: "hardware",
        source: {
          label: "Session record",
          href: `${ARM}/blob/main/evidence/operator/lab-session-2026-11-20/README.md`,
        },
      },
      {
        label: "Full inspection runs that traced along the crack, 15 to 18 Nov",
        value: "7 of 9",
        detail:
          "A full run searches for the crack, scans it, plans and traces, from scratch. After I re-estimated the camera's pose from data, 7 of the 9 full runs finished their trace. Of the other two, one found no crack in its search and the runner refused one before sending the trace. In the seven the camera measured a median offset from the crack of 1.0 to 7.2 mm. In one of them the first five camera frames read 20 to 33 mm off, while the tool was still on its way to the start of the crack; after that the largest reading was 7.8 mm. One plate in one position, traced from a hover with no contact. These are counts, not a success rate for cracks in general.",
        where: "hardware",
        source: {
          label: "Session record, 15 Nov",
          href: `${ARM}/blob/main/evidence/operator/lab-session-2026-11-15/README.md`,
        },
        source2: {
          label: "Session record, 18 Nov",
          href: `${ARM}/blob/main/evidence/operator/lab-session-2026-11-18/README.md`,
        },
      },
      {
        label: "Crack-trace runs that executed their trace, 21 Nov",
        value: "27 of 29",
        detail:
          "A separate count from the 21 Nov session. The runner refused the other two runs when its 30-second pre-trace check did not finish. Same plate, same position, traced from a hover with no contact.",
        where: "hardware",
        source: {
          label: "Session record, 21 Nov",
          href: `${ARM}/blob/main/evidence/operator/lab-session-2026-11-20/README.md`,
        },
      },
      {
        label: "Host-loop period at 200 Hz",
        value: "5.000 ms median",
        detail:
          "The loop runs on the workstation and streams setpoints, gains and feed-forward torque; the position loop itself runs in each motor's driver. In the 11 Nov runs without a chain of segments, the period had a median of 5.000 ms and a 99th percentile of 5.1 to 5.4 ms, with worst cycles of 13 to 17 ms. Chained runs have longer gaps: up to 40.6 ms on 11 Nov (in a run with the on-screen viewer on), during holds while a background thread checked the next segment, and a largest gap of 24 to 35 ms in each 21 Nov crack-trace run. The raw 200 Hz logs are in my private working repository; the linked analysis is the public record of them.",
        where: "hardware",
        source: {
          label: "Log analysis",
          href: `${ARM}/blob/main/evidence/operator/smooth-run-2026-11-11/log_analysis_2026-11-12/README.md`,
        },
        source2: {
          label: "Session record, 21 Nov",
          href: `${ARM}/blob/main/evidence/operator/lab-session-2026-11-20/README.md`,
        },
      },
    ],
    supporting: [
      {
        label: "Elbow gravity load",
        value: "6.6 vs 2.7 N·m",
        detail:
          "A slow up-and-down torque test on the arm put the elbow's gravity load at 6.6 N·m, the center of the band between the two directions, against the 2.7 N·m the URDF predicted.",
        where: "hardware",
        source: { label: "Tuning write-up", href: `${ARM}/blob/main/docs/motion/CONTROLLER_TUNING.md` },
      },
      {
        label: "Loaded-joint holding error, single-joint holds",
        value: "0.005 rad or less",
        detail:
          "After gravity and friction feed-forward and retuned gains, each joint held within 0.005 rad of its target after a 0.10 rad move. Before tuning, on 14 Oct, joints 1 to 4 were 0.04 to 0.05 rad off; joints 5 and 6 were already within 0.004 rad. The tuning campaign was 41 logged hardware runs, 28 completed.",
        where: "hardware",
        source: { label: "Tuning write-up", href: `${ARM}/blob/main/docs/motion/CONTROLLER_TUNING.md` },
      },
      {
        label: "Gravity and friction model: the data it was fit to",
        value: "16 logged runs",
        detail:
          "Least squares on 16 logged runs from 11 and 15 Nov, 223,000 samples per joint, scored leave-one-run-out. The model has gravity (point masses per link), friction with a constant part and a part that grows with the gravity load, a viscous term and inertia.",
        where: "hardware",
        source: { label: "Friction study", href: `${ARM}/blob/main/docs/motion/CONTROL_RESEARCH_2026-11-17.md` },
      },
      {
        label: "Share of the remaining tracking error that repeats from run to run (offline analysis)",
        value: "77 to 88%",
        detail:
          "Same 21 Nov session, two test curves, 10 runs each with the friction model (2.35 and 2.51 mm rms). 77 to 88% of the remaining mean-squared error repeated from run to run: error that a better model or a learned correction could, in principle, remove. This is an offline analysis of the logs and a ceiling for a repeated path, not something a controller achieved. No learned controller has run on the arm. The analysis code is in my private working repository.",
        where: "hardware",
        source: { label: "Per-run table, 21 Nov", href: `${ARM}/blob/main/evidence/operator/lab-session-2026-11-20/analysis/block_tables.md` },
      },
      {
        label: "Depth noise of a 15-frame average, relative to one frame",
        value: "0.27×",
        detail:
          "Measured on saved camera frames. The ideal for 15 frames is 0.26×. A fixed spatial pattern in the depth does not average out.",
        where: "hardware",
        source: { label: "Depth notes", href: `${ARM}/blob/main/docs/DEPTH_ACCURACY_2026-11-09.md` },
      },
    ],
    did: [
      "Brought up all seven motors over CAN, through a USB-to-CAN bridge, and built the 200 Hz loop on the host that streams each motor its setpoint, gains and feed-forward torque.",
      "Built the arm's Jacobian, damped-least-squares inverse kinematics and a minimum-jerk trajectory planner. New motion scripts and safety checks are rehearsed in simulation before hardware runs.",
      "Measured the elbow's gravity load on the arm, then cut holding error with gravity and friction feed-forward and retuned gains.",
      "Audited my first traces. Measured against a camera pose I fitted to the same views, the planned paths lay 6 to 9 cm beside the crack: the camera's mounting model was wrong. Other model errors had canceled most of that, so those traces had looked accurate. I then re-estimated the camera's pose from data.",
      "Fit gravity and friction models by least squares to logged runs and tested the friction model in repeated runs on the arm.",
      "Built a per-axis Kalman filter with a chi-square innovation gate that fuses the camera with the joint encoders to estimate the tool's offset from the crack. The encoders give the part of the offset that comes from joint tracking; the filter estimates the rest from the camera and rejects outlier readings. It has run live in shadow mode only: its estimates are logged, and nothing is fed back to the control loop.",
    ],
    limits: [
      "One 3D-printed plate on a bench. No concrete and no bridge. The tool hovers above the plate and does not touch it.",
      "Every tracking number here is encoder-based. None of them is distance from the crack.",
      "The camera read the tool about 6 mm to the side of the crack's centerline on 21 Nov with the friction model, and 3.7 mm with the earlier feed-forward. The cause is not verified.",
      "The nine friction-model traces and the three earlier-feed-forward traces ran in separate blocks of the 21 Nov session, in random order within each block. They were not interleaved. The motors also warmed up during the session (rotors at 23 to 36 °C through run 21, up to 44 °C in the later trace and path runs), and the three earlier-feed-forward traces came late, so the two sets differ in temperature too.",
      "I do not claim a calibrated camera-to-arm transform. The camera pose I use is re-estimated from data. I have not yet measured joint 1's rotation against its encoder, and an error there would not show in the encoder-based figures.",
      "The Kalman filter has only run in shadow mode. A disturbance observer I tried did not improve the crack trace on the arm (2.01 mm rms over three runs, against 2.04 mm over nine).",
      "No learned controller has run on the arm.",
    ],
    credit: [
      "Senior design at Fort Lewis College, advised by Dr. Yiyan Li. I work in a two-person team inside a larger senior-design group. My teammate is building a second arm from scratch. I am the only person working on this arm.",
      "The arm (Seeed Studio reBot B601-DM), its Damiao motors and the Intel RealSense D405 camera are commercial products. The crack-segmentation weights are the public OpenCrack nnU-Net, used as released; I did not train them.",
    ],
    media: [
      {
        kind: "image",
        src: "/media/arm-lab.webp",
        srcSmall: "/media/arm-lab-800.webp",
        width: 1600,
        height: 900,
        alt: "A black and silver robot arm with green printed parts, raised on a lab bench, with a small depth camera mounted above its gripper.",
        caption: "The arm in the lab, with the depth camera mounted on the wrist above the gripper.",
        where: "hardware",
      },
      {
        kind: "video",
        src: "/media/arm-inspection-run.mp4",
        seconds: 50,
        poster: "/media/arm-inspection-run-poster.webp",
        width: 1280,
        height: 720,
        alt: "Replay of an inspection run: three wrist-camera views with the crack highlighted, a 3D view of the arm planning its path, the trace along the crack with distance readouts, and a results summary.",
        caption:
          "Replay of one full run on the real arm (15 Nov 2026), built from the arm's own camera frames and logs. The 3D arm is drawn from logged joint data; it is not footage. The on-screen numbers are from that single run, which used the earlier feed-forward. The 21 Nov session figures are in the table above.",
        where: "hardware",
      },
      {
        kind: "image",
        src: "/media/arm-wrist-over-plate.webp",
        srcSmall: "/media/arm-wrist-over-plate-800.webp",
        width: 1280,
        height: 720,
        alt: "Close view of the arm's wrist: a black camera housing and a green gripper hovering a few centimeters above a gray plate with a crack-shaped groove.",
        caption: "The wrist camera and gripper over the 3D-printed crack plate.",
        where: "hardware",
      },
      {
        kind: "video",
        src: "/media/arm-over-plate.mp4",
        seconds: 19,
        poster: "/media/arm-over-plate-poster.webp",
        width: 512,
        height: 288,
        alt: "Short phone clip of the arm holding its wrist camera over the crack plate from several angles, then folding back.",
        caption:
          "Phone clip of the arm at the crack plate: the wrist camera hovers over the plate, seen from a few angles, then the arm folds back to rest. Low resolution, with cuts.",
        where: "hardware",
      },
      {
        kind: "image",
        src: "/media/arm-wrist-camera.webp",
        srcSmall: "/media/arm-wrist-camera-800.webp",
        width: 1600,
        height: 1200,
        alt: "A small stereo depth camera in a black 3D-printed bracket on the arm's wrist, with a blue USB cable attached.",
        caption: "The wrist depth camera (Intel RealSense D405) in its printed bracket.",
        where: "hardware",
      },
      {
        kind: "video",
        src: "/media/rebot-trajectory-live.mp4",
        seconds: 39,
        poster: "/media/rebot-trajectory-live-poster.webp",
        width: 1280,
        height: 720,
        alt: "The arm moving from a folded pose up through raised and tilted poses on the bench.",
        caption: "The arm under commanded motion, October 2026. No crack plate in this clip.",
        where: "hardware",
      },
      {
        kind: "video",
        src: "/media/rebot-kinematics-live.mp4",
        seconds: 102,
        poster: "/media/rebot-kinematics-live-poster.webp",
        width: 540,
        height: 960,
        alt: "The arm rising from a folded pose and sweeping its wrist and gripper through a sequence of poses.",
        caption: "Kinematics check on the arm, October 2026: a sequence of commanded poses. No crack plate in this clip.",
        where: "hardware",
      },
    ],
    links: [
      { label: "Code and records: rebot-crack-vision", href: ARM },
      { label: "Session record, 15 Nov", href: `${ARM}/tree/main/evidence/operator/lab-session-2026-11-15` },
      { label: "Session record, 18 Nov", href: `${ARM}/tree/main/evidence/operator/lab-session-2026-11-18` },
      {
        label: "Session record, 21 Nov (folder dated 20 Nov)",
        href: `${ARM}/tree/main/evidence/operator/lab-session-2026-11-20`,
      },
      {
        label: "Trace-accuracy audit, 12 Nov",
        href: `${ARM}/blob/main/evidence/operator/smooth-run-2026-11-11/trace_accuracy_audit_2026-11-12/README.md`,
      },
    ],
    cardImage: {
      src: "/media/arm-lab-800.webp",
      width: 800,
      height: 450,
      alt: "The robot arm on a lab bench with its wrist depth camera.",
    },
    seoDescription:
      "A robot arm with seven motors on CAN that finds, maps and traces a 3D-printed crack with a wrist depth camera. 200 Hz control, a fitted friction model, and the limits of each result.",
    sortOrder: 1,
  },

  {
    slug: "k1-navila-research",
    title: "Language-guided navigation on a Booster K1 humanoid",
    shortTitle: "K1 humanoid",
    group: "robots",
    where: ["hardware", "simulation"],
    dateLabel: "May to Aug 2026",
    summary:
      "I ran the pretrained NaVILA vision-language model live on a real Booster K1 humanoid, at about 350 ms per inference with zero teleoperation, on Booster's built-in walker. In simulation I trained a reinforcement-learning walking policy for the K1 (PPO, Isaac Lab), which has not yet worked outside simulation, and ran it under NaVILA on a 1,077-episode navigation benchmark: 18.3% success, against a published 24.4% for the H1 humanoid with a blind (proprioception-only) walking policy.",
    lead: [
      "Full-time summer research at Fort Lewis College with Dr. Yiyan Li, as a solo project. I built a two-tier navigation stack for a Booster K1 humanoid. The top tier is NaVILA, a pretrained 8-billion-parameter vision-language navigation model, which reads the camera image and an instruction and issues commands at about 1 Hz. The bottom tier, in simulation, is a 50 Hz reinforcement-learning walking policy that I trained in Isaac Lab with PPO.",
      "My trained walking policy has not yet worked outside simulation. Every run on the real K1 described here used Booster's built-in walker.",
    ],
    results: [
      {
        label: "Pretrained NaVILA model live on the real K1, zero teleoperation (a demonstration, not scored)",
        value: "2 episodes",
        detail:
          "The relay is a program I built: it passed the robot's camera frames to the model on an RTX 5090, which answered in about 350 ms, and sent Booster SDK velocity commands back. Two natural-language episodes in May 2026, both on Booster's built-in walker. One is on video; the second was not filmed and is documented in the project record. No navigation score is claimed.",
        where: "hardware",
        source: { label: "Live-episode receipt", href: `${K1}/blob/main/receipts/media/LIVE_EPISODE_RECEIPT.md` },
      },
      {
        label: "My trained walking policy outside simulation (one hardware attempt, aborted)",
        value: "not yet",
        detail:
          "A 50 Hz policy I trained with PPO in Isaac Lab. It walks without vision: the camera feeds only the NaVILA model. I re-ran it in a second simulator, MuJoCo, as a sim-to-sim check. It has not yet worked outside simulation. In simulation it stalls whenever it touches a wall, and I traced the benchmark's bottleneck to it. I have not yet diagnosed the stall.",
        where: "simulation",
        source: { label: "Policy and run description", href: `${K1}/blob/main/FINAL_RESULTS_full1077.md` },
        source2: {
          label: "Evidence ledger, item 20",
          href: `${K1}/blob/main/EVIDENCE.md#20-walking-policy-stalls-on-wall-contact-june-2026`,
        },
      },
      {
        label: "Simulated benchmark success, 197 of 1,077 episodes, against the published result for a blind H1 humanoid",
        value: "18.3% vs 24.4%",
        detail:
          "VLN-CE-Isaac is the simulated navigation benchmark published with NaVILA; I added the K1 and ran my walking policy under the pretrained model. Success means stopping within the dataset's 3.0 m goal radius (95% Wilson interval 16.1 to 20.7%, episode-level; the episodes share 11 scenes). 69.7% of episodes never came within the radius, and 12.0% reached it but did not stop. The baseline is the paper's H1 with a blind (proprioception-only) walking policy, like mine. The K1 is a different robot with a lower camera, and whether that causes the gap is unresolved. Success weighted by path length (SPL) was 10.9% against a published 21.0%. The model ran with 8-bit weights, and 27 episodes that first timed out were scored on a retry with the time limit doubled.",
        where: "simulation",
        source: { label: "Full results", href: `${K1}/blob/main/FINAL_RESULTS_full1077.md` },
        source2: { label: "Metric output", href: `${K1}/blob/main/receipts/final_metrics_output.txt` },
      },
      {
        label: "Early episodes cut short by a limit in my own evaluation config",
        value: "about 61%",
        detail:
          "Before my first full run, the evaluation config I wrote ended an episode at 0.8 rad of tilt, while training let the policy recover from steeper tilts, and that cut about 61% of early episodes short. Raising the limit to 1.3 rad, plus a camera warm-up fix, more than doubled mean distance walked per episode, 0.81 m to 1.95 m (early partial runs; success was 0% in both, and their raw logs were not kept). My first full pipeline then scored under 1%, a recorded figure whose raw run was not kept. Further pipeline fixes and a retrained policy brought it to 18.3%.",
        where: "simulation",
        source: {
          label: "Evidence ledger, item 19",
          href: `${K1}/blob/main/EVIDENCE.md#19-tilt-limit-termination-and-image-buffer-warm-up-fix-2026-05-16`,
        },
      },
      {
        label: "Preregistered ablation, 2,400 episodes: success rate against image transform and camera height",
        value: "no difference found",
        detail:
          "Four conditions of 300 episodes used different image transforms on the camera frame before it reaches the model (stretch, run twice, crop and pad); six of 200 set the camera height between 0.60 and 1.50 m. No difference in success rate was significant after Holm correction, and success showed no monotone trend with camera height (p = 0.41). The design could reliably detect only differences above about nine points at 300 episodes, and about eleven at 200. A fixed 900 s wall-clock limit also cut conditions off unequally: 2.0% of episodes timed out in one and 12.3% in another. A 10-episode pilot had suggested that with a cropped image the robot reached goals but did not stop; at 300 episodes the effect ran the other way (p = 0.008, exploratory), so I withdrew that explanation.",
        where: "simulation",
        source: { label: "Ablation analysis", href: `${K1}/blob/main/receipts/analysis/ANALYSIS.md` },
        source2: { label: "Robustness notes", href: `${K1}/blob/main/receipts/analysis/ROBUSTNESS.md` },
      },
      {
        label: "Episodes where two identically configured runs disagreed",
        value: "11.0%",
        detail:
          "Within the ablation, two identically configured 300-episode runs agreed in aggregate (15.0% vs 16.0%) but disagreed on 11.0% of episodes; only 48% of the successes seen in either run occurred in both (Cohen's kappa 0.58). The same 300 episodes scored 17.7% in the original benchmark run, which used a different graphics driver. So the rate repeats to within a few points here, and a single episode's outcome does not. The ablation was preregistered; this repeatability analysis was not, and is exploratory.",
        where: "simulation",
        source: { label: "Repeatability analysis", href: `${K1}/blob/main/receipts/analysis/ROBUSTNESS.md` },
        source2: { label: "Ablation analysis", href: `${K1}/blob/main/receipts/analysis/ANALYSIS.md` },
      },
      {
        label: "Cart-seek stack on the real K1, operator-supervised (no success rate claimed)",
        value: "about 25 live runs",
        detail:
          "A ROS 2 stack with YOLO-World detection walks the K1 to a cart, stops about 1 m away, then circles the cart to read a QR code. The orbit worked on the real robot. Booster's walker again. Operator-supervised runs; no success rate is claimed.",
        where: "hardware",
        source: { label: "Stack README", href: `${CART}/blob/main/README.md` },
      },
    ],
    did: [
      "Deployed the pretrained NaVILA model on the real K1 through a relay I built between the robot and the GPU workstation: camera frames in, Booster SDK velocity commands out.",
      "Trained the 50 Hz walking policy in Isaac Lab (PPO) and re-ran it in a second simulator, MuJoCo, as a sim-to-sim check.",
      "Training: 22 training runs, ~270 training GPU-h. The policy that scored 18.3% came from the June lineage of about ten runs.",
      "Added the K1 to the VLN-CE-Isaac benchmark, ran all 1,077 episodes, and broke down where they fail.",
      "Preregistered the ablation before launch and reported its null result. An early probe showed episodes diverging under byte-identical settings, so I switched from a paired test to an unpaired two-proportion test. I committed that change on 27 July, after the first condition finished and before comparing any, and added it to the preregistration as Amendment 1 on 22 August.",
      "Built the cart-seek stack in ROS 2: detection, approach, stop at a standoff, and orbit.",
    ],
    limits: [
      "My trained walking policy has not yet worked outside simulation. One hardware attempt was aborted. In a simulated wall test it marched in place when jammed against the wall; the raw output of that test was not kept.",
      "NaVILA is a pretrained model. I deployed it; I did not train it.",
      "The two live episodes are a demonstration, not an evaluation. The second one was not filmed.",
      "Cart-seek run logs and video are not in the public repository, and neither is the QR decoder used in those runs.",
      "18.3% is a simulation result and sits below the published baselines for other robots.",
      "A rendering defect found after the benchmark run can put the robot's own head and arm in its camera view. Its effect on the 18.3% is not measured.",
    ],
    credit: [
      "Paid, full-time undergraduate research at Fort Lewis College, advised by Dr. Yiyan Li. A solo project.",
      "NaVILA and the VLN-CE-Isaac benchmark are other groups' published work. The K1 and its built-in walker are Booster Robotics products.",
    ],
    media: [
      {
        kind: "video",
        src: "/media/k1-relay-live.mp4",
        seconds: 7,
        poster: "/media/k1-relay-live-poster.webp",
        width: 1074,
        height: 1038,
        alt: "Screen recording of the relay window: the instruction text, the model's next-action text, the robot's head-camera view of the lab as it walks, and the velocity command and inference time.",
        caption:
          "Seven seconds of the screen recording of my relay during a live episode on the real K1. The instruction is \"walk to the volley ball and turn 90 degrees\". The window shows the robot's head-camera view, the pretrained NaVILA model's next action, the velocity command sent to Booster's built-in walker, and inference times of about 350 ms.",
        where: "hardware",
      },
      {
        kind: "video",
        src: "/media/k1-walk-to-volleyball.mp4",
        seconds: 10,
        poster: "/media/k1-walk-to-volleyball-poster.webp",
        width: 1280,
        height: 720,
        alt: "A small humanoid robot on a tether walks into view in a lab toward a volleyball on the floor.",
        caption:
          "The real K1 walking toward the volleyball in the lab during the live episode, on a tether, with no teleoperation. The pretrained NaVILA model sets the velocity commands and Booster's built-in walker does the walking, not my trained policy.",
        where: "hardware",
      },
      {
        kind: "image",
        src: "/media/k1-hallway.webp",
        width: 720,
        height: 960,
        alt: "A small black and silver humanoid robot standing in a hallway, facing a volleyball on the floor.",
        caption: "The Booster K1 standing in a hallway, facing a volleyball.",
        where: "hardware",
      },
      {
        kind: "image",
        src: "/media/k1-sim-red-box.webp",
        srcSmall: "/media/k1-sim-red-box-800.webp",
        width: 1200,
        height: 885,
        alt: "Simulation view of a small white humanoid on a checkered floor with red, blue and green boxes, and a text overlay showing the instruction and the command.",
        caption:
          "Simulation still: a K1 model on a test floor with the instruction \"walk to the red box\". The overlay shows the language model's step and the velocity command.",
        where: "simulation",
      },
    ],
    links: [
      { label: "Code and records: k1-navila-research", href: K1 },
      { label: "Full benchmark results", href: `${K1}/blob/main/FINAL_RESULTS_full1077.md` },
      { label: "Preregistration", href: `${K1}/blob/main/receipts/PRE_REGISTRATION.md` },
      { label: "Cart-seek stack: k1_checkout_validator", href: CART },
    ],
    cardImage: {
      src: "/media/k1-hallway.webp",
      width: 720,
      height: 960,
      alt: "The Booster K1 humanoid standing in a hallway.",
    },
    seoDescription:
      "The pretrained NaVILA model run live on a real Booster K1 humanoid through a relay I built. In simulation: a PPO walking policy that has not yet worked outside it, 18.3% success on a 1,077-episode benchmark and a 2,400-episode ablation.",
    sortOrder: 2,
  },

  {
    slug: "hexapod-nasa-challenge",
    title: "Autonomous 18-DoF hexapod",
    shortTitle: "Hexapod",
    group: "robots",
    where: ["hardware", "simulation"],
    dateLabel: "Oct 2025 to Apr 2026",
    summary:
      "I led a four-person team that built an autonomous hexapod for the Colorado Robotics Challenge. I designed its electrical system, extended its C firmware, and built its coupled-oscillator gait generator, tested in simulation and then run on the robot.",
    lead: [
      "The Colorado Robotics Challenge is presented by NASA's Colorado Space Grant Consortium. The 2026 event was held on 11 April at Great Sand Dunes National Park. Ours was a four-person team at Fort Lewis College, advised by Dr. Charles Hakes.",
      "I designed the robot's electrical system and extended its firmware. I also built its gait generator: a Kuramoto coupled-oscillator network, six phase oscillators that lock into tripod, wave and ripple gaits from one system. I tested the gaits in simulation first, and then they ran on the robot, including at the competition.",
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
          "Tripod, wave and ripple from one coupled-oscillator network, in an open-source Python simulator with 34 tests run in CI. The target phase offsets are designed; the coupling makes the legs lock onto them from random starting phases.",
        where: "simulation",
        source: { label: "Oscillator model", href: `${HEX}/blob/main/sim/hexapod_cpg/cpg.py` },
        source2: { label: "Tests", href: `${HEX}/tree/main/sim/tests` },
      },
    ],
    did: [
      "Designed the electrical system: Arduino Mega, 9-DoF IMU, bump sensors, and a LiPo battery with SBEC power.",
      "Extended the firmware, in C on the Arduino Mega 2560, starting from an existing gamepad-controlled walking codebase.",
      "Added gyro-magnetometer heading hold: a P-controller on yaw error from an ICM-20948 IMU.",
      "Added gyro-bias auto-calibration at startup, to counter drift we saw in field testing.",
      "Added debounced bump-sensor avoidance: back up and turn with speed ramping, then heading hold returns the robot to its course.",
      "Gathered the tuning parameters in one block and tuned them in field tests.",
    ],
    limits: [
      "No competition result is claimed.",
      "How the oscillator gaits were implemented on the Arduino is not documented. The main firmware in the public repository walks a tripod gait and has no oscillator code. The original gamepad firmware, kept there unchanged, has tripod, wave, ripple and tetrapod gaits as fixed step sequences. The Python model is a kinematic simulation with no dynamics or contact.",
      "The firmware has no automated tests, and no field logs are kept in the repository.",
      "The simulator's figures and animations are simulation output, not robot footage.",
    ],
    credit: [
      "A four-person team; I was the team lead, and the role was paid. Advisor: Dr. Charles Hakes.",
      "The 3D-printed chassis design and the original gamepad firmware are Mark W's open-source hexapod. The firmware I extended starts from his.",
    ],
    media: [
      {
        kind: "image",
        src: "/media/hexapod-sand.webp",
        srcSmall: "/media/hexapod-sand-800.webp",
        width: 1600,
        height: 1122,
        alt: "A six-legged robot with gray printed legs, blue feet and exposed wiring walking on sand, with a low course barrier behind it.",
        caption: "The hexapod on sand at Great Sand Dunes during the Colorado Robotics Challenge.",
        where: "hardware",
      },
      {
        kind: "image",
        src: "/media/hexapod-field.webp",
        srcSmall: "/media/hexapod-field-800.webp",
        width: 1600,
        height: 1201,
        alt: "A six-legged robot with gray printed legs and blue feet standing on rippled sand, with its tracks in the foreground.",
        caption: "On rippled sand, with its tracks in front of it.",
        where: "hardware",
      },
      {
        kind: "image",
        src: "/media/hexapod-rocks.webp",
        srcSmall: "/media/hexapod-rocks-800.webp",
        width: 1600,
        height: 1096,
        alt: "The six-legged robot among rocks on rough sand, with one leg lifted over a stone.",
        caption: "On rough ground with rocks.",
        where: "hardware",
      },
      {
        kind: "image",
        src: "/media/hexapod-bench.webp",
        srcSmall: "/media/hexapod-bench-800.webp",
        width: 1600,
        height: 1215,
        alt: "The hexapod on a stand on a folding table, showing its wiring, controller board and servos.",
        caption: "On its stand at the field table: wiring, controller and servos.",
        where: "hardware",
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
        where: "hardware",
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
        where: "simulation",
      },
    ],
    links: [{ label: "Code: hexapod-cpg", href: HEX }],
    cardImage: {
      src: "/media/hexapod-sand-800.webp",
      width: 800,
      height: 561,
      alt: "The hexapod robot walking on sand.",
    },
    seoDescription:
      "An autonomous 18-DoF hexapod built by a four-person team I led: electrical system, C firmware with heading hold and bump avoidance, and a coupled-oscillator gait generator.",
    sortOrder: 3,
  },

  {
    slug: "legacy-robot-restoration-inspection",
    title: "A hotspot detector trained on synthetic data, and two revived Rethink arms",
    shortTitle: "Sawyer and Baxter",
    group: "robots",
    where: ["hardware"],
    dateLabel: "May to Sep 2025",
    summary:
      "I trained a YOLOv8 thermal hotspot detector for solar panels on synthetic data from a Blender pipeline I built, and ran a qualitative end-to-end check with a Baxter arm holding the thermal camera. To get there I got two dead Rethink Robotics arms running again with no vendor support.",
    lead: [
      "Summer research at Fort Lewis College with Dr. Kevin Wedeward, as a solo project. Two Rethink Robotics arms, a Sawyer and a Baxter, were not working, and there was no vendor support: Rethink went bankrupt, and the company that acquired it dropped support.",
      "I revived both. I then built a Blender pipeline that renders synthetic thermal images, trained a YOLOv8 hotspot detector for solar panels on them, and used Baxter to hold the camera for an end-to-end check.",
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
    did: [
      "Built a Blender pipeline that renders synthetic thermal training images, and trained a YOLOv8 hotspot detector on them.",
      "Ran the end-to-end check with Baxter holding the thermal camera.",
      "Traced Sawyer's boot failure through BIOS settings to the CMOS battery.",
      "Set up ROS 1 and ROS 2 with Docker, MoveIt and Gazebo.",
      "Wrote up fixes from this work as a public troubleshooting guide. The CMOS battery diagnosis is not in it.",
    ],
    limits: [
      "The detector result is qualitative. It is one induced hotspot on saved frames, not a validated detector.",
      "I withdrew an earlier validation score for the detector because its validation set reused training images.",
      "MoveIt and Gazebo were set up; this page does not show them in use on a task.",
    ],
    credit: [
      "Paid undergraduate research at Fort Lewis College, advised by Dr. Kevin Wedeward. A solo project.",
      "2nd place at the Fort Lewis College Physics & Engineering Symposium, 2025: the highest-placing solo project. First place went to a multi-person team.",
      "Sawyer and Baxter are Rethink Robotics products.",
    ],
    media: [
      {
        kind: "image",
        src: "/media/baxter-over-panel.webp",
        srcSmall: "/media/baxter-over-panel-800.webp",
        width: 1200,
        height: 1600,
        alt: "A red and gray Baxter robot with its screen on, one arm reaching down over a small black solar panel on a folding table.",
        caption: "Baxter with its arm over a small solar test panel on the bench.",
        where: "hardware",
      },
      {
        kind: "image",
        src: "/media/baxter-lab.webp",
        srcSmall: "/media/baxter-lab-800.webp",
        width: 1600,
        height: 1200,
        alt: "A red and gray two-armed Baxter robot powered on in a lab with its arms raised, and a laptop in the foreground showing a robot model on a grid.",
        caption: "Baxter powered on in the lab, with a robot model open on the laptop in front.",
        where: "hardware",
      },
      {
        kind: "image",
        src: "/media/thermal-hotspot-1.webp",
        width: 212,
        height: 288,
        alt: "Thermal camera frame of a small two-by-two panel with one bright cell inside a detection box labeled hotspot.",
        caption: "Saved thermal-camera frame from the check, with the detector's box on the heated cell.",
        where: "hardware",
      },
      {
        kind: "image",
        src: "/media/thermal-hotspot-2.webp",
        width: 212,
        height: 288,
        alt: "A second thermal camera frame of the same panel from farther away, with a detection box labeled hotspot on one cell.",
        caption: "A second saved frame, from farther away.",
        where: "hardware",
      },
      {
        kind: "image",
        src: "/media/sawyer-gazebo.webp",
        srcSmall: "/media/sawyer-gazebo-800.webp",
        width: 1600,
        height: 888,
        alt: "Gazebo simulator window showing a red single-arm robot on a pedestal beside a table with a red cube.",
        caption: "A Sawyer model in the Gazebo simulator, from the workstation setup.",
        where: "simulation",
      },
    ],
    links: [
      { label: "Baxter troubleshooting guide", href: `${GH}/Baxter-Troubleshooting` },
      { label: "Docker workstation for Baxter and Sawyer", href: `${GH}/Baxter-Sawyer_Work_Station_Windows` },
    ],
    cardImage: {
      src: "/media/baxter-lab-800.webp",
      width: 800,
      height: 600,
      alt: "Baxter powered on in the lab.",
    },
    seoDescription:
      "A YOLOv8 thermal hotspot detector for solar panels, trained on synthetic data, with a qualitative end-to-end check on a Baxter arm, and two Rethink Robotics arms revived with no vendor support.",
    sortOrder: 4,
  },

  /* ── Hardware and embedded ────────────────────────────────────────── */
  {
    slug: "embedded-hardware-systems",
    title: "Hardware and embedded",
    shortTitle: "Hardware and embedded",
    group: "hardware",
    where: ["hardware", "coursework"],
    dateLabel: "2025 to 2026",
    summary:
      "FPGA logic in Verilog, CMOS design in SPICE, register-level C on an ATmega2560, and a custom ATmega2560 board that I designed, assembled and programmed.",
    lead: [
      "The layer under the robots. This is coursework and course projects at Fort Lewis College: FPGA digital logic, CMOS VLSI, register-level microcontroller firmware, and one board of my own.",
      "On the robots themselves, the same skills show up as motor control over CAN on the arm and C firmware on the hexapod.",
    ],
    results: [],
    did: [],
    limits: [],
    credit: [],
    media: [],
    sections: [
      {
        id: "on-the-robots",
        heading: "On the robots",
        where: ["hardware"],
        body: [
          "Arm: seven Damiao motors brought up over CAN through a USB-to-CAN bridge, with a 200 Hz loop on the host that streams each motor its setpoint, gains and feed-forward torque. The position loop runs in each motor's driver. Median loop period 5.000 ms; the arm page has the full timing record.",
          "Hexapod: electrical system design (Arduino Mega, 9-DoF IMU, bump sensors, LiPo with SBEC power) and C firmware with a state machine, IMU heading hold, gyro-bias calibration and debounced bump inputs.",
        ],
        links: [
          { label: "Inspection arm", href: "/projects/rebot-crack-inspection/" },
          { label: "Hexapod", href: "/projects/hexapod-nasa-challenge/" },
        ],
      },
      {
        id: "fpga",
        heading: "FPGA digital logic",
        where: ["coursework", "hardware"],
        context: "Basys 3 (Artix-7), Verilog, Vivado. CE 433 Embedded Devices, grade A.",
        body: [
          "I built an HD44780 LCD driver, traffic-light state machines with a testbench, and PicoBlaze soft-processor systems programmed in assembly. I verified an XADC serial link on an oscilloscope.",
          "The serial link sends XADC samples from the FPGA to an Arduino over a clocked three-wire link. The scope capture below shows the 500 Hz clock against the select line.",
        ],
        media: [
          {
            kind: "video",
            src: "/media/fpga-xadc-bridge.mp4",
            seconds: 29,
            poster: "/media/fpga-xadc-bridge-poster.webp",
            width: 720,
            height: 406,
            alt: "A finger in a pulse sensor next to a breadboard and a Basys 3 FPGA board, then a monitor plotting a pulse-like waveform.",
            caption:
              "XADC serial link: a finger pulse sensor as the analog source, the Basys 3 sampling it and sending each reading to an Arduino, and the received values plotted on a PC.",
            where: "hardware",
          },
          {
            kind: "image",
            src: "/media/fpga-basys3-oled.webp",
            srcSmall: "/media/fpga-basys3-oled-800.webp",
            width: 1280,
            height: 960,
            alt: "Close-up of a Basys 3 FPGA board with a small OLED module plugged in, displaying the alphabet and digits.",
            caption: "Basys 3 driving a Pmod OLED module with a character set.",
            where: "hardware",
          },
          {
            kind: "video",
            src: "/media/fpga-oled-xadc.mp4",
            seconds: 18,
            poster: "/media/fpga-oled-xadc-poster.webp",
            width: 720,
            height: 406,
            alt: "A Basys 3 board with lit LEDs and an OLED module, then a function generator set to a 1 Hz sine wave.",
            caption:
              "Basys 3 with the Pmod OLED module and its LEDs lit, then the function generator on the bench, set to a 1 Hz sine wave.",
            where: "hardware",
          },
          {
            kind: "image",
            src: "/media/fpga-scope-sck-ss.webp",
            width: 480,
            height: 234,
            alt: "Oscilloscope capture with a square-wave clock on channel 1 and a slower framing signal on channel 2, reading 500.002 Hz.",
            caption: "Scope capture of the serial link: the 500 Hz clock (yellow) against the select line (blue).",
            where: "hardware",
          },
        ],
        limits: [
          "These are course labs. The PicoBlaze processor core is Xilinx's, and some support modules follow the course textbook; the repository lists what is third-party.",
          "The Verilog top-level for the OLED heart-rate build is not in the repository. Its assembly firmware and the clips are the record of that build.",
        ],
        links: [{ label: "basys3-fpga-portfolio", href: FPGA }],
      },
      {
        id: "vlsi",
        heading: "CMOS VLSI",
        where: ["coursework", "simulation"],
        context: "Electric VLSI, SPICE, Cadence. CE 338 Digital VLSI Design, grade A.",
        body: [
          "I designed and simulated an 8-bit ALU (438 transistors), a mirror-adder 8-bit ripple-carry adder and a ring oscillator in a 0.6 µm process.",
          "I also completed Cadence Virtuoso labs and an RTL-to-GDSII flow. That part is coursework only and has no public repository.",
        ],
        limits: ["The repository holds schematic-level designs and SPICE decks. Nothing was fabricated."],
        links: [{ label: "cmos-vlsi-spice-portfolio", href: VLSI }],
      },
      {
        id: "atmega",
        heading: "ATmega2560, register-level C",
        where: ["coursework", "hardware"],
        context: "CE 351 Microcontrollers, grade A.",
        body: [
          "I soldered and brought up the course's ATmega2560 board, then wrote GPIO, PWM, ADC, UART and SPI drivers with timer interrupts in register-level C. That includes a 40 kHz ADC sampler and a 38 kHz IR serial link with addressed, checksummed messages.",
        ],
        media: [
          {
            kind: "video",
            src: "/media/atmega-board-speaker.mp4",
            seconds: 12,
            poster: "/media/atmega-board-speaker-poster.webp",
            width: 720,
            height: 1280,
            alt: "A green microcontroller board on a desk with a small round speaker wired to it and a hand resting at its edge.",
            caption:
              "The course's ATmega2560 board with a speaker attached, from the lab that plays notes from timer interrupts.",
            where: "hardware",
          },
        ],
        limits: [
          "The board is the course's design, not mine. I soldered it, tested it and wrote the firmware.",
          "The public repository has the ADC sampler, the IR link, the timer-interrupt music box and the bring-up sketches for the self-balancing robot's sensors and motor driver. The SPI and SD-card labs are not in it. Some sketches started from lab templates.",
        ],
        links: [{ label: "arduino-mega-microcontrollers", href: MEGA }],
      },
      {
        id: "custom-board",
        heading: "Custom ATmega2560 board",
        where: ["coursework"],
        context: "CE 351 course project.",
        body: [
          "My own board, separate from the course board. I did schematic capture and 2-layer PCB layout in Autodesk EAGLE, then assembled and programmed it as the controller for a self-balancing robot (MPU-6050 IMU, TB6612FNG motor driver).",
          "The EAGLE schematic and board files and the Gerbers are in the repository.",
        ],
        limits: [
          "No demo of the board or of the balancing robot is claimed.",
          "I do not have a photo of the assembled board yet, and the repository has no test record of it.",
          "The schematic, board file and Gerbers in the repository are not all from the same revision. The board file there has parts placed but no routed copper; the routed copper is in the Gerbers.",
        ],
        links: [
          { label: "Board design files", href: `${MEGA}/tree/main/custom-mega-pcb` },
          { label: "arduino-mega-microcontrollers", href: MEGA },
        ],
      },
    ],
    links: [
      { label: "basys3-fpga-portfolio", href: FPGA },
      { label: "cmos-vlsi-spice-portfolio", href: VLSI },
      { label: "arduino-mega-microcontrollers", href: MEGA },
    ],
    cardImage: {
      src: "/media/fpga-basys3-oled-800.webp",
      width: 800,
      height: 600,
      alt: "A Basys 3 FPGA board driving a small OLED display.",
    },
    seoDescription:
      "FPGA logic on a Basys 3, CMOS design in SPICE including a 438-transistor ALU, register-level C on an ATmega2560, and a custom ATmega2560 board designed in EAGLE.",
    sortOrder: 5,
  },

  /* ── Simulation and software ──────────────────────────────────────── */
  {
    slug: "xembench",
    title: "xembench: one policy interface, two robot bodies",
    shortTitle: "xembench",
    group: "simulation",
    where: ["simulation"],
    dateLabel: "2026",
    summary:
      "A simulation benchmark for language-conditioned manipulation on a Franka Panda arm and a Unitree G1 upper body, with behavior-cloning baselines I trained. 6,550 evaluation episodes. Transfer between bodies is not yet measurable.",
    lead: [
      "xembench asks whether one policy interface can drive two different robot bodies on matched tasks: a Franka Panda arm and the upper body of a Unitree G1 humanoid, both in ManiSkill3. Both bodies share a canonical 21-dimensional action space.",
      "A transfer pair is two matched tasks, one per body: pick_cube on the Panda with apple_bowl on the G1, and stack_cube on the Panda with transport_box on the G1. A transfer cell trains a policy on one task of a pair and tests it on the other body's task.",
      "The main result is negative. Every transfer cell scored 0%, and in every transfer pair at least one task also scores 0% on its own body, so the benchmark cannot yet separate a transfer failure from a baseline failure.",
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
        label: "Push-T (push a T-shaped block onto its target) on the Panda arm with a stick tool, from ManiSkill's published demonstrations",
        value: "45%",
        detail:
          "Trained on ManiSkill's published Push-T demonstrations, not on demonstrations I generated. 300 episodes with the instruction wording used in training (95% interval 39 to 51%); 46% (41 to 52%) with held-out wording. Three training seeds, pooled, as above.",
        where: "simulation",
        source: { label: "Summary table", href: `${XEM}/blob/master/reports/summary.md` },
      },
    ],
    did: [
      "Designed the canonical action interface and the adapters for each body.",
      "Built the demonstration, training and evaluation pipeline and ran the baseline campaign.",
      "Reported confidence intervals and failure counts for every cell, including the zeros.",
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
    media: [
      {
        kind: "image",
        src: "/media/xembench-task-montage.webp",
        width: 960,
        height: 640,
        alt: "Six simulated scenes: a robot arm above small colored cubes and blocks on a table, a T-shaped block on a white table, and a humanoid's two hands reaching toward a bin and a block.",
        caption: "Simulated tabletop tasks from the benchmark.",
        where: "simulation",
      },
    ],
    links: [
      { label: "Code: xembench", href: XEM },
      { label: "Campaign report", href: `${XEM}/blob/master/reports/phase_b_campaign_report.md` },
    ],
    cardImage: {
      src: "/media/xembench-task-montage.webp",
      width: 960,
      height: 640,
      alt: "Simulated tabletop manipulation tasks.",
    },
    seoDescription:
      "xembench: a ManiSkill3 benchmark for language-conditioned manipulation across a Panda arm and a Unitree G1, with behavior-cloning baselines and 6,550 evaluation episodes. Transfer between bodies is not yet measurable.",
    sortOrder: 6,
  },

  {
    slug: "kuka-kr6-kinematics",
    title: "KUKA KR 6 kinematics library",
    shortTitle: "KUKA kinematics",
    group: "simulation",
    where: ["software"],
    dateLabel: "Spring 2026",
    summary:
      "Forward and inverse kinematics, Jacobian, singularity checks and trajectories for a KUKA KR 6 R900 sixx, built from the geometry and checked against the KUKA data sheet and a generated URDF. 39 tests.",
    lead: [
      "This began as my final project for Intro to Robotics at Fort Lewis College (grade A). I later cleaned it up into a small Python package with tests.",
      "The package derives the robot's kinematics from its geometry: forward kinematics from DH parameters, a closed-form inverse position solution, the geometric Jacobian, and quintic and trapezoidal-velocity trajectories. No physical robot was involved.",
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
    did: [
      "Derived the DH model and the closed-form inverse kinematics with a spherical-wrist decoupling.",
      "Built the Jacobian and a wrist-singularity sweep.",
      "Generated a URDF from the same parameters to check the frame conventions and the export.",
    ],
    limits: [
      "A model and its tests. Nothing here ran on a physical KUKA.",
      "Only the two shoulder-front inverse-kinematics branches are verified to reach the target.",
    ],
    credit: ["Course project for Intro to Robotics at Fort Lewis College."],
    media: [
      {
        kind: "image",
        src: "/media/kuka-urdf-crosscheck.webp",
        srcSmall: "/media/kuka-urdf-crosscheck-800.webp",
        width: 1676,
        height: 810,
        alt: "Two 3D plots of the same arm pose: a stick figure from DH parameters on the left and a cylinder model from the URDF on the right.",
        caption: "The same pose drawn from the DH model (left) and from the generated URDF (right).",
        where: "software",
      },
      {
        kind: "image",
        src: "/media/kuka-wrist-singularity.webp",
        width: 1120,
        height: 980,
        alt: "Two plots showing the smallest singular value of the Jacobian and the manipulability falling to zero as the fifth joint angle goes to zero.",
        caption:
          "Wrist singularity: the Jacobian's smallest singular value and the manipulability go to zero as the joint 5 angle goes to zero.",
        where: "software",
      },
    ],
    links: [{ label: "Code: kuka-kr6-kinematics", href: KUKA }],
    cardImage: {
      src: "/media/kuka-urdf-crosscheck-800.webp",
      width: 800,
      height: 387,
      alt: "The KUKA arm drawn from the DH model and from the generated URDF.",
    },
    seoDescription:
      "A Python kinematics package for the KUKA KR 6 R900 sixx: forward and inverse kinematics, Jacobian, singularities and trajectories, with 39 tests, a data-sheet check and a URDF cross-check.",
    sortOrder: 7,
  },

  /* ── More ─────────────────────────────────────────────────────────── */
  {
    slug: "clida-lidar-motion",
    title: "Point-cloud size and rotation estimation",
    shortTitle: "LiDAR point clouds",
    group: "more",
    where: ["software"],
    dateLabel: "Fall 2024",
    summary:
      "My algorithm work on a junior-design team project: estimating an object's size, orientation and rotation rate from time-of-flight point clouds with Open3D.",
    lead: [
      "This grew out of a junior-design team project at Fort Lewis College (CE 315, Fall 2024). My part was the algorithms: point-cloud dimension and rotation-axis estimation, rotation-rate estimation, and conversion of the sensor vendor's file format.",
      "The public package has four stages: bounding-box size, PCA orientation, a motion gate, and ICP for rotation rate and axis.",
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
    did: [
      "Built the dimension, orientation and rotation-rate estimators.",
      "Built the converter from the vendor's binary format to standard point-cloud files.",
    ],
    limits: [
      "The pipeline has not been checked against independent ground truth on real captures. No accuracy figure is claimed.",
    ],
    credit: ["A team project for CE 315. The package covers my algorithm work, not the team's whole system."],
    media: [
      {
        kind: "image",
        src: "/media/clida-point-cloud.webp",
        srcSmall: "/media/clida-point-cloud-800.webp",
        width: 1600,
        height: 953,
        alt: "A sparse point cloud inside a yellow wireframe box on a dark blue background.",
        caption: "A point cloud with its fitted bounding box.",
        where: "software",
      },
      {
        kind: "image",
        src: "/media/clida-hardware-setup.webp",
        width: 315,
        height: 430,
        alt: "A black box-shaped sensor behind an aluminum plate that holds a red and green ring-shaped part, on an optical table.",
        caption: "Bench hardware from the team project, on an optical table. Low-resolution photo.",
        where: "hardware",
      },
    ],
    links: [{ label: "Code: lidar-pointcloud-motion-pipeline", href: LIDAR }],
    cardImage: {
      src: "/media/clida-point-cloud-800.webp",
      width: 800,
      height: 476,
      alt: "A point cloud with a fitted bounding box.",
    },
    seoDescription:
      "Open3D methods for estimating an object's size, orientation and rotation rate from time-of-flight point clouds, from a junior-design team project.",
    sortOrder: 8,
  },

  {
    slug: "kdur-data-platform",
    title: "Radio station music-library database",
    shortTitle: "Music-library database",
    group: "more",
    where: ["software"],
    dateLabel: "Aug 2024 to Oct 2025",
    summary:
      "A Power Apps music-library database built with the Fort Lewis College radio station, designed for 60+ daily users, plus prototypes of LLM agents that query a Neo4j graph.",
    lead: [
      "Part-time research at Fort Lewis College with Dr. Matthew Welz, as a solo project. I built a Power Apps music-library database with the college radio station, KDUR, designed for 60+ daily users.",
      "I handed it off before deployment when I moved to robotics research. The station has since deployed it on another platform built on my work.",
    ],
    results: [
      {
        label: "Designed for",
        value: "60+ daily users",
        detail: "A design target. I do not have a current user count.",
        where: "software",
      },
    ],
    did: [
      "Built the music-library database and its screens in Power Apps.",
      "Prototyped embedding-based matching of artist names.",
      "Prototyped LLM agents that query a Neo4j graph in natural language.",
    ],
    limits: [
      "Handed off before deployment. The deployed system is the station's, on another platform.",
      "The matching and agent work are prototypes.",
    ],
    credit: ["Paid undergraduate research at Fort Lewis College, advised by Dr. Matthew Welz. A solo project."],
    media: [
      {
        kind: "image",
        src: "/media/kdur-app.webp",
        srcSmall: "/media/kdur-app-800.webp",
        width: 1600,
        height: 894,
        alt: "Home screen of an app titled KDUR Database, with tiles for Songs, Albums, Artists, DJs and Analytics.",
        caption: "Home screen of the music-library app.",
        where: "software",
      },
      {
        kind: "image",
        src: "/media/kdur-graph.webp",
        srcSmall: "/media/kdur-graph-800.webp",
        width: 1600,
        height: 984,
        alt: "A graph view with many colored circular nodes joined by labeled edges.",
        caption: "Graph view from the Neo4j prototype.",
        where: "software",
      },
    ],
    links: [],
    cardImage: {
      src: "/media/kdur-app-800.webp",
      width: 800,
      height: 447,
      alt: "The music-library app's home screen.",
    },
    seoDescription:
      "A Power Apps music-library database built with the Fort Lewis College radio station, designed for 60+ daily users, with LLM-agent prototypes over a Neo4j graph.",
    sortOrder: 9,
  },
];

export const allProjects = [...projects].sort((a, b) => a.sortOrder - b.sortOrder);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function projectsInGroup(group: Project["group"]): Project[] {
  return allProjects.filter((p) => p.group === group);
}
