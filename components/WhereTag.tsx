import type { Where } from "@/lib/types";

const text: Record<Where, string> = {
  hardware: "Real hardware",
  simulation: "Simulation",
  coursework: "Coursework",
  software: "Software",
};

const tone: Record<Where, string> = {
  hardware: "border-hw/45 bg-hw-soft text-hw",
  simulation: "border-sim/45 bg-sim-soft text-sim",
  coursework: "border-line-strong text-muted",
  software: "border-line-strong text-muted",
};

/** Says where a result ran. Amber for real hardware, cyan for simulation. */
export function WhereTag({ where, className = "" }: { where: Where; className?: string }) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded border px-1.5 py-0.5 font-mono text-[0.6875rem] font-medium uppercase leading-none tracking-[0.06em] ${tone[where]} ${className}`}
    >
      {text[where]}
    </span>
  );
}
