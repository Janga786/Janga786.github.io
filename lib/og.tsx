import { readFile } from "node:fs/promises";
import path from "node:path";

export const ogSize = { width: 1200, height: 630 };

/** Reads a link-preview photo from /public/og as a data URL. */
export async function ogPhoto(name: string): Promise<string> {
  const file = await readFile(path.join(process.cwd(), "public/og", `${name}.jpg`));
  return `data:image/jpeg;base64,${file.toString("base64")}`;
}

/** Shared 1200 x 630 card: text on the left, a real photo on the right. */
export function OgCard({
  kicker,
  title,
  lines,
  photo,
  titleSize = 60,
}: {
  kicker: string;
  title: string;
  lines: string[];
  photo: string;
  titleSize?: number;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        backgroundColor: "#0b0e13",
        color: "#e8ebf1",
      }}
    >
      <div
        style={{
          width: 640,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 48px 52px 64px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 20, letterSpacing: 2, color: "#7aa5ff" }}>{kicker}</div>
          <div
            style={{
              display: "flex",
              marginTop: 22,
              fontSize: titleSize,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -1.5,
            }}
          >
            {title}
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 26 }}>
            {lines.map((line) => (
              <div
                key={line}
                style={{ display: "flex", marginBottom: 12, fontSize: 25, lineHeight: 1.32, color: "#a7b0c0" }}
              >
                {line}
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 20, color: "#8792a8" }}>janga786.github.io</div>
      </div>
      <div style={{ width: 560, height: "100%", display: "flex", borderLeft: "1px solid rgba(148,163,184,0.3)" }}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={photo} width={560} height={630} style={{ width: 560, height: 630, objectFit: "cover" }} />
      </div>
    </div>
  );
}
