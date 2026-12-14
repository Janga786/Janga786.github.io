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
        <div className="wrap relative pb-8 pt-7 sm:pb-14 sm:pt-14">
          <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_1fr]">
            <div>
              <h1 className="text-4xl font-semibold tracking-tight text-fg sm:text-5xl">{profile.name}</h1>
              <p className="mt-3 max-w-[46ch] text-[1.0625rem] leading-snug text-fg sm:mt-4 sm:text-xl">
                {profile.who}
              </p>
              <p className="mt-2.5 max-w-[58ch] text-[0.9375rem] leading-relaxed text-muted sm:mt-3 sm:text-lg">
                {profile.what}
              </p>
              <p className="mt-2 max-w-[58ch] text-[0.9375rem] leading-relaxed text-muted sm:mt-3 sm:text-lg">
                {profile.availability}
              </p>

              <ul className="mt-5 flex flex-wrap gap-2 sm:mt-6 sm:gap-2.5">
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

          <h2 className="sr-only">Strongest results</h2>
          <ul className="mt-6 grid md:mt-10 md:grid-cols-3 md:gap-3">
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
            <Link href="/projects/embedded-hardware-systems/" className="link font-medium">
              Hardware and embedded
            </Link>
            : FPGA logic in Verilog, CMOS design in SPICE, register-level C on an ATmega2560, and a board I designed,
            assembled and programmed.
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

        {/* 02 Hardware and embedded */}
        <section id="systems" aria-labelledby="hardware-h" className="pt-16 sm:pt-20">
          <SectionHead
            index="02"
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

        {/* 03 Simulation and software */}
        <section aria-labelledby="simulation-h" className="pt-16 sm:pt-20">
          <SectionHead
            index="03"
            id="simulation-h"
            title="Simulation and software"
            lede="Results that have not left the simulator or the test suite."
          />
          <div className="grid gap-5 md:grid-cols-2">
            {simulation.map((p) => (
              <ProjectCard key={p.slug} project={p} showImage={false} />
            ))}
          </div>
          <p className="mt-5 max-w-[70ch] leading-relaxed text-muted">
            The K1 project also has a simulation half: a 1,077-episode benchmark and a 2,400-episode ablation with a
            repeatability check.{" "}
            <Link href="/projects/k1-navila-research/" className="link tap">
              See the K1 page
            </Link>
          </p>
        </section>

        {/* 04 More */}
        <section aria-labelledby="more-h" className="pt-16 sm:pt-20">
          <SectionHead index="04" id="more-h" title="Other work" />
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

        {/* 05 About and contact */}
        <section aria-labelledby="about-h" className="pt-16 sm:pt-20">
          <SectionHead index="05" id="about-h" title="About and contact" />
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
