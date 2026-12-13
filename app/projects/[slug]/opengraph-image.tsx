import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { OgCard, ogPhoto, ogSize } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "Project page on Jangara Bliss's site, with a photo or figure from the project.";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

const where = {
  hardware: "REAL HARDWARE",
  simulation: "SIMULATION",
  coursework: "COURSEWORK",
  software: "SOFTWARE",
} as const;

export default async function ProjectOpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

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
    { ...size },
  );
}
