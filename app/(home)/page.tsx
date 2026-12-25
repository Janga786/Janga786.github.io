import Link from "next/link";
import { DETECTION_SOURCE, DetectionRecall } from "@/components/DetectionRecall";
import { LoopHistogram } from "@/components/LoopHistogram";
import { RunsTable } from "@/components/RunsTable";
import { SiteFooter } from "@/components/SiteFooter";
import { ThemeToggle } from "@/components/ThemeToggle";
import timing from "@/content/loop-timing.json";
import { experience, internship, profile } from "@/content/profile";
import { ARM, CART, CPP, HEX, K1, RELAY } from "@/content/repos";
import { siteConfig } from "@/content/site-config";
import { email, socials } from "@/content/socials";

const armPage = "/projects/rebot-crack-inspection/";
const humanoidPage = "/projects/k1-navila-research/";

function Identity() {
  return (
    <header className="who">
      <h1>{profile.name}</h1>
      <p className="line">{profile.line}</p>
      <div className="links">
        <a href={siteConfig.resumePdfPath}>Resume (PDF)</a>
        {socials.map((s) => (
          <a key={s.href} href={s.href}>
            {s.label}
          </a>
        ))}
        <a href={`mailto:${email}`}>{email}</a>
      </div>
      <dl className="rows">
        <div>
          <dt>Looking for</dt>
          <dd>
            A {internship.role}. {internship.dates}. U.S. citizen
          </dd>
        </div>
        <div>
          <dt>Now</dt>
          <dd>B.S. Computer Engineering, Fort Lewis College, May 2027. GPA 3.65</dd>
        </div>
        <div>
          <dt>Next</dt>
          <dd>Back in school from Fall 2027: MSE in Robotics, University of Pennsylvania, expected May 2029</dd>
        </div>
        <div>
          <dt>Languages</dt>
          <dd>Python most of all, then C. C++ and Verilog from coursework</dd>
        </div>
        <div>
          <dt>Tools</dt>
          <dd>PyTorch, ROS 2, Isaac Lab, Docker, Git, Linux</dd>
        </div>
      </dl>
      <nav className="site" aria-label="Main">
        <Link href="/projects/">All projects</Link>
        <Link href="/about/">About</Link>
        <ThemeToggle />
      </nav>
    </header>
  );
}

