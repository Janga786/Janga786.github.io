import { readFile } from "node:fs/promises";
import path from "node:path";

export const ogSize = { width: 1200, height: 630 };

/** Reads a link-preview photo from /assets/og as a data URL. */
export async function ogPhoto(name: string): Promise<string> {
  const file = await readFile(path.join(process.cwd(), "assets/og", `${name}.jpg`));
  return `data:image/jpeg;base64,${file.toString("base64")}`;
}

/** Shared 1200 x 630 card: text on the left, a real photo on the right. */
export function OgCard({ title, lines, photo }: { title: string; lines: string[]; photo: string }) {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", backgroundColor: "#090b0c", color: "#eef1f1" }}>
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
          <div
            style={{
              display: "flex",
              fontSize: title.length > 34 ? 50 : 64,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: -1.5,
            }}
          >
            {title}
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 28 }}>
            {lines.map((line) => (
              <div key={line} style={{ display: "flex", marginBottom: 14, fontSize: 28, lineHeight: 1.35, color: "#a4adb1" }}>
                {line}
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#62e0b5" }}>janga786.github.io</div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img src={photo} width={560} height={630} style={{ width: 560, height: 630, objectFit: "cover" }} />
    </div>
  );
}
