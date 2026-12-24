import { ImageResponse } from "next/og";
import { getProject, projects } from "@/content/projects";
import { OgCard, ogPhoto, ogSize } from "@/lib/og";

// Link-preview images, generated at build time as real .png files:
// /og/home/card.png and /og/<project-slug>/card.png.
export const dynamic = "force-static";

export function generateStaticParams() {
  return [{ name: "home" }, ...projects.map((project) => ({ name: project.slug }))];
}

export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const photo = await ogPhoto(name);

  if (name === "home") {
    return new ImageResponse(
      (
        <OgCard
          title="Jangara Bliss"
          lines={[
            "Software that runs on real machines: control loops, robot autonomy, and the firmware underneath.",
            "Computer engineering senior. MSE in Robotics at Penn from Fall 2027.",
          ]}
          photo={photo}
        />
      ),
      ogSize,
    );
  }

  const project = getProject(name);
  if (!project) return new Response("Not found", { status: 404 });

  return new ImageResponse(<OgCard title={project.title} lines={["Jangara Bliss", project.dateLabel]} photo={photo} />, ogSize);
}