export default function Home() {
  return (
    <>
      <div className="wrap home">
        <Identity />
        <main id="main" tabIndex={-1} className="work">
          <p className="lead">
            In 2026 I built the software that lets a robot arm find a crack in a 3D-printed plate, map it in 3D and trace it, and the relay that let a pretrained vision-language model steer a real humanoid. In simulation I trained a walking policy, ran a benchmark of 1,077 episodes and found bugs in my own evaluator.
          </p>

          <section aria-labelledby="perception">
            <h2 id="perception">Crack detection for a robot arm</h2>
            <div className="pair">
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="photo"
                  src="/media/arm-wrist-view-crack.webp"
                  width={820}
                  height={590}
                  fetchPriority="high"
                  alt="View from the arm's wrist camera: a gray plate with a crack marked in red, and a white line along it."
                />
                <figcaption>
                  The wrist camera&apos;s view in a real run, 15 November. Red is what the crack model marked on the plate. White is the path of the point below the fingertip, as measured by the camera.
                </figcaption>
              </figure>
              <DetectionRecall
                wide={[436, 224]}
                caption={
                  <>
                    {"Found means within 1 mm of the true main crack line; the side branch is not counted. A third image scale brought the average to 86%. I chose the number of scales on these same frames. "}
                    <a href={DETECTION_SOURCE}>Every frame</a>
                  </>
                }
              />
            </div>
            <div className="text">
              <p>
                The crack model is public and pretrained; I didn&apos;t train it. I built what goes around it: a filter that decides which marks are a crack, and the geometry that turns the crack into a path in 3D.
              </p>
              <p>
                On 30 October the arm&apos;s first search picked the wrong target, the printed caption under a photo of a crack. The model was as sure of the caption as of the crack, 0.89 for both. I added a test for the gaps between letters. Then I moved to a 3D-printed plate with a crack of known shape, so I could measure detection on real images instead of judging it by eye.
              </p>
              <p>
                The first measurement was poor: 47% of the main crack line found, and nothing at all in 2 of 12 frames. In those two a depth check threw the crack away; in the rest the model missed the thin parts. Two fixes took it to 82%. Running the model on a third, larger copy of the image as well took it to 86%, and the detected line is 0.45 mm off on average. The ends of the crack, 0.6 mm wide, are still missed.
              </p>
              <p>
                In 7 of 9 full runs the arm found, mapped and traced the crack. In those seven the camera put the tool a median of 1.0 to 7.2 mm from the crack line. One search rejected the crack because the gripper was right beside it, and once the planner would not send the trace because the plate was too far out.
              </p>
            </div>
            <p className="meta">Python, nnU-Net, depth camera. Senior design, since September 2026. I am the only one working on this arm; my teammate is building a second one.</p>
            <p className="links meta-links">
              <Link href={`${armPage}#perception`}>Write-up</Link>
              <a href={ARM}>Code</a>
              <a href={`${ARM}/blob/32eda02df0a34044dbf669a5047dca457a55bc93/src/crackvision/crack_filter.py`}>
                The crack filter
              </a>
            </p>
          </section>

          <section aria-labelledby="benchmark">
            <h2 id="benchmark">Training and evaluation in simulation</h2>
            <div className="text">
              <p>
                I trained a humanoid&apos;s walking policy, a small neural network that sets 12 leg joints 50 times a second. I used reinforcement learning (PPO) on 4,096 simulated robots at a time. Adding five reward terms at once made it worse; starting over with two worked. Then I ran it under a pretrained navigation model through a published benchmark of 1,077 episodes.
              </p>
              <p>
                In early partial runs about 61% of episodes were cut short, and the cause was mine: the evaluator stopped an episode at a tilt the robot had learned to recover from. Fixing that and a camera start-up bug raised the mean distance walked from 0.81 m to 1.95 m.
              </p>
              <p>
                The first full run still scored under 1%. More fixes and a retrained policy brought it to 18.3%. Published results on this benchmark run from 24.4% to 50.2%; the 24.4% is a humanoid whose walker, like mine, has no camera.
              </p>
              <p>
                Then I ran one setup twice. The success rates were close, but 33 of the 300 episodes ended differently, so a single episode proves little.
              </p>
            </div>
            <RunsTable />
            <p className="meta">
              Python, PyTorch, Isaac Lab. 22 training runs, about 270 GPU-hours of training. Paid summer research, 2026. The policy
              hasn&apos;t worked outside simulation yet.
            </p>
            <p className="links meta-links">
              <Link href={`${humanoidPage}#training`}>Write-up</Link>
              <a href={K1}>Code and records</a>
            </p>
          </section>

          <section aria-labelledby="relay">
            <h2 id="relay">A vision-language model on a real humanoid</h2>
            <div className="beside">
              <div className="text">
                <p>
                  NaVILA, a pretrained 8-billion-parameter model, runs on a workstation GPU, not on the robot. I built the relay that sends the humanoid&apos;s
                  camera frames there and brings the model&apos;s next move back as a velocity for the robot&apos;s built-in walker. If frames
                  arrive faster than they can be sent, only the newest one is kept.
                </p>
                <p>
                  One model call takes about 350 ms; I haven&apos;t measured the full path from camera to robot. If the
                  workstation stops answering for 1.5 seconds, the laptop beside the robot sends zero velocity. It does not notice a frozen model. An
                  early version ran two live episodes with nobody driving, as a demonstration.
                </p>
                <p>
                  A separate ROS 2 program finds a cart with YOLO-World, a pretrained detector. It walks the same robot to it, stops about 1 m away and circles it to read a
                  QR code. About 25 supervised live runs.
                </p>
              </div>
              <figure>
                <video
                  src="/media/k1-walk-to-volleyball.mp4"
                  poster="/media/k1-walk-to-volleyball-poster.webp"
                  width={1280}
                  height={720}
                  controls
                  muted
                  playsInline
                  preload="none"
                  aria-label="A small humanoid robot on a tether walks toward a volleyball in a lab."
                />
                <figcaption>
                  A live episode, May 2026: &ldquo;walk to the volley ball and turn 90 degrees&rdquo;. The model sets the
                  velocity; the maker&apos;s own controller moves the legs. The clip ends before the ball. 10 s, no sound.
                </figcaption>
              </figure>
            </div>
            <p className="meta">Python, TCP, ROS 2. Paid summer research, 2026.</p>
            <p className="links meta-links">
              <Link href={`${humanoidPage}#relay`}>Write-up</Link>
              <a href={`${RELAY}/blob/10680b9704a20b30ab35728f58809c4c5288632d/navila_laptop_relay.py#L586-L678`}>
                Relay code
              </a>
              <a href={CART}>Cart code</a>
            </p>
          </section>

          <section aria-labelledby="arm">
            <h2 id="arm">Control software for the arm</h2>
            <div className="pair">
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="photo"
                  src="/media/arm-wrist-over-plate-800.webp"
                  srcSet="/media/arm-wrist-over-plate-800.webp 800w, /media/arm-wrist-over-plate.webp 1280w"
                  sizes="(min-width: 1080px) 466px, 100vw"
                  width={800}
                  height={450}
                  loading="lazy"
                  decoding="async"
                  alt="A camera and a green gripper on a robot arm's wrist, just above a gray plate with a crack-shaped groove."
                />
                <figcaption>The arm over its 3D-printed test crack. It traces from a few centimeters above and does not touch the plate.</figcaption>
              </figure>
              <LoopHistogram
                wide={[436, 242]}
                caption={
                  <>
                    {`All ${timing.cycles.toLocaleString("en-US")} cycles in the ${timing.runs.length} public logs of whole-arm runs. 1 in 1,000 took longer than ${timing.p999} ms. I don't know yet what causes the slow group. `}
                    <a href={`${ARM}/blob/32eda02df0a34044dbf669a5047dca457a55bc93/evidence/operator/lab-session-2026-11-20/runner_snapshot/demo_move.py#L2088-L2139`}>
                      Code of one cycle
                    </a>
                  </>
                }
              />
            </div>
            <div className="text">
              <p>
                One program plans the motion. Another sends each of seven motors its position, gains and torque over a
                CAN bus, 200 times a second. They are separate processes, so if the vision code stalls or crashes, the motor loop keeps running.
              </p>
              <p>
                Before a command reaches a motor, a guard checks it against joint limits, step size, stopping distance,
                torque and keep-out zones. If one breaks a hard limit, the arm holds still and waits for me. I test the guard with 180,000 random commands, with a simulated arm driven by a deliberately broken planner, and by replaying 34 logged runs. The project has about 1,190 test functions; most run without the arm.
              </p>
              <p>
                In November&apos;s crack runs the loop was slower while the arm held still: on 18 November, 1 cycle in 100 took longer than 17 to 18 ms. The likely cause is a second thread in the same Python process. The clean fix is a separate process, which I haven&apos;t built.
              </p>
            </div>
            <p className="meta">Python, CAN bus, Linux. The same project as the crack detection above.</p>
            <p className="links meta-links">
              <Link href={`${armPage}#processes`}>Write-up</Link>
              <a href={`${ARM}/blob/32eda02df0a34044dbf669a5047dca457a55bc93/packages/arm_guard/src/arm_guard/core.py`}>
                The guard
              </a>
              <a href={`${ARM}/blob/32eda02df0a34044dbf669a5047dca457a55bc93/packages/arm_guard/tests/test_fuzz.py`}>
                Its random tests
              </a>
            </p>
          </section>

          <section aria-labelledby="detector">
            <h2 id="detector">A detector trained on rendered images</h2>
            <div className="beside">
              <div className="text">
                <p>
                  To find overheated cells in solar panels, I built a Blender pipeline that renders thermal images and trained a YOLOv8
                  detector on them. For a check on the real thing, a robot arm held a thermal camera over four small solar modules while I heated
                  one cell with a heat gun. The detector flagged that cell in every saved frame.
                </p>
                <p>
                  That is one hot cell, not an accuracy figure. I withdrew an earlier validation score, because its validation set reused
                  training images.
                </p>
              </div>
              <figure>
                <div className="two">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/media/thermal-hotspot-1.webp"
                    width={212}
                    height={288}
                    loading="lazy"
                    decoding="async"
                    alt="Thermal camera frame of a small panel with one bright cell inside a detection box."
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/media/thermal-hotspot-2.webp"
                    width={212}
                    height={288}
                    loading="lazy"
                    decoding="async"
                    alt="The same panel from farther away, with a detection box on the bright cell."
                  />
                </div>
                <figcaption>Two saved thermal frames, August 2025, with the detector&apos;s box on the heated cell.</figcaption>
              </figure>
            </div>
            <p className="meta">Python, YOLOv8, Blender. Paid summer research, 2025.</p>
            <p className="links meta-links">
              <Link href="/projects/legacy-robot-restoration-inspection/">Write-up</Link>
            </p>
          </section>

          <section aria-labelledby="firmware">
            <h2 id="firmware">Firmware in C</h2>
            <div className="beside">
              <div className="text">
                <p>
                  In course labs I built register-level C programs for an ATmega2560: a sampler built on two interrupts and set
                  to 40,000 samples a second, and an infrared link with checksummed messages, from a lab template. I also designed,
                  assembled and programmed a board of my own.
                </p>
                <p>
                  For a six-legged robot I led a team of four and extended its open-source Arduino firmware. One loop reads the
                  sensors, takes commands and drives 18 servos. If the motion sensor is missing at startup, the robot
                  reports it and walks without heading correction.
                </p>
              </div>
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/media/hexapod-sand-800.webp"
                  width={800}
                  height={561}
                  loading="lazy"
                  decoding="async"
                  alt="A six-legged robot with gray printed legs and blue feet walking on sand."
                />
                <figcaption>The six-legged robot at Great Sand Dunes, April 2026.</figcaption>
              </figure>
            </div>
            <p className="meta">C, Arduino. 2025 to 2026.</p>
            <p className="links meta-links">
              <Link href="/projects/embedded-hardware-systems/">Labs and board</Link>
              <Link href="/projects/hexapod-nasa-challenge/">Six-legged robot</Link>
              <a href={HEX}>Robot code</a>
            </p>
          </section>

          <section aria-labelledby="smaller">
            <h2 id="smaller">Smaller projects</h2>
            <ul className="short">
              <li>
                <Link href="/projects/xembench/">A benchmark for one policy on two robot bodies</Link>, in simulation: 6,550 episodes of
                policies I trained by imitation, some fine-tuned with reinforcement learning. One reached 45% on its task. Every transfer test scored 0%, and the baselines are still too weak to say why.
              </li>
              <li>
                <a href={CPP}>
                  C++17 algorithms
                </a>{" "}
                from coursework: union-find, minimum spanning trees, topological sort, radix sort, Huffman coding.
              </li>
              <li>
                <Link href="/projects/kuka-kr6-kinematics/">Kinematics library</Link> for an industrial arm, in Python,
                with 39 tests in CI.
              </li>
              <li>
                <Link href="/projects/clida-lidar-motion/">Point-cloud algorithms</Link> for an object&apos;s size, orientation and rotation rate, with
                Open3D. Tested on made-up boxes only.
              </li>
              <li>
                <Link href="/projects/embedded-hardware-systems/#fpga">FPGA labs</Link> in Verilog, from coursework, including a serial link I checked on an oscilloscope.
              </li>
              <li>
                <Link href="/projects/legacy-robot-restoration-inspection/#revival">Two dead robot arms</Link> brought back with
                no vendor support. One had a dead CMOS battery.
              </li>
            </ul>
          </section>

          <section aria-labelledby="experience">
            <h2 id="experience">Experience</h2>
            <ul className="jobs">
              {experience.map((job) => (
                <li key={job.title}>
                  <span className="when">{job.dateLabel}</span>
                  <span>
                    <strong>{job.title}</strong>. {job.organization}. {job.short}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="courses">
            <h2 id="courses">Courses</h2>
            <div className="text">
              <p>{profile.courses} Minor in Mathematics.</p>
            </div>
          </section>
        </main>
      </div>
      <SiteFooter />
    </>
  );
}
