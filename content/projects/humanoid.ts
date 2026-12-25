import type { Project } from "@/lib/types";
import { K1, RELAY, CART } from "@/content/repos";

export const humanoid: Project = {
  slug: "k1-navila-research",
  title: "A vision-language model on a humanoid robot, tested in simulation and live",
  dateLabel: "May to August 2026",
  role: "Solo project. Paid, full-time summer research at Fort Lewis College with Dr. Yiyan Li.",
  stack: "Python, PyTorch, Isaac Lab, ROS 2, TCP.",
  summary:
    "I took one pretrained vision-language model and made it steer a humanoid. In simulation it ran on a walking policy I trained, through a benchmark of 1,077 episodes. On the real robot it ran through a relay to a GPU workstation, on the maker's own walker.",
  code: [
    { label: "Benchmark code and records", href: K1 },
    {
      label: "Relay",
      href: `${RELAY}/blob/10680b9704a20b30ab35728f58809c4c5288632d/navila_laptop_relay.py#L586-L678`,
    },
    { label: "Cart program", href: CART },
  ],
  media: [
    {
      kind: "video",
      src: "/media/k1-walk-to-volleyball.mp4",
      seconds: 10,
      poster: "/media/k1-walk-to-volleyball-poster.webp",
      width: 1280,
      height: 720,
      alt: "A small humanoid robot on a tether walks into view in a lab toward a volleyball on the floor.",
      caption:
        "The real K1 walking toward the volleyball in the lab during the live episode, on a tether, with no teleoperation. The pretrained NaVILA model sets the velocity commands and Booster's built-in walker does the walking.",
    },
    {
      kind: "video",
      src: "/media/k1-relay-live.mp4",
      seconds: 7,
      poster: "/media/k1-relay-live-poster.webp",
      width: 1074,
      height: 1038,
      alt:
        "Screen recording of the relay window: the instruction text, the model's next-action text, the robot's head-camera view of the lab as it walks, and the velocity command and inference time.",
      caption:
        "Seven seconds of the screen recording of my relay during a live episode on the real K1. The instruction is \"walk to the volley ball and turn 90 degrees\". The window shows the robot's head-camera view, the pretrained NaVILA model's next action, the velocity command sent to Booster's built-in walker, and inference times of about 350 ms.",
    },
    {
      kind: "image",
      src: "/media/k1-sim-red-box.webp",
      srcSmall: "/media/k1-sim-red-box-800.webp",
      width: 1200,
      height: 885,
      alt:
        "Simulation view of a small white humanoid on a checkered floor with red, blue and green boxes, and a text overlay showing the instruction and the command.",
      caption:
        "Simulation still: a K1 model on a test floor with the instruction \"walk to the red box\". The overlay shows the language model's step and the velocity command.",
    },
    {
      kind: "image",
      src: "/media/k1-hallway.webp",
      width: 720,
      height: 960,
      alt: "A small black and silver humanoid robot standing in a hallway, facing a volleyball on the floor.",
      caption: "The Booster K1 standing in a hallway, facing a volleyball.",
    },
  ],
  story: [
    {
      id: "model",
      heading: "The model and the robot",
      body: [
        "NaVILA is a pretrained 8-billion-parameter model. It reads camera images and an instruction such as \"walk to the volley ball\" and answers with the next move. I deployed it.",
        "In simulation it steered a walking policy that I trained, which has not yet worked outside simulation. On the real robot, a Booster K1, it steered the walker that Booster ships.",
      ],
    },
    {
      id: "training",
      heading: "Training the walking policy",
      body: [
        "The policy is a small neural network that sets 12 leg joints 50 times a second. It sees the speed it is asked for and the last five steps of the robot's own joint and motion readings, and it has no camera. I trained it with PPO, a reinforcement learning method, in Isaac Lab, on 4,096 simulated robots at a time.",
        "The policy behind the benchmark came out of about ten runs in June. The first one worth keeping walked, but swung its legs out to the side. I added five reward terms at once, and it got worse: it fell and turned too far. Starting over with two new terms worked. A short extra run with one more, for the distance between the feet, stopped the feet from hitting each other.",
        "Later runs were mostly dead ends, and I kept a ledger of why. In one, the policy learned to collect a new reward without walking better. I replaced the reward with a penalty, which worked on the second try, in a later policy that is not the one in the benchmark. The ledger lists 22 training runs, about 270 GPU-hours of training.",
      ],
    },
    {
      id: "benchmark",
      heading: "The bug in my evaluator",
      body: [
        "I added the K1 to a published navigation benchmark and ran the model on it. About 61% of the early episodes were cut short.",
        "The cause was in my own setup. My evaluation config ended an episode when the robot tilted past 0.8 rad, but in training it had been allowed to tilt further and recover. A second bug was in the first model call: it saw one real camera frame and seven black ones.",
        "I raised the limit to 1.3 rad and filled the buffer with real frames before the first call. The mean distance walked went from 0.81 m to 1.95 m. Both fixes went in together, so I can't say how much each one did, and the raw logs of those early runs were not kept. Success was still 0%. The first full run then scored under 1%, and more pipeline fixes and a retrained walking policy brought it to 18.3%.",
      ],
      figure: "benchmark-runs",
      links: [
        { label: "Full results", href: `${K1}/blob/main/FINAL_RESULTS_full1077.md` },
        {
          label: "Record of the fix",
          href: `${K1}/blob/main/EVIDENCE.md#19-tilt-limit-termination-and-image-buffer-warm-up-fix-2026-05-16`,
        },
      ],
    },
    {
      id: "repeat",
      heading: "Do the results repeat?",
      body: [
        "I ran one setup of 300 episodes twice with the same settings. The totals agreed: 15.0% and 16.0%. But 33 of the 300 episodes, 11.0%, changed outcome. So the rate repeats to within a few points, and a single episode does not.",
        "My plan used a paired test. An early probe showed that the same episode can end differently under identical settings, so I switched to an unpaired test, which is more cautious and can miss smaller effects. The amendment is dated 27 July, but I only added it to the plan file on 22 August, after the runs had finished.",
      ],
      links: [
        { label: "Repeatability analysis", href: `${K1}/blob/main/receipts/analysis/ROBUSTNESS.md` },
      ],
    },
    {
      id: "runner",
      heading: "Running a 2,400-episode study",
      body: [
        "For a later study I ran 2,400 episodes, each in its own process and one at a time on one GPU. The runner resumes by checking which result files exist. It kills an episode after 900 seconds, and if a process dies without writing a result, it writes a failure record for it. Every episode has a record; 151 of them are timeouts.",
        "The analysis had a bug too. Episode numbers have gaps, so taking \"numbers below 300\" picked 195 episodes instead of 300 and counted the other 105 as failures. That gave a baseline of 10.0% instead of 17.7%. The set is now built from the data and checked on every run.",
      ],
      links: [
        { label: "Ablation analysis", href: `${K1}/blob/main/receipts/analysis/ANALYSIS.md` },
      ],
    },
    {
      id: "relay",
      heading: "The relay",
      body: [
        "The model runs on a workstation with an RTX 5090, not on the robot. The relay sends the robot's camera frames there and turns each answer into a velocity command for the robot's walker. Messages are length-prefixed JSON plus a JPEG over one TCP connection. If a new frame arrives while the last one is still waiting, it replaces it, so the model gets the newest picture.",
        "One model call takes about 350 ms. That is the call alone. I did not measure the whole path from camera to robot.",
        "The laptop clips every velocity before it sends it. It sends zero if the server has not answered for 1.5 seconds, or if it could not fetch a recent camera frame for 3 seconds. It does not notice a camera that keeps sending the same picture.",
        "In May 2026 it ran two episodes on the real robot with nobody driving. One is on video. This section describes the code as it is now; the May runs used an earlier version.",
      ],
      figure: "relay-flow",
      links: [
        {
          label: "The relay loop",
          href: `${RELAY}/blob/10680b9704a20b30ab35728f58809c4c5288632d/navila_laptop_relay.py#L586-L678`,
        },
        {
          label: "Wire format",
          href: `${RELAY}/blob/10680b9704a20b30ab35728f58809c4c5288632d/navila_protocol.py`,
        },
        {
          label: "Record of the live episodes",
          href: `${K1}/blob/main/receipts/media/LIVE_EPISODE_RECEIPT.md`,
        },
      ],
    },
    {
      id: "cart",
      heading: "Finding a cart and reading its code",
      body: [
        "A separate ROS 2 program walks the same robot to a cart, stops about 1 m away and circles it to read a QR code. I ran it live about 25 times, supervised.",
        "In one run the robot lost sight of the cart up close and walked off toward an old position. The camera reported 10 frames a second, but while the robot stood still its picture changed only about 0.4 times a second. The controller now stops after 2 seconds without a detection, and also when it keeps turning without getting closer.",
      ],
      links: [
        {
          label: "The approach controller",
          href:
            `${CART}/blob/f0363aa1dd1a6a79d71bb161d5268da6f811d9b3/src/k1_qr_nav/k1_qr_nav/cart_track.py#L173-L237`,
        },
        {
          label: "Test on a copy of this logic",
          href: `${CART}/blob/f0363aa1dd1a6a79d71bb161d5268da6f811d9b3/src/k1_qr_nav/test/test_cart_track.py`,
        },
      ],
    },
  ],
  results: [
    {
      label:
        "Simulated benchmark success, 197 of 1,077 episodes, against the published result for a blind H1 humanoid",
      value: "18.3% vs 24.4%",
      detail:
        "VLN-CE-Isaac is the simulated navigation benchmark published with NaVILA; I added the K1 and ran my walking policy under the pretrained model. Success means stopping within the dataset's 3.0 m goal radius (95% Wilson interval 16.1 to 20.7%, episode-level; the episodes share 11 scenes). 69.7% of episodes never came within the radius, and 12.0% reached it but did not stop. The baseline is the paper's H1 with a blind (proprioception-only) walking policy, like mine. The K1 is a different robot with a lower camera, and whether that causes the gap is unresolved. Success weighted by path length (SPL) was 10.9% against a published 21.0%. The model ran with 8-bit weights, and 27 episodes that first timed out were scored on a retry with the time limit doubled.",
      where: "simulation",
      source: { label: "Full results", href: `${K1}/blob/main/FINAL_RESULTS_full1077.md` },
      source2: { label: "Metric output", href: `${K1}/blob/main/receipts/final_metrics_output.txt` },
    },
    {
      label: "Episodes where two identically configured runs disagreed",
      value: "11.0%",
      detail:
        "Two 300-episode runs, 15.0% and 16.0%. Only 48% of the successes seen in either run occurred in both (Cohen's kappa 0.58). The same 300 episodes scored 17.7% in the original benchmark run, which used a different graphics driver. The ablation was preregistered; this repeatability analysis was not, and is exploratory.",
      where: "simulation",
      source: { label: "Repeatability analysis", href: `${K1}/blob/main/receipts/analysis/ROBUSTNESS.md` },
      source2: { label: "Ablation analysis", href: `${K1}/blob/main/receipts/analysis/ANALYSIS.md` },
    },
    {
      label: "Preregistered ablation, 2,400 episodes: success rate against image transform and camera height",
      value: "no difference found",
      detail:
        "My change from a paired to an unpaired test was added to the plan after the runs had finished. Four conditions of 300 episodes used different image transforms on the camera frame before it reaches the model (stretch, run twice, crop and pad); six of 200 set the camera height between 0.60 and 1.50 m. No difference in success rate was significant after Holm correction, and success showed no monotone trend with camera height (p = 0.41). The design could reliably detect only differences above about nine points at 300 episodes, and about eleven at 200. A fixed 900 s wall-clock limit also cut conditions off unequally: 2.0% of episodes timed out in one and 12.3% in another. A 10-episode pilot had suggested that with a cropped image the robot reached goals but did not stop; at 300 episodes the effect ran the other way (p = 0.008, exploratory), so I withdrew that explanation.",
      where: "simulation",
      source: { label: "Ablation analysis", href: `${K1}/blob/main/receipts/analysis/ANALYSIS.md` },
      source2: { label: "Robustness notes", href: `${K1}/blob/main/receipts/analysis/ROBUSTNESS.md` },
    },
    {
      label: "Pretrained NaVILA model live on the real K1, zero teleoperation (a demonstration, not scored)",
      value: "2 episodes",
      detail:
        "May 2026, both on Booster's built-in walker. One is on video; the second was not filmed and is documented in the project record. No navigation score is claimed.",
      where: "hardware",
      source: { label: "Record of the live episodes", href: `${K1}/blob/main/receipts/media/LIVE_EPISODE_RECEIPT.md` },
    },
    {
      label: "Cart-seek stack on the real K1, operator-supervised (no success rate claimed)",
      value: "about 25 live runs",
      detail:
        "YOLO-World finds the cart, and Booster's walker does the walking. The orbit worked on the real robot. The run logs, the video and the QR decoder used are not in the public repository.",
      where: "hardware",
      source: { label: "Stack README", href: `${CART}/blob/main/README.md` },
    },
    {
      label: "My trained walking policy outside simulation (one hardware attempt, aborted)",
      value: "not yet",
      detail:
        "A 50 Hz policy I trained with PPO in Isaac Lab. It walks without vision: the camera feeds only the NaVILA model. I re-ran it in a second simulator, MuJoCo, as a sim-to-sim check. In simulation it stalls when it touches a wall, and I have not yet diagnosed why.",
      where: "hardware",
      source: { label: "Policy and run description", href: `${K1}/blob/main/FINAL_RESULTS_full1077.md` },
      source2: {
        label: "Evidence ledger, item 20",
        href: `${K1}/blob/main/EVIDENCE.md#20-walking-policy-stalls-on-wall-contact-june-2026`,
      },
    },
  ],
  limits: [
    "My trained walking policy has not yet worked outside simulation. One hardware attempt was aborted. In a simulated wall test it marched in place when jammed against the wall; the raw output of that test was not kept.",
    "NaVILA is a pretrained model. I deployed it; I did not train it.",
    "The relay does not detect a hung model. The server would go on answering with its last command until a person or a time limit stopped the run.",
    "18.3% is a simulation result and sits below the published baselines for other robots.",
    "A rendering defect found after the benchmark run can put the robot's own head and arm in its camera view. Its effect on the 18.3% is not measured.",
  ],
  credit: [
    "NaVILA and the VLN-CE-Isaac benchmark are other groups' published work. The K1 and its built-in walker are Booster Robotics products.",
    "My walking policies took 22 training runs, about 270 GPU-hours of training. The policy behind the 18.3% came from the June series of about ten runs. The training task sits inside Booster Robotics' booster_train code, and PPO comes from the rsl_rl library.",
  ],
  seoDescription:
    "A 1,077-episode simulated benchmark and the bugs I found in my own evaluator, plus a relay that let a pretrained vision-language model steer a real humanoid robot from a GPU workstation.",
};
