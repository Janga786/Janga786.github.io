import { ImageResponse } from "next/og";
import { getProject, projects } from "@/content/projects";
import type { Where } from "@/lib/types";
import { OgCard, ogPhoto, ogSize } from "@/lib/og";

// Link-preview images, generated at build time as real .png files:
// /og/home/card.png and /og/<project-slug>/card.png.
export const dynamic = "force-static";

export function generateStaticParams() {
  return [{ name: "home" }, ...projects.map((project) => ({ name: project.slug }))];
}

const where: Record<Where, string> = {
  hardware: "REAL HARDWARE",
  simulation: "SIMULATION",
  coursework: "COURSEWORK",
  software: "SOFTWARE",
  analysis: "OFFLINE ANALYSIS",
};

export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;

  if (name === "home") {
    return new ImageResponse(
      (
        <OgCard
          kicker="ROBOTICS · CONTROL · EMBEDDED HARDWARE"
          title="Jangara Bliss"
          titleSize={72}
          lines={[
            "Computer engineering senior, Fort Lewis College.",
            "Incoming MSE in Robotics, University of Pennsylvania (Fall 2027).",
          ]}
          photo={await ogPhoto("home")}
        />
      ),
      ogSize,
    );
  }

  const project = getProject(name);
  if (!project) return new Response("Not found", { status: 404 });

  return new ImageResponse(
    (
      <OgCard
        kicker={project.where.map((w) => where[w]).join(" · ")}
        title={project.title}
        titleSize={project.title.length > 34 ? 46 : 54}
        lines={["Jangara Bliss", project.dateLabel]}
        photo={await ogPhoto(project.slug)}
      />
    ),
    ogSize,
  );
}
