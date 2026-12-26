import { ImageResponse } from "next/og";

// Required for `output: "export"`: the icon is generated at build time.
export const dynamic = "force-static";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** The site's mark: initials on a dark tile. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0c0f10",
          borderRadius: 7,
          color: "#eef1f1",
          fontSize: 17,
          fontWeight: 700,
          letterSpacing: -0.5,
        }}
      >
        JB
      </div>
    ),
    { ...size },
  );
}
