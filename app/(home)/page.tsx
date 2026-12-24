import Link from "next/link";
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
            A {internship.season} internship. Available from {internship.from}.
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
          <dt>Work status</dt>
          <dd>U.S. citizen</dd>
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
            In 2026 I built the program that commands a robot arm&apos;s seven motors 200 times a second, and the relay that let a pretrained AI model on a GPU steer a walking humanoid. I also ran a robot benchmark of 1,077 simulated episodes and found bugs in my own evaluator.
          </p>

          <section aria-labelledby="arm">
            <h2 id="arm">Control software for a robot arm</h2>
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
                  fetchPriority="high"
                  alt="A camera and a green gripper on a robot arm's wrist, just above a gray plate with a crack-shaped groove."
                />
                <figcaption>
                  The arm over its 3D-printed test crack. A public crack model spots it in the image; the software I built maps it and traces it from just above.
                </figcaption>
              </figure>
              <LoopHistogram
                wide={[436, 242]}
                caption={
                  <>
                    {`All ${timing.cycles.toLocaleString("en-US")} cycles in the ${timing.runs.length} public logs of whole-arm runs; p99.9 is ${timing.p999} ms. I don't know yet what causes the slow group. Over whole crack runs on 18 November the p99 was 17 to 18 ms. `}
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
                torque and keep-out zones. If one breaks a hard limit, the arm holds still and waits for me. I test the guard with 180,000 random commands, with a simulated arm driven by a deliberately broken planner, and by replaying 34 logged runs.
              </p>
              <p>
                In November&apos;s crack runs the loop slowed to 10 to 11 ms a cycle in long holds, with gaps of up to 40.6 ms, while a background thread checked the next move. The likely cause is that this check runs inside the motor program, in the same Python process as the loop. While the arm moved, on 15 November, 99% of cycles were 5.2 ms or less.
              </p>
              <p>
                In 7 of 9 full runs the arm found, mapped and traced the crack. One search found nothing, and once the planner would not send the trace because the plate was too far out.
              </p>
            </div>
            <p className="meta">Python, CAN bus. Senior design, since September 2026. I am the only one working on this arm; my teammate is building a second one.</p>
            <p className="links meta-links">
              <Link href={armPage}>Write-up</Link>
              <a href={ARM}>Code</a>
              <a href={`${ARM}/blob/32eda02df0a34044dbf669a5047dca457a55bc93/packages/arm_guard/src/arm_guard/core.py`}>
                The guard
              </a>
              <a href={`${ARM}/blob/32eda02df0a34044dbf669a5047dca457a55bc93/packages/arm_guard/tests/test_fuzz.py`}>
                Its random tests
              </a>
            </p>
          </section>

          <section aria-labelledby="benchmark">
            <h2 id="benchmark">Benchmark pipeline for a simulated humanoid</h2>
            <div className="text">
              <p>
                I ran a pretrained navigation model through 1,077 simulated episodes. In early partial runs about 61% of episodes were cut short, and the cause was mine: the evaluator stopped an episode at a tilt the robot had learned to recover from. Fixing that and a camera start-up bug raised the mean distance walked from 0.81 m to 1.95 m.
              </p>
              <p>
                The first full run still scored under 1%. More fixes and a retrained walking policy brought it to 18.3%. Published results on this benchmark run from 24.4% to 50.2%; the 24.4% is a humanoid whose walker, like mine, has no camera.
              </p>
              <p>
                Then I ran one setup twice. The success rates were close, but 33 of the 300 episodes ended differently. My analysis had a bug too: taking the episodes numbered below 300 picked 195 instead of 300 and counted the rest as failures. The set is now checked on every run.
              </p>
            </div>
            <RunsTable />
            <p className="meta">
              Python, PyTorch, Isaac Lab. Paid summer research, 2026. Simulation only: the walking policy hasn&apos;t
              worked outside it yet.
            </p>
            <p className="links meta-links">
              <Link href={`${humanoidPage}#benchmark`}>Write-up</Link>
              <a href={K1}>Code and records</a>
            </p>
          </section>

          <section aria-labelledby="relay">
            <h2 id="relay">Network relay between a robot and a GPU</h2>
            <div className="beside">
              <div className="text">
                <p>
                  The relay sends a humanoid&apos;s camera frames to a workstation, where NaVILA, a pretrained
                  8-billion-parameter model, picks the next move. The answer goes back as a velocity for the
                  robot&apos;s built-in walker. If frames arrive faster than they can be sent, only the newest one is
                  kept.
                </p>
                <p>
                  One model call takes about 350 ms; I haven&apos;t measured the full path from camera to robot. If the
                  workstation stops answering for 1.5 seconds, the laptop beside the robot sends zero velocity. It does not notice a frozen model. An
                  early version ran two live episodes with nobody driving, as a demonstration.
                </p>
                <p>
                  A separate ROS 2 program walks the same robot to a cart, stops about 1 m away and circles it to read a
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
                  velocity; the maker&apos;s own controller moves the legs. 10 s, no sound.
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
                <Link href="/projects/embedded-hardware-systems/#fpga">FPGA labs</Link> in Verilog, from coursework, including a serial link I checked on an oscilloscope.
              </li>
              <li>
                <Link href="/projects/legacy-robot-restoration-inspection/">Two dead robot arms</Link> brought back with
                no vendor support. One had a flat BIOS battery.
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
              <p>{profile.courses}</p>
            </div>
          </section>
        </main>
      </div>
      <SiteFooter />
    </>
  );
}
