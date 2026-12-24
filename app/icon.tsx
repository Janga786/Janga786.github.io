import { ImageResponse } from "next/og";

// Required for `output: "export"`: the icon is generated at build time.
export const dynamic = "force-static";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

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
          backgroundColor: "#0b5d4b",
          fontSize: "14px",
          fontWeight: 600,
          color: "#ffffff",
        }}
      >
        JB
      </div>
    ),
    { ...size },
  );
}
