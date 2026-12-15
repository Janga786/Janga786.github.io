import type { Metadata } from "next";
import type { Where } from "@/lib/types";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { headlineResults, profile } from "@/content/profile";
import { getProject, projectsInGroup } from "@/content/projects";
import { email, socials } from "@/content/socials";
import { siteConfig } from "@/content/site-config";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHead } from "@/components/SectionHead";
import { WhereTag } from "@/components/WhereTag";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: siteConfig.homeTitle,
  description: siteConfig.description,
});

const learningItems: { href: string; title: string; where: Where[]; text: string }[] = [
  {
    href: "/projects/k1-navila-research/",
    title: "Reinforcement-learning walking policy",
    where: ["simulation"],
    text: "A 50 Hz walking policy for the Booster K1 humanoid, trained with PPO in Isaac Lab and re-run in a second simulator, MuJoCo, as a sim-to-sim check. It has not yet worked outside simulation; one hardware attempt was aborted.",
  },
  {
    href: "/projects/k1-navila-research/",
    title: "Benchmark and ablation",
    where: ["simulation"],
    text: "With that policy under the pretrained NaVILA model: 18.3% success over 1,077 simulated navigation episodes, below the published 24.4% for the H1 humanoid with a blind (proprioception-only) walking policy. A preregistered 2,400-episode ablation found no significant difference in success rate between its conditions, and two identically configured 300-episode runs disagreed on 11.0% of episodes.",
  },
  {
    href: "/projects/xembench/",
    title: "Imitation-learning baselines on two robot bodies",
    where: ["simulation"],
    text: "Behavior-cloning policies for language-conditioned manipulation on a Franka Panda arm and a Unitree G1 upper body in ManiSkill3, over 6,550 evaluation episodes. With the training wording, the best scored 45% on Push-T, from ManiSkill's published demonstrations, and 17% on box transport. Pick, stack and apple-in-bowl scored 0%, fine-tuning with PPO did not change that, and every transfer cell scored 0%, so transfer is not yet measurable.",
  },
  {
    href: "/projects/k1-navila-research/",
    title: "Pretrained vision-language model on a real robot",
    where: ["hardware"],
    text: "NaVILA is a pretrained 8-billion-parameter navigation model; I did not train it. I built the relay that ran it live on the K1: two episodes with zero teleoperation, about 350 ms per inference, on Booster's built-in walker. A demonstration, not scored.",
  },
  {
    href: "/projects/legacy-robot-restoration-inspection/",
    title: "Detector trained on synthetic data",
    where: ["hardware"],
    text: "A YOLOv8 thermal hotspot detector for solar panels, trained on images from a Blender pipeline I built. With a Baxter arm holding the camera, it flagged an induced hotspot on every saved frame. Qualitative only: no accuracy figure is claimed.",
  },
];

const hardwareItems: { href: string; title: string; where: Where[]; text: string }[] = [
  {
    href: "/projects/embedded-hardware-systems/#fpga",
    title: "FPGA digital logic",
    where: ["coursework", "hardware"],
    text: "Basys 3 (Artix-7), Verilog, Vivado. An HD44780 LCD driver, traffic-light state machines, PicoBlaze soft-processor systems in assembly, and an XADC serial link verified on an oscilloscope.",
  },
  {
    href: "/projects/embedded-hardware-systems/#vlsi",
    title: "CMOS VLSI",
    where: ["coursework", "simulation"],
    text: "An 8-bit ALU (438 transistors), a mirror-adder 8-bit ripple-carry adder and a ring oscillator in a 0.6 µm process, designed and simulated in Electric VLSI and SPICE.",
  },
  {
    href: "/projects/embedded-hardware-systems/#atmega",
    title: "ATmega2560, register-level C",
    where: ["coursework", "hardware"],
    text: "GPIO, PWM, ADC, UART and SPI drivers with timer interrupts on a course board I soldered and brought up, including a 40 kHz ADC sampler and a 38 kHz IR serial link.",
  },
  {
    href: "/projects/embedded-hardware-systems/#custom-board",
    title: "Custom ATmega2560 board",
    where: ["coursework"],
    text: "Schematic capture and 2-layer PCB layout in Autodesk EAGLE. I assembled and programmed it as the controller for a self-balancing robot.",
  },
];

