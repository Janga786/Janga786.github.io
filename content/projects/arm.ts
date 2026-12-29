import type { Project } from "@/lib/types";
import { GH, ARM } from "@/content/repos";

export const arm: Project = {
  slug: "rebot-crack-inspection",
  title: "Perception and control for a robot arm",
  dateLabel: "September 2026 to present",
  role:
    "Senior design at Fort Lewis College. I am the only one working on this arm; a teammate is building a second one.",
  stack: "Python, a pretrained nnU-Net on the GPU, a depth camera, CAN bus, Linux.",
  summary:
    "A robot arm that finds a 3D-printed crack with its wrist camera, maps it in 3D and traces it. I built the perception around a public crack model, the planner, and the Python program that commands seven motors 200 times a second. 7 of 9 full runs finished.",
  code: [
    { label: "Repository", href: ARM },
    {
      label: "The crack filter",
      href: `${ARM}/blob/32eda02df0a34044dbf669a5047dca457a55bc93/src/crackvision/crack_filter.py`,
    },
    {
      label: "The guard",
      href: `${ARM}/blob/32eda02df0a34044dbf669a5047dca457a55bc93/packages/arm_guard/src/arm_guard/core.py`,
    },
    {
      label: "Its random tests",
      href: `${ARM}/blob/32eda02df0a34044dbf669a5047dca457a55bc93/packages/arm_guard/tests/test_fuzz.py`,
    },
  ],
  media: [
    {
      kind: "video",
      src: "/media/arm-inspection-run.mp4",
      seconds: 50,
      poster: "/media/arm-inspection-run-poster.webp",
      width: 1280,
      height: 720,
      alt:
        "Replay of an inspection run: three wrist-camera views with the crack highlighted, a 3D view of the arm planning its path, the trace along the crack with distance readouts, and a results summary.",
      caption:
        "Replay of one full run on the real arm (15 Nov 2026), built from the arm's own camera frames and logs. The 3D arm is drawn from logged joint data; it is not footage. The on-screen numbers are from that single run, which used the earlier feed-forward. The 21 Nov session figures are in the table above.",
    },
    {
      kind: "image",
      src: "/media/arm-wrist-over-plate.webp",
      srcSmall: "/media/arm-wrist-over-plate-800.webp",
      width: 1280,
      height: 720,
      alt:
        "Close view of the arm's wrist: a black camera housing and a green gripper hovering a few centimeters above a gray plate with a crack-shaped groove.",
      caption: "The wrist camera and gripper over the 3D-printed crack plate.",
    },
    {
      kind: "image",
      src: "/media/arm-lab.webp",
      srcSmall: "/media/arm-lab-800.webp",
      width: 1600,
      height: 900,
      alt:
        "A black and silver robot arm with green printed parts, raised on a lab bench, with a small depth camera mounted above its gripper.",
      caption: "The arm in the lab, with the depth camera mounted on the wrist above the gripper.",
    },
    {
      kind: "video",
      src: "/media/arm-over-plate.mp4",
      seconds: 19,
      poster: "/media/arm-over-plate-poster.webp",
      width: 512,
      height: 288,
      alt:
        "Short phone clip of the arm holding its wrist camera over the crack plate from several angles, then folding back.",
      caption:
        "Phone clip of the arm at the crack plate: the wrist camera hovers over the plate, seen from a few angles, then the arm folds back to rest. Low resolution, with cuts.",
    },
    {
      kind: "image",
      src: "/media/arm-wrist-camera.webp",
      srcSmall: "/media/arm-wrist-camera-800.webp",
      width: 1600,
      height: 1200,
      alt:
        "A small stereo depth camera in a black 3D-printed bracket on the arm's wrist, with a blue USB cable attached.",
      caption: "The wrist depth camera (Intel RealSense D405) in its printed bracket.",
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
    },
    {
      kind: "video",
      src: "/media/rebot-kinematics-live.mp4",
      seconds: 102,
      poster: "/media/rebot-kinematics-live-poster.webp",
      width: 540,
      height: 960,
      alt: "The arm rising from a folded pose and sweeping its wrist and gripper through a sequence of poses.",
      caption:
        "Kinematics check on the arm, October 2026: a sequence of commanded poses. No crack plate in this clip.",
    },
  ],
  story: [
    {
      id: "job",
      heading: "The job",
      body: [
        "The task is to find a crack in the wrist camera's image, turn it into a path in 3D, and follow that path from a few centimeters above the plate.",
        "The arm is a commercial kit with six joints and a gripper. I assembled it from parts, wired it, gave each motor its ID over a serial adapter, and set the joint zeros. Each of its seven motors has its own driver, which holds the position it was last given. My program has to give every motor a new command every 5 ms: a position, a speed, two gains and a torque. A wrong command moves a real arm, and a missing one leaves the motors following the last.",
      ],
    },
    {
      id: "perception",
      heading: "Finding the crack",
      body: [
        "The wrist camera gives a color image and a depth image. A public crack model, an nnU-Net used with its released weights, marks the crack pixels in the color image. I didn't train or fine-tune it. Its output alone is not safe to follow: on my first search it also marked a wire, the edge of a photo and a line of print.",
        "So every marked region goes through a filter. A region stays only if the model is confident, if it is long and thin, if it is darker than what is around it, if it lies in the surface, and if it is within the camera's working range of 7 to 50 cm.",
        "That was not enough on 30 October. The arm's first search on real hardware chose the caption printed under a photo of a crack. The letters were three or four pixels tall, so a line of print looked like one thin dark stripe, and the model gave it 0.89, the same as the crack. But print is interrupted by the gaps between letters, and a crack is not. A test for those gaps now rejects all nine caption regions in my saved frames and none of the eight crack regions. I set its threshold on those same frames.",
      ],
      links: [
        {
          label: "The crack filter",
          href: `${ARM}/blob/32eda02df0a34044dbf669a5047dca457a55bc93/src/crackvision/crack_filter.py`,
        },
        {
          label: "The test for print",
          href: `${ARM}/blob/32eda02df0a34044dbf669a5047dca457a55bc93/src/crackvision/text_veto.py`,
        },
      ],
      media: [
        {
          kind: "image",
          src: "/media/arm-wrist-view-crack.webp",
          width: 820,
          height: 590,
          alt:
            "View from the arm's wrist camera: a gray plate with a branching crack marked in red, a white line along it, and the tip of the gripper at the bottom.",
          caption:
            "The wrist camera's view during a real run, 15 Nov 2026, with the results drawn on it. Red: what the crack model marked on the plate. White line: the path so far of the point below the fingertip, as measured by the camera. Blue: that point now. White ring: the fingertip.",
        },
      ],
    },
    {
      id: "scoring",
      heading: "Scoring it on real frames",
      body: [
        "Until then I had judged detection on real images by eye. I moved to a 3D-printed plate with a crack of known shape, and four holes that show where the plate is in the image. For 12 frames from the arm's runs on 11 November, that gives the true crack line to compare with.",
        "The code I had lost the crack completely in 2 of the 12 frames, and found 47% of the main crack line on average. In those two frames a depth check had rejected the crack as raised above the surface, because it fitted one plane to everything around the crack. It now uses the main surface only. The second fix runs the model on an enlarged copy of the image as well, which recovers the thin parts. Together they found 82%. With a third scale it is 86%, and the detected line is 0.45 mm from the true one on average. These figures leave out the crack's side branch.",
        "My target was 90%, and I missed it. The ends of the crack are 0.6 mm wide, and the model does not see them from 13 to 24 cm away. I also chose the number of scales on these same 12 frames, so 86% may be a little high. A third scale costs time too: 2.5 seconds for a frame instead of 1.7, measured on one frame. So the arm uses three scales for its close scan, and one while it searches.",
      ],
      figure: "detection",
      links: [
        {
          label: "Every frame",
          href: `${ARM}/blob/32eda02df0a34044dbf669a5047dca457a55bc93/evidence/perception/real-plate-2026-11-12/crack_detection_real.md`,
        },
        {
          label: "The scoring code",
          href: `${ARM}/blob/32eda02df0a34044dbf669a5047dca457a55bc93/src/crackvision/specimen_eval.py`,
        },
      ],
    },
    {
      id: "mapping",
      heading: "From pixels to a path in 3D",
      body: [
        "The filtered region is thinned to a line one pixel wide and turned into an ordered path with branches. Then each pixel needs a place in 3D.",
        "The depth image can't give that at the crack itself. On this plate the camera reads only 5 to 11% of the groove's real depth, because its stereo matching fills the groove in. So the program fits small planes to the depth beside the crack and finds where each pixel's line of sight meets the plane. That puts the path on the surface and also gives the direction the tool should point. On 140 rendered test images it placed every point of the path. The first version, which read the depth in a ring around each pixel, placed 77%.",
      ],
      links: [
        {
          label: "The lift to 3D",
          href: `${ARM}/blob/32eda02df0a34044dbf669a5047dca457a55bc93/src/crackvision/crack_path3d.py`,
        },
        {
          label: "Groove depth on the real plate",
          href: `${ARM}/blob/32eda02df0a34044dbf669a5047dca457a55bc93/evidence/perception/real-plate-2026-11-12/README.md`,
        },
      ],
    },
    {
      id: "audit",
      heading: "A 7 cm error in the camera pose",
      body: [
        "On 11 November the tool passed a median 3.2 and 4.2 mm from the crack in two runs, which looked good. In another run, planned from higher up, it was 13.9 mm off. I rebuilt each plan from the logs and measured it against the crack's position on the plate. The planned paths were 64 to 87 mm to the side.",
        "The model of how the camera is mounted was about 70 mm wrong. A wrong tool point and a tilted approach pushed the other way, so the errors mostly canceled, and from higher up they did not.",
        "I estimated the camera's pose again from data and added a check that uses only the camera. In the nine full runs after that, seven traced the crack, with a camera-measured median offset of 1.0 to 7.2 mm. In the other two, one search found no crack, and the planner held back one trace because the plate was too far out. The crack's true position here comes from a camera pose I fitted to the same views, so this is a consistency check, not an independent one.",
      ],
      links: [
        {
          label: "The audit",
          href:
            `${ARM}/blob/main/evidence/operator/smooth-run-2026-11-11/trace_accuracy_audit_2026-11-12/README.md`,
        },
      ],
    },
    {
      id: "processes",
      heading: "Planner and motor program",
      body: [
        "Planning and motor control run as separate processes. The planner takes camera frames, runs the crack model on the GPU and writes the next piece of motion to a file. It writes to a temporary file and then renames it, so the runner never reads half a file. The runner checks the piece and answers accepted or refused. If the vision code stalls or crashes, the motor loop keeps running.",
        "The runner also refuses to start if the motor library is the wrong version, the guard is not loaded, the port is busy or the arm is not in its folded rest position.",
      ],
      figure: "arm-flow",
      links: [
        {
          label: "The file hand-off in the planner",
          href: `${ARM}/blob/32eda02df0a34044dbf669a5047dca457a55bc93/src/crackvision/smooth_run.py#L462-L471`,
        },
        {
          label: "One cycle of the motor loop (snapshot from 21 Nov)",
          href:
            `${ARM}/blob/32eda02df0a34044dbf669a5047dca457a55bc93/evidence/operator/lab-session-2026-11-20/runner_snapshot/demo_move.py#L2088-L2139`,
        },
      ],
    },
    {
      id: "timing",
      heading: "Loop timing",
      body: [
        "The loop sleeps until the next 5 ms mark, so a median of 5.0 ms says little. The slow cycles matter more. In October's logs, 346 of 200,630 cycles took between 12.1 and 16.6 ms, about one every three seconds. If the loop had only woken up late, the next cycle would have been short, because the schedule stays fixed. That never happened, so the time is lost while the cycle does its work, or while the operating system interrupts it. I have not timed the steps separately, so I don't know the cause yet.",
        "The crack runs in November were slower in one phase. In the full runs of 15 November, 99% of cycles were 5.2 ms or less while the arm moved, and the worst was 20 ms. In long holds, while the program prepared the next piece of motion, the average cycle was 10 to 11 ms and the p99 21 to 22 ms. Over whole runs on 18 November the p99 was 17 to 18 ms.",
        "In those holds a background thread checks the next piece. It runs in the same Python process as the loop, and both need Python's interpreter lock. That is the likely cause; the logs don't prove it, and an earlier note of mine also lists the camera and the vision model. In one 9-second hold on 11 November, no gap passed 10 ms for the first 4.7 seconds, with the planner already running the vision model. The long gaps began when the next piece arrived to be checked. After those runs I made the check pause regularly and shortened the interval at which Python switches threads. The figures from 15 and 18 November are from after that change, and on 21 November the longest gap in each crack-trace run was still 24 to 35 ms. A separate process would be the clean fix, and I have not built it.",
        "If a gap passes 50 ms, the runner stops the task and parks the arm. This is an ordinary Ubuntu workstation, not a real-time system. A late cycle costs little while the arm holds still, because each motor keeps its last position. About a third of October's slow cycles came while the arm was following a path, and I have not measured what they cost there.",
      ],
      figure: "loop",
      links: [
        {
          label: "The run logs",
          href: `${ARM}/tree/32eda02df0a34044dbf669a5047dca457a55bc93/evidence/operator`,
        },
        {
          label: "The script behind this chart",
          href: `${GH}/Janga786.github.io/blob/main/scripts/loop_timing.py`,
        },
        {
          label: "November timing analysis",
          href: `${ARM}/blob/main/evidence/operator/smooth-run-2026-11-11/log_analysis_2026-11-12/README.md`,
        },
      ],
    },
    {
      id: "guard",
      heading: "The command guard",
      body: [
        "Every command my programs send goes through a small package, arm_guard, before it reaches the bus. It rejects numbers that are not finite, then checks joint limits, step size, stopping distance, gains and torque, keep-out zones, and how old the last feedback is. A target that breaks a rule is not sent. The guard sends a hold instead and waits for me.",
        "The rules are pure functions: they touch no clock and no bus, so they are easy to test. One test throws 60,000 random commands at the per-joint limits, three times over with different seeds, and fails if an unsafe one gets through. About 12,000 of the 180,000 are accepted, and each of those is checked again against the limits. Another drives a simulated arm from a deliberately broken planner and fails if the arm leaves its limits or enters a keep-out zone by more than 10 mm. A third replays 34 logged runs from the real arm, most of them single-joint moves: 33 must be accepted, and one that went past a joint limit must be refused. I measured the guard's cost once, at about 0.55 ms per seven-motor cycle.",
        "What happens after a fault depends on what still works. If the arm can still be controlled, it parks slowly. If the guard tripped, it holds until I say so. If a motor stops answering, the program holds for half a second and switches everything off. If the program itself dies, the motors keep following their last command until someone cuts the power: they have no timeout set, and the guard dies with the program.",
      ],
      links: [
        {
          label: "The rules",
          href: `${ARM}/blob/32eda02df0a34044dbf669a5047dca457a55bc93/packages/arm_guard/src/arm_guard/core.py`,
        },
        {
          label: "Random tests",
          href: `${ARM}/blob/32eda02df0a34044dbf669a5047dca457a55bc93/packages/arm_guard/tests/test_fuzz.py`,
        },
        {
          label: "Replay tests",
          href: `${ARM}/blob/32eda02df0a34044dbf669a5047dca457a55bc93/packages/arm_guard/tests/test_replay.py`,
        },
      ],
    },
    {
      id: "friction",
      heading: "Gravity and friction model",
      body: [
        "The gripper lagged behind its planned path because the motors were fighting gravity and friction. I fit a model of both to 16 logged runs and added its torque to each command. On 21 November, nine traces with it averaged 2.0 mm rms, against 4.8 mm over three traces with my earlier version.",
        "That is the distance between where the gripper should be and where the joint encoders put it. It is not the distance to the crack. The camera read that at about 6 mm with the new model and 3.7 mm with the earlier one, and I have not verified why.",
      ],
      figure: "trace-error",
    },
    {
      id: "filter",
      heading: "Kalman filter, logging only",
      body: [
        "A small Kalman filter combines the camera with the joint encoders to estimate how far the tool is from the crack, and rejects outlier readings. It has run live, but its estimates are only logged. Nothing it computes moves the arm.",
      ],
    },
  ],
  results: [
    {
      label: "Full inspection runs that traced along the crack, 15 to 18 Nov",
      value: "7 of 9",
      detail:
        "A full run searches for the crack, scans it, plans and traces, from scratch. After I re-estimated the camera's pose from data, 7 of the 9 full runs finished their trace. Of the other two, one found no crack in its search, and in one the planner did not send the trace, because the plate was too far out for the torque limit I set on joint 2. In the seven the camera measured a median offset from the crack of 1.0 to 7.2 mm. In all seven, the first three to five camera frames read 13 to 33 mm off, while the tool was still on its way to the start of the crack. After that the largest reading in a run was 4 to 12 mm. One plate, moved by a few centimeters between some runs, traced from a hover with no contact. These are counts, not a success rate for cracks in general.",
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
      label: "Detected crack line against the true one, 12 real camera frames, 11 Nov",
      value: "0.45 mm mean error",
      detail:
        "0.98 mm at the 95th percentile. 86% of the main crack line was found within 1 mm, 80% in the worst frame, against my target of 90%. The side branch is not counted. Pixel precision is 0.83. Frames taken by the arm at 13 to 24 cm and scored afterwards on a workstation. The public model as released, with my filter and three image scales, the setting for the arm's close scan. The number of scales was chosen on the same 12 frames, so this is not a held-out score. One 3D-printed plate.",
      where: "hardware",
      source: {
        label: "Every frame",
        href: `${ARM}/blob/32eda02df0a34044dbf669a5047dca457a55bc93/evidence/perception/real-plate-2026-11-12/crack_detection_real.md`,
      },
    },
    {
      label: "Crack-trace runs that executed their trace, 21 Nov",
      value: "27 of 29",
      detail:
        "A separate count from the 21 Nov session. Each run searched, scanned and planned again from scratch, but the session did not score whether each trace stayed on the crack. The runner refused the other two runs when its 30-second pre-trace check did not finish. The same plate, taped in one place for the session, traced from a hover with no contact.",
      where: "hardware",
      source: {
        label: "Session record, 21 Nov",
        href: `${ARM}/blob/main/evidence/operator/lab-session-2026-11-20/README.md`,
      },
    },
    {
      label: "Period of the control loop, October 2026: the 13 whole-arm run logs in the public repository",
      value: "5.1 ms at p99, 16.6 ms worst",
      detail:
        "Runs from 17 to 30 October, 200,630 cycles, mostly test motions; single-joint tests are left out. Median 5.0 ms, p99.9 12.9 ms. Computed from the time column of the logs, which is exact to 0.1 ms.",
      where: "hardware",
      source: {
        label: "Run logs",
        href: `${ARM}/tree/32eda02df0a34044dbf669a5047dca457a55bc93/evidence/operator`,
      },
    },
    {
      label: "Period of the control loop in the full crack runs, November 2026",
      value: "5.2 ms at p99 moving, 22 ms in long holds",
      detail:
        "Runs of 15 November. Moving: mean 5.02 ms, p99 5.1 to 5.2 ms, worst 15 to 20 ms. Holding for more than 1.5 seconds: mean 10.1 to 11.3 ms, p99 21 to 22 ms, worst 24 to 32 ms. Over whole runs on 18 November the p99 was 16.9 to 18.2 ms. The longest gap in the November logs was 40.6 ms, on 11 November with the on-screen viewer on. Most raw November logs are in my private working repository; for the 11 November runs only the summaries and the analysis are kept there. The linked records are public.",
      where: "hardware",
      source: {
        label: "Timing by phase",
        href: `${ARM}/blob/32eda02df0a34044dbf669a5047dca457a55bc93/docs/motion/CONTROL_RESEARCH_2026-11-17.md#L136-L147`,
      },
      source2: {
        label: "18 Nov, four runs",
        href: `${ARM}/blob/32eda02df0a34044dbf669a5047dca457a55bc93/evidence/operator/lab-session-2026-11-18/analysis/after_all.txt`,
      },
    },
    {
      label:
        "Encoder-based tracking error on the crack trace: fitted friction model (9 traces) against the earlier feed-forward (3)",
      value: "2.0 vs 4.8 mm rms",
      detail:
        "In a 74-run session on 21 Nov 2026, nine repeated traces averaged 2.0 mm rms with the friction model, against 4.8 mm over three traces with the earlier feed-forward (my gravity model plus a flat friction term). Encoder-based: the error is the distance between the gripper position computed from the measured joint angles and the one computed from the commanded angles. The model was fit to runs logged on 11 and 15 Nov, so none of these traces is data it was fit to. Most of the difference is at joint 2: its error was 16.9 to 17.7 mrad rms with the earlier feed-forward and 3.4 to 6.4 mrad with the friction model.",
      where: "hardware",
      source: {
        label: "Per-run table",
        href: `${ARM}/blob/main/evidence/operator/lab-session-2026-11-20/analysis/block_tables.md`,
      },
    },
    {
      label:
        "Wrist-camera check, same session: sideways offset of the tool from the crack, friction model (not yet explained)",
      value: "about 6 mm",
      detail:
        "The 2.0 mm above is how closely the joints followed the plan. This is a different measurement: where the camera saw the tool relative to the crack. It read about 6 mm to the side of the centerline with the friction model (15 runs, 4.4 to 7.5 mm) and 3.7 mm with the earlier feed-forward (3 runs, 2.1 to 5.2 mm). So better joint tracking did not bring the tool closer to the crack. Each run plans its trace again, so the camera number includes the plan. The cause is not verified; the candidates are the plan's plane fit, the plate having been re-placed, and the camera calibration.",
      where: "hardware",
      source: {
        label: "Session record",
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
        "Same 21 Nov session, two test curves, 10 runs each with the friction model (2.35 and 2.51 mm rms). 77 to 88% of the remaining mean-squared error repeated from run to run: error that a better model or a learned correction could, in principle, remove. This is an offline analysis of the logs and a ceiling for a repeated path, not something a controller achieved. No learned controller has run on the arm. The analysis and its result are in my private working repository.",
      where: "hardware",
      source: {
        label: "Per-run table, 21 Nov",
        href: `${ARM}/blob/main/evidence/operator/lab-session-2026-11-20/analysis/block_tables.md`,
      },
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
  limits: [
    "If the motor program dies, the motors keep following their last command until someone cuts the power. They have no timeout set.",
    "One 3D-printed plate on a bench. No concrete and no bridge, for the detection as well as the tracing. The tool hovers above the plate and does not touch it.",
    "Code that calls the motor library's C interface directly would go around the guard.",
    "The camera read the tool about 6 mm to the side of the crack's centerline on 21 Nov with the friction model, and 3.7 mm with the earlier feed-forward. The cause is not verified.",
    "The nine friction-model traces and the three earlier-feed-forward traces ran in separate blocks of the 21 Nov session, in random order within each block. They were not interleaved. The motors also warmed up during the session (rotors at 23 to 36 °C through run 21, up to 44 °C in the later trace and path runs), and the three earlier-feed-forward traces came late, so the two sets differ in temperature too.",
    "I do not claim a calibrated camera-to-arm transform. The camera pose I use is re-estimated from data. I have not yet measured joint 1's rotation against its encoder, and an error there would not show in the encoder-based figures.",
    "The Kalman filter has only run in shadow mode. A disturbance observer I tried did not improve the crack trace on the arm (2.01 mm rms over three runs, against 2.04 mm over nine).",
    "No learned controller has run on the arm.",
  ],
  credit: [
    "Senior design at Fort Lewis College, advised by Dr. Yiyan Li. I work in a two-person team inside a larger senior-design group. My teammate is building a second arm from scratch. I am the only person working on this arm.",
    "The arm (Seeed Studio reBot B601-DM), its Damiao motors and the Intel RealSense D405 camera are commercial products. The crack-segmentation weights are the public OpenCrack nnU-Net, used as released; I did not train them.",
    "The open-source motorbridge library sends the CAN messages, through a USB-to-CAN adapter. I built what decides and checks each command.",
  ],
  seoDescription:
    "A robot arm that finds, maps and traces a 3D-printed crack: the filter around a public crack model, its score on real camera frames, the path in 3D, and the 200 Hz loop that drives the motors.",
};
