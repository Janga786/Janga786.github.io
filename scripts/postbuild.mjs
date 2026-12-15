// Older pages pointed link previews at /opengraph-image and
// /projects/<slug>/opengraph-image (no file extension). The previews now live
// at /og/<name>/card.png. This keeps the old addresses working after a build.
import { copyFile, readdir } from "node:fs/promises";
import path from "node:path";

const out = path.join(process.cwd(), "out");
const names = await readdir(path.join(out, "og"));

for (const name of names) {
  const card = path.join(out, "og", name, "card.png");
  const legacy =
    name === "home" ? path.join(out, "opengraph-image") : path.join(out, "projects", name, "opengraph-image");
  await copyFile(card, legacy);
}
console.log(`postbuild: kept ${names.length} legacy link-preview addresses`);
