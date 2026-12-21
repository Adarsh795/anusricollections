import { mkdir, readdir, stat } from "node:fs/promises";
import { dirname } from "node:path";
import sharp from "sharp";

for (const file of await readdir("public", { recursive: true })) {
  if (!file.endsWith(".png")) continue;
  const src = "public/" + file;
  for (const width of [480, 960, 1440]) {
    const dest = "public/responsive/" + file + "." + width + ".webp";
    const previous = await stat(dest).catch(() => null);
    if (previous && previous.mtimeMs > (await stat(src)).mtimeMs) continue;
    await mkdir(dirname(dest), { recursive: true });
    await sharp(src)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 86 })
      .toFile(dest);
  }
}
