import Link from "next/link";
import { preload } from "react-dom";
import { BenchmarkRange } from "@/components/BenchmarkRange";
import { DETECTION_SOURCE, DetectionRecall } from "@/components/DetectionRecall";
import { FlowList } from "@/components/Flow";
import { IconArrow, IconDownload, IconGitHub, IconLinkedIn, IconMail, IconOut } from "@/components/Icons";
import { LoopHistogram } from "@/components/LoopHistogram";
import { LoopVideo } from "@/components/LoopVideo";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { relayFlow } from "@/content/flows";
import timing from "@/content/loop-timing.json";
import { courseList, experience, internship, profile } from "@/content/profile";
import { ARM, CART, CPP, HEX, K1, RELAY } from "@/content/repos";
import { siteConfig } from "@/content/site-config";
import { email, socials } from "@/content/socials";

const armPage = "/projects/rebot-crack-inspection/";
const humanoidPage = "/projects/k1-navila-research/";
const detectorPage = "/projects/legacy-robot-restoration-inspection/";
const ARM_AT = ARM + "/blob/32eda02df0a34044dbf669a5047dca457a55bc93";

const icons: Record<string, React.ReactNode> = { GitHub: <IconGitHub />, LinkedIn: <IconLinkedIn /> };

function Stats({ items }: { items: [value: string, what: string][] }) {
  return (
    <ul className="stats">
      {items.map(([value, what]) => (
        <li key={value}>
          <b>{value}</b>
          <span>{what}</span>
        </li>
      ))}
    </ul>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags" aria-label="Built with">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function WriteUp({ href }: { href: string }) {
  return (
    <Link href={href} className="arrow">
      Read the write-up
      <IconArrow />
    </Link>
  );
}

const smaller: { title: string; href: string; text: string }[] = [
  {
    title: "A benchmark for one policy on two robot bodies",
    href: "/projects/xembench/",
    text: "In simulation: 6,550 episodes of policies I trained by imitation, some fine-tuned with reinforcement learning. One reached 45% on its task. Every transfer test scored 0%, and the baselines are still too weak to say why.",
  },
  {
    title: "C++17 algorithms",
    href: CPP,
    text: "From coursework: union-find, minimum spanning trees, topological sort, radix sort, Huffman coding.",
  },
  {
    title: "Kinematics library",
    href: "/projects/kuka-kr6-kinematics/",
    text: "For an industrial arm, in Python, with 39 tests in CI.",
  },
  {
    title: "Point-cloud algorithms",
    href: "/projects/clida-lidar-motion/",
    text: "For an object's size, orientation and rotation rate, with Open3D. Tested on made-up boxes only.",
  },
  {
    title: "FPGA labs",
    href: "/projects/embedded-hardware-systems/#fpga",
    text: "In Verilog, from coursework, including a serial link I checked on an oscilloscope.",
  },
  {
    title: "Two dead robot arms",
    href: detectorPage + "#revival",
    text: "Brought back with no vendor support. One had a dead CMOS battery.",
  },
];

export default function Home() {
  // The first picture on the page is the clip's poster frame.
  preload("/media/arm-wrist-loop-poster.webp", { as: "image", fetchPriority: "high" });
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-grid">
              <div className="hero-copy">
                <p className="pill">
                  <i />
                  Looking for a {internship.short}
                </p>
                <h1 id="hero-h" className="display">
                  I build perception and machine learning software for robots.
                </h1>
                <p className="hero-sub">
                  I&apos;m <b>{profile.name}</b>, a robotics engineer and computer engineering senior at Fort Lewis College. I start the
                  MSE in Robotics at the University of Pennsylvania in Fall 2027.
                </p>
                <div className="cta">
                  <a className="btn primary" href={siteConfig.resumePdfPath}>
                    <IconDownload />
                    Resume (PDF)
                  </a>
                  {socials.map((s) =>
                    s.label === "GitHub" ? (
                      <a key={s.href} className="btn gh" href={s.href} aria-label={s.label}>
                        {icons[s.label]}
                        <span className="txt">{s.label}</span>
                      </a>
                    ) : (
                      <a key={s.href} className="btn icon" href={s.href} aria-label={s.label} title={s.label}>
                        {icons[s.label]}
                        <span className="lbl">{s.label}</span>
                      </a>
                    ),
                  )}
                  <a className="btn icon" href={"mailto:" + email} aria-label={"Email " + email} title="Email">
                    <IconMail />
                    <span className="lbl">Email</span>
                  </a>
                </div>
              </div>
              <div className="hero-media">
                <div className="shot main">
                  <span className="chip">What the arm&apos;s camera sees</span>
                  <LoopVideo
                    src="/media/arm-wrist-loop.mp4"
                    poster="/media/arm-wrist-loop-poster.webp"
                    width={960}
                    height={600}
                    label="Frames from the arm's wrist camera: a gray plate with a crack marked in red, and a white line that grows along it."
                  />
                </div>
                <div className="hero-under">
                  <div className="shot thumb">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/media/arm-wrist-over-plate-800.webp"
                      width={800}
                      height={450}
                      decoding="async"
                      alt="A camera and a green gripper on a robot arm's wrist, just above a gray plate with a crack-shaped groove."
                    />
                  </div>
                  <p className="small hero-note">
                    Above: the wrist camera&apos;s frames from a real run on 15 November 2026. Red is what the crack model marked on the
                    plate. White is the path of the point below the fingertip, as measured by the camera. Left: the arm over its
                    3D-printed test crack.
                  </p>
                </div>
              </div>
              <ul className="proof" aria-label="Measured results">
                <li>
                  <b>7 of 9</b>
                  <span>full runs in which the arm found, mapped and traced the crack</span>
                </li>
                <li>
                  <b>0.45 mm</b>
                  <span>mean error of the detected line, in 12 real camera frames</span>
                </li>
                <li>
                  <b>18.3%</b>
                  <span>success on a simulated benchmark, up from under 1%; published results start at 24.4%</span>
                </li>
              </ul>
            </div>
            <dl className="strip">
              <div>
                <dt>Looking for</dt>
                <dd>
                  A {internship.role}.<span>{internship.dates}. U.S. citizen.</span>
                </dd>
              </div>
              <div>
                <dt>Now</dt>
                <dd>
                  B.S. Computer Engineering, Fort Lewis College<span>May 2027. GPA 3.65. Minor in Mathematics</span>
                </dd>
              </div>
              <div>
                <dt>Next</dt>
                <dd>
                  MSE in Robotics, University of Pennsylvania<span>Back in school from Fall 2027, expected May 2029</span>
                </dd>
              </div>
              <div>
                <dt>Works in</dt>
                <dd>
                  Python most of all, then C. C++ and Verilog from coursework<span>PyTorch, ROS 2, Isaac Lab, Docker, Git, Linux</span>
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="section wrap" aria-labelledby="work-h">
          <header className="sec-head">
            <h2 id="work-h">Selected work</h2>
            <p className="lead">
              In 2026 I built the software that lets a robot arm find a crack in a 3D-printed plate, map it in 3D and trace it, and the
              relay that let a pretrained vision-language model steer a real humanoid. In simulation I trained a walking policy, ran a
              benchmark of 1,077 episodes and found bugs in my own evaluator.
            </p>
          </header>

          <article className="feature" aria-labelledby="perception">
            <header className="feature-head">
              <p className="kicker">
                <span className="num">01</span>Perception
              </p>
              <h3 id="perception">Crack detection for a robot arm</h3>
              <p className="feature-lead">
                I built what goes around a public, pretrained crack model that I didn&apos;t train: a filter that decides which marks
                are a crack, and the geometry that turns the crack into a path in 3D.
              </p>
            </header>
            <div className="feature-media reveal">
              <figure>
                <div className="frame">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/media/arm-wrist-view-crack.webp"
                    width={820}
                    height={590}
                    loading="lazy"
                    decoding="async"
                    alt="View from the arm's wrist camera: a gray plate with a crack marked in red, and a white line along it."
                  />
                </div>
                <figcaption>
                  The wrist camera&apos;s view in a real run, 15 November. Red is what the crack model marked on the plate. White is the
                  path of the point below the fingertip, as measured by the camera.
                </figcaption>
              </figure>
              <DetectionRecall
                wide={[640, 250]}
                caption={
                  <>
                    {"Found means within 1 mm of the true main crack line; the side branch is not counted. A third image scale brought the average to 86%. I chose the number of scales on these same frames. "}
                    <a href={DETECTION_SOURCE}>Every frame</a>
                  </>
                }
              />
            </div>
            <div className="feature-body">
              <p>
                On 30 October the arm&apos;s first search picked the wrong target, the printed caption under a photo of a crack. I added
                a test for the gaps between letters. Then I moved to a 3D-printed plate with a crack of known shape, so I could measure
                detection on real images instead of judging it by eye.
              </p>
              <p>
                The first measurement was poor: 47% of the main crack line found, and nothing at all in 2 of 12 frames. Two fixes took
                it to 82%, and running the model on a third, larger copy of the image took it to 86%. The ends of the crack, 0.6 mm
                wide, are still missed.
              </p>
              <Stats
                items={[
                  ["0.45 mm", "mean error of the detected line, in 12 real camera frames"],
                  ["86%", "of the main crack line found, against my target of 90%"],
                  ["7 of 9", "full runs found, mapped and traced the crack; in those the camera put the tool a median of 1.0 to 7.2 mm from the crack line"],
                ]}
              />
              <Tags items={["Python", "nnU-Net, pretrained", "Depth camera", "2026"]} />
              <p className="meta">
                Senior design, since September 2026. I am the only one working on this arm; my teammate is building a second one.
              </p>
              <p className="actions">
                <WriteUp href={armPage + "#perception"} />
                <a href={ARM}>Code</a>
                <a href={ARM_AT + "/src/crackvision/crack_filter.py"}>The crack filter</a>
              </p>
            </div>
          </article>

          <article className="feature flip" aria-labelledby="benchmark">
            <header className="feature-head">
              <p className="kicker">
                <span className="num">02</span>Machine learning
              </p>
              <h3 id="benchmark">Training and evaluation in simulation</h3>
              <p className="feature-lead">
                I trained a humanoid&apos;s walking policy, a small neural network that sets 12 leg joints 50 times a second. I used
                reinforcement learning (PPO) on 4,096 simulated robots at a time. Adding five reward terms at once made it worse;
                starting over with two worked.
              </p>
            </header>
            <div className="feature-media reveal">
              <figure>
                <div className="frame">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/media/k1-sim-red-box.webp"
                    srcSet="/media/k1-sim-red-box-800.webp 800w, /media/k1-sim-red-box.webp 1200w"
                    sizes="(min-width: 960px) 660px, 100vw"
                    width={1200}
                    height={885}
                    loading="lazy"
                    decoding="async"
                    alt="Simulation view of a small white humanoid on a checkered floor with red, blue and green boxes, and a text overlay showing the instruction and the command."
                  />
                </div>
                <figcaption>
                  Simulation still: the humanoid&apos;s model on a test floor with the instruction &ldquo;walk to the red box&rdquo;. The
                  overlay shows the language model&apos;s step and the velocity command.
                </figcaption>
              </figure>
              <BenchmarkRange
                wide={640}
                caption="1,077 episodes each. The line through my final run is its 95% interval, 16.1% to 20.7%. Published results on this benchmark run from 24.4% to 50.2%; the 24.4% is a humanoid whose walker, like mine, has no camera."
              />
            </div>
            <div className="feature-body">
              <p>
                Then I ran it under a pretrained navigation model through a published benchmark of 1,077 episodes. In early partial
                runs about 61% of episodes were cut short, and the cause was mine: the evaluator stopped an episode at a tilt the robot
                had learned to recover from.
              </p>
              <p>
                The first full run still scored under 1%. More fixes and a retrained policy brought it to 18.3%. Then I ran one setup
                twice. The success rates were close, but 33 of the 300 episodes ended differently, so a single episode proves little.
              </p>
              <Stats
                items={[
                  ["18.3%", "success over 1,077 simulated episodes, from under 1%"],
                  ["33 of 300", "episodes ended differently between two identical runs"],
                  ["22", "training runs, about 270 GPU-hours of training"],
                ]}
              />
              <Tags items={["Python", "PyTorch", "Isaac Lab", "PPO", "2026"]} />
              <p className="meta">Paid summer research, 2026. The policy hasn&apos;t worked outside simulation yet.</p>
              <p className="actions">
                <WriteUp href={humanoidPage + "#training"} />
                <a href={K1}>Code and records</a>
              </p>
            </div>
          </article>

          <article className="feature" aria-labelledby="relay">
            <header className="feature-head">
              <p className="kicker">
                <span className="num">03</span>Robot autonomy
              </p>
              <h3 id="relay">A vision-language model on a real humanoid</h3>
              <p className="feature-lead">
                NaVILA, a pretrained 8-billion-parameter model, runs on a workstation GPU, not on the robot. I built the relay that
                sends the humanoid&apos;s camera frames there and brings the model&apos;s next move back as a velocity for the
                robot&apos;s built-in walker. If frames arrive faster than they can be sent, only the newest one is kept.
              </p>
            </header>
            <div className="feature-media reveal">
              <figure>
                <div className="frame">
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
                </div>
                <figcaption>
                  A live episode, May 2026: &ldquo;walk to the volley ball and turn 90 degrees&rdquo;. The model sets the velocity; the
                  maker&apos;s own controller moves the legs. The clip ends before the ball. 10 s, no sound.
                </figcaption>
              </figure>
              <FlowList title="How a camera frame becomes a step" steps={relayFlow.steps} caption={relayFlow.caption} />
            </div>
            <div className="feature-body">
              <p>
                If the workstation stops answering for 1.5 seconds, the laptop beside the robot sends zero velocity. It does not notice
                a frozen model. An early version ran two live episodes with nobody driving, as a demonstration.
              </p>
              <p>
                A separate ROS 2 program finds a cart with YOLO-World, a pretrained detector. It walks the same robot to it, stops
                about 1 m away and circles it to read a QR code.
              </p>
              <Stats
                items={[
                  ["~350 ms", "for one model call; I haven't measured the full path from camera to robot"],
                  ["2", "live episodes with nobody driving; a demonstration, not scored"],
                  ["~25", "supervised live runs of the cart program"],
                ]}
              />
              <Tags items={["Python", "TCP", "ROS 2", "YOLO-World, pretrained", "2026"]} />
              <p className="meta">Paid summer research, 2026.</p>
              <p className="actions">
                <WriteUp href={humanoidPage + "#relay"} />
                <a href={RELAY + "/blob/10680b9704a20b30ab35728f58809c4c5288632d/navila_laptop_relay.py#L586-L678"}>Relay code</a>
                <a href={CART}>Cart code</a>
              </p>
            </div>
          </article>

          <article className="feature flip" aria-labelledby="arm">
            <header className="feature-head">
              <p className="kicker">
                <span className="num">04</span>Control
              </p>
              <h3 id="arm">Control software for the arm</h3>
              <p className="feature-lead">
                One program plans the motion. Another sends each of seven motors its position, gains and torque over a CAN bus, 200
                times a second. They are separate processes, so if the vision code stalls or crashes, the motor loop keeps running.
              </p>
            </header>
            <div className="feature-media reveal">
              <figure>
                <div className="frame">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/media/arm-lab.webp"
                    srcSet="/media/arm-lab-800.webp 800w, /media/arm-lab.webp 1600w"
                    sizes="(min-width: 960px) 660px, 100vw"
                    width={1600}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    alt="A black and silver robot arm with green printed parts, raised on a lab bench, with a small depth camera mounted above its gripper."
                  />
                </div>
                <figcaption>The arm in the lab, with the depth camera mounted on the wrist above the gripper.</figcaption>
              </figure>
              <LoopHistogram
                wide={[640, 270]}
                caption={
                  <>
                    {"All " +
                      timing.cycles.toLocaleString("en-US") +
                      " cycles in the " +
                      timing.runs.length +
                      " public logs of whole-arm runs. 1 in 1,000 took longer than " +
                      timing.p999 +
                      " ms. I don't know yet what causes the slow group. November's crack runs were slower. "}
                    <a href={ARM_AT + "/evidence/operator/lab-session-2026-11-20/runner_snapshot/demo_move.py#L2088-L2139"}>
                      Code of one cycle
                    </a>
                  </>
                }
              />
            </div>
            <div className="feature-body">
              <p>
                Before a command reaches a motor, a guard checks it against joint limits, step size, stopping distance, torque and
                keep-out zones. If one breaks a hard limit, the arm holds still and waits for me. I test the guard with 180,000 random
                commands, with a simulated arm driven by a deliberately broken planner, and by replaying 34 logged runs.
              </p>
              <p>
                In November&apos;s crack runs the loop was slower while the arm held still: on 18 November, 1 cycle in 100 took longer
                than 17 to 18 ms. The likely cause is a second thread in the same Python process. The clean fix is a separate process,
                which I haven&apos;t built.
              </p>
              <Stats
                items={[
                  ["200 Hz", "motor loop in Python, for seven motors over a CAN bus"],
                  ["180,000", "random commands in the guard's tests"],
                  ["~1,190", "test functions in the project; most run without the arm"],
                ]}
              />
              <Tags items={["Python", "CAN bus", "Linux", "2026"]} />
              <p className="meta">The same project as the crack detection above.</p>
              <p className="actions">
                <WriteUp href={armPage + "#processes"} />
                <a href={ARM_AT + "/packages/arm_guard/src/arm_guard/core.py"}>The guard</a>
                <a href={ARM_AT + "/packages/arm_guard/tests/test_fuzz.py"}>Its random tests</a>
              </p>
            </div>
          </article>

          <div className="duo">
            <article className="card reveal" aria-labelledby="detector">
              <div className="card-media thermal">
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
              <div className="card-body">
                <p className="kicker">
                  <span className="num">05</span>Detection
                </p>
                <h3 id="detector">
                  <Link href={detectorPage}>A detector trained on rendered images</Link>
                </h3>
                <p>
                  To find overheated cells in solar panels, I built a Blender pipeline that renders thermal images and trained a YOLOv8
                  detector on them. For a check on the real thing, a robot arm held a thermal camera over four small solar modules while
                  I heated one cell with a heat gun. The detector flagged that cell in every saved frame.
                </p>
                <p>
                  That is one hot cell, not an accuracy figure. I withdrew an earlier validation score, because its validation set
                  reused training images.
                </p>
                <Tags items={["Python", "YOLOv8", "Blender", "2025"]} />
                <p className="actions meta">
                  Paid summer research, 2025. Two saved thermal frames, August 2025, with the detector&apos;s box on the heated cell.
                </p>
              </div>
            </article>

            <article className="card reveal" aria-labelledby="firmware">
              <div className="card-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/media/hexapod-sand-800.webp"
                  width={800}
                  height={561}
                  loading="lazy"
                  decoding="async"
                  alt="A six-legged robot with gray printed legs and blue feet walking on sand."
                />
              </div>
              <div className="card-body">
                <p className="kicker">
                  <span className="num">06</span>Firmware
                </p>
                <h3 id="firmware">
                  <Link href="/projects/embedded-hardware-systems/">Firmware in C</Link>
                </h3>
                <p>
                  In course labs I built register-level C programs for an ATmega2560: a sampler built on two interrupts and set to
                  40,000 samples a second, and an infrared link with checksummed messages, from a lab template. I also designed,
                  assembled and programmed a board of my own.
                </p>
                <p>
                  For a six-legged robot I led a team of four and extended its open-source Arduino firmware. One loop reads the sensors,
                  takes commands and drives 18 servos. If the motion sensor is missing at startup, the robot reports it and walks
                  without heading correction.
                </p>
                <Tags items={["C", "Arduino", "2025 to 2026"]} />
                <p className="actions">
                  <Link href="/projects/hexapod-nasa-challenge/">Six-legged robot</Link>
                  <a href={HEX}>Robot code</a>
                  <span className="meta">Photo: Great Sand Dunes, April 2026.</span>
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="section wrap" aria-labelledby="smaller">
          <header className="sec-head">
            <h2 id="smaller">Smaller projects</h2>
          </header>
          <ul className="mini">
            {smaller.map((item) => (
              <li key={item.title}>
                {item.href.startsWith("/") ? (
                  <Link href={item.href}>
                    {item.title}
                    <IconArrow size={14} />
                  </Link>
                ) : (
                  <a href={item.href}>
                    {item.title}
                    <IconOut />
                  </a>
                )}
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
          <p className="actions">
            <Link href="/projects/" className="arrow">
              All projects, with what I measured
              <IconArrow />
            </Link>
          </p>
        </section>

        <section className="section wrap" aria-labelledby="experience">
          <header className="sec-head">
            <h2 id="experience">Experience</h2>
          </header>
          <ul className="timeline">
            {experience.map((job) => (
              <li key={job.title}>
                <span className="when">{job.dateLabel}</span>
                <div>
                  <h3>
                    <Link href={job.href}>{job.title}</Link>
                  </h3>
                  <p className="org">{job.organization}.</p>
                  <p>{job.short}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="section wrap" aria-labelledby="courses">
          <header className="sec-head">
            <h2 id="courses">Courses</h2>
          </header>
          <ul className="courses">
            {courseList.map(([name, grade]) => (
              <li key={name}>
                {name}
                <b>{grade}</b>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