export default function HomePage() {
  const robots = projectsInGroup("robots");
  const [arm, ...otherRobots] = robots;
  const simulation = projectsInGroup("simulation");
  const more = projectsInGroup("more");
  const hardware = getProject("embedded-hardware-systems");

  return (
    <>
      {/* First screen: who, what, three results, how to reach me. */}
      <section className="relative border-b border-line">
        <div aria-hidden="true" className="grid-bg pointer-events-none absolute inset-0" />
        <div className="wrap relative pb-8 pt-7 sm:pb-12 sm:pt-8">
          <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_1fr]">
            <div>
              <h1 className="text-4xl font-semibold tracking-tight text-fg sm:text-5xl">{profile.name}</h1>
              <p className="mt-3 max-w-[46ch] text-[1.0625rem] leading-snug text-fg sm:mt-4 sm:text-xl">
                {profile.who}
              </p>
              <p className="mt-2.5 max-w-[58ch] text-[0.9375rem] leading-relaxed text-muted sm:mt-3 sm:text-lg">
                {profile.what} {profile.whatSoFar}
              </p>
              <p className="mt-2 max-w-[58ch] text-[0.9375rem] leading-relaxed text-muted sm:mt-3 sm:text-lg">
                {profile.availability}
              </p>

              <ul className="mt-5 flex flex-wrap gap-2 sm:mt-5 sm:gap-2.5">
                <li>
                  <a href={siteConfig.resumePdfPath} className="btn btn-primary" aria-label="Resume (PDF)">
                    Resume<span className="hidden sm:inline"> (PDF)</span>
                  </a>
                </li>
                {socials
                  .filter((s) => s.kind !== "email")
                  .map((s) => (
                    <li key={s.href}>
                      <a href={s.href} className="btn">
                        {s.label}
                      </a>
                    </li>
                  ))}
                <li>
                  <a href={`mailto:${email}`} className="btn" aria-label={`Email ${email}`}>
                    <span className="sm:hidden">Email</span>
                    <span className="hidden sm:inline">{email}</span>
                  </a>
                </li>
              </ul>
            </div>

            <figure className="hidden lg:block">
              <div className="overflow-hidden rounded-xl border border-line bg-surface">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/media/arm-lab-800.webp"
                  alt="A black and silver robot arm with green printed parts, raised on a lab bench, with a small depth camera mounted above its gripper."
                  width={800}
                  height={450}
                  loading="lazy"
                  decoding="async"
                  className="block w-full"
                />
              </div>
              <figcaption className="mt-2.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1.5 text-sm text-muted">
                <WhereTag where="hardware" />
                <span>My senior design arm in the lab, with its wrist depth camera.</span>
              </figcaption>
            </figure>
          </div>

          <h2 className="sr-only">Key results</h2>
          <ul className="mt-6 grid md:mt-6 md:grid-cols-3 md:gap-3">
            {headlineResults.map((r) => (
              <li
                key={r.value}
                className="relative border-t border-line py-3 md:rounded-xl md:border md:bg-card md:p-5"
              >
                <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  {r.prefix ? <span className="num text-sm text-muted">{r.prefix}</span> : null}
                  <span className="num text-xl font-medium text-fg md:text-3xl">{r.value}</span>
                  <WhereTag where={r.where} className="ml-auto self-center md:order-first md:mb-1.5 md:ml-0 md:mr-[60%]" />
                </p>
                <p className="mt-1 text-[0.8125rem] leading-snug text-muted md:mt-2 md:text-sm md:leading-relaxed">
                  <Link href={r.href} className="after:absolute after:inset-0 hover:text-fg">
                    {r.text}
                  </Link>
                </p>
              </li>
            ))}
          </ul>
          <p className="border-t border-line pt-3 text-[0.8125rem] leading-snug text-muted md:mt-3 md:border-0 md:pt-0 md:text-sm">
            <Link href="/#learning" className="link font-medium">
              Robot learning
            </Link>
            : in simulation, a PPO walking policy, behavior-cloning baselines and 1,077 navigation benchmark episodes;
            on a real humanoid, a pretrained vision-language model run live.
          </p>
          <p className="mt-1.5 text-[0.8125rem] leading-snug text-muted md:text-sm">
            <Link href="/projects/embedded-hardware-systems/" className="link font-medium">
              Hardware and embedded
            </Link>
            : on the robots, CAN motor bring-up with a 200 Hz loop and a hexapod&apos;s electrical system and C firmware;
            in coursework, FPGA logic in Verilog, CMOS design in SPICE, register-level C on an ATmega2560, and a board I
            designed, assembled and programmed.
          </p>
        </div>
      </section>

      <div className="wrap">
        {/* 01 Real robots */}
        <section id="research" aria-labelledby="robots-h" className="pt-16 sm:pt-20">
          <SectionHead
            index="01"
            id="robots-h"
            title="Real robots"
            lede="Work that ran on physical hardware."
          />
          <div className="grid gap-5">
            {arm ? <ProjectCard project={arm} wide /> : null}
            <div className="grid gap-5 md:grid-cols-3">
              {otherRobots.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </section>

        {/* 02 Robot learning */}
        <section id="learning" aria-labelledby="learning-h" className="pt-16 sm:pt-20">
          <SectionHead
            index="02"
            id="learning-h"
            title="Robot learning"
            lede="Policies I trained and evaluated in simulation, a pretrained model I deployed on a real robot, and a detector I trained on synthetic data."
          />
          <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {learningItems.map((item) => (
              <li key={item.title} className="relative bg-card p-5">
                <p className="mb-2 flex flex-wrap gap-1.5">
                  {item.where.map((w) => (
                    <WhereTag key={w} where={w} />
                  ))}
                </p>
                <h3 className="font-semibold tracking-tight text-fg">
                  <Link href={item.href} className="after:absolute after:inset-0 hover:text-accent">
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
              </li>
            ))}
            <li className="bg-card p-5">
              <p className="label mb-2">Not yet</p>
              <p className="text-sm leading-relaxed text-muted">
                My trained walking policy has not yet worked outside simulation, and no learned controller has run on
                the arm. The arm&apos;s feed-forward uses gravity and friction models I fit to its logs by least squares.
              </p>
            </li>
          </ul>
        </section>

        {/* 03 Hardware and embedded */}
        <section id="systems" aria-labelledby="hardware-h" className="pt-16 sm:pt-20">
          <SectionHead
            index="03"
            id="hardware-h"
            title="Hardware and embedded"
            lede="The layer under the robots: digital logic, transistor-level design, register-level firmware and a board of my own."
          />
          <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
            <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
              {hardwareItems.map((item) => (
                <li key={item.href} className="relative bg-card p-5">
                  <p className="mb-2 flex flex-wrap gap-1.5">
                    {item.where.map((w) => (
                      <WhereTag key={w} where={w} />
                    ))}
                  </p>
                  <h3 className="font-semibold tracking-tight text-fg">
                    <Link href={item.href} className="after:absolute after:inset-0 hover:text-accent">
                      {item.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </li>
              ))}
            </ul>
            <figure>
              <div className="overflow-hidden rounded-xl border border-line bg-surface">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/media/fpga-basys3-oled-800.webp"
                  alt="Close-up of a Basys 3 FPGA board with a small OLED module plugged in, displaying the alphabet and digits."
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="block w-full"
                />
              </div>
              <figcaption className="mt-2.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1.5 text-sm text-muted">
                <WhereTag where="hardware" />
                <span>Basys 3 driving a Pmod OLED module with a character set.</span>
              </figcaption>
            </figure>
          </div>
          {hardware ? (
            <p className="mt-5">
              <Link href={`/projects/${hardware.slug}/`} className="link tap">
                All hardware and embedded work, with repositories and limits
              </Link>
            </p>
          ) : null}
        </section>

        {/* 04 Simulation and software */}
        <section aria-labelledby="simulation-h" className="pt-16 sm:pt-20">
          <SectionHead
            index="04"
            id="simulation-h"
            title="Simulation and software"
            lede="Results that have not left the simulator or the test suite."
          />
          <div className="grid gap-5 md:grid-cols-2">
            {simulation.map((p) => (
              <ProjectCard key={p.slug} project={p} showImage={false} />
            ))}
          </div>
        </section>

        {/* 05 Other work */}
        <section aria-labelledby="more-h" className="pt-16 sm:pt-20">
          <SectionHead index="05" id="more-h" title="Other work" />
          <ul className="divide-y divide-line border-y border-line">
            {more.map((p) => (
              <li key={p.slug} className="relative grid gap-1 py-4 sm:grid-cols-[16rem_1fr] sm:gap-6">
                <h3 className="font-semibold tracking-tight text-fg">
                  <Link href={`/projects/${p.slug}/`} className="after:absolute after:inset-0 hover:text-accent">
                    {p.title}
                  </Link>
                </h3>
                <p className="text-sm leading-relaxed text-muted">{p.summary}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* 06 About and contact */}
        <section aria-labelledby="about-h" className="pt-16 sm:pt-20">
          <SectionHead index="06" id="about-h" title="About and contact" />
          <div className="grid gap-8 md:grid-cols-[1.5fr_1fr]">
            <div className="space-y-4 leading-relaxed text-muted">
              <p>{profile.bio[0]}</p>
              <p>{profile.availability}</p>
              <p>
                <Link href="/about/" className="link tap">
                  More about me
                </Link>
                {" · "}
                <Link href="/writing/" className="link tap">
                  Reports and records
                </Link>
              </p>
            </div>
            <ul className="space-y-1">
              <li>
                <a href={`mailto:${email}`} className="link tap break-all">
                  {email}
                </a>
              </li>
              {socials
                .filter((s) => s.kind !== "email")
                .map((s) => (
                  <li key={s.href}>
                    <a href={s.href} className="link tap">
                      {s.label}
                    </a>
                  </li>
                ))}
              <li>
                <a href={siteConfig.resumePdfPath} className="link tap">
                  Resume (PDF)
                </a>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </>
  );
}
