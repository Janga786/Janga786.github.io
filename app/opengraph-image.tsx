import { ImageResponse } from "next/og";
import { OgCard, ogPhoto, ogSize } from "@/lib/og";

// Required for `output: "export"`: the image is generated at build time.
export const dynamic = "force-static";

export const alt =
  "Jangara Bliss: computer engineering senior at Fort Lewis College, incoming MSE in Robotics student at the University of Pennsylvania. Photo of a robot arm with a wrist depth camera.";
export const size = ogSize;
export const contentType = "image/png";

export default async function OpenGraphImage() {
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
    { ...size },
  );
}
