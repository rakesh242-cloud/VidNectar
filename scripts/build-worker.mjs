import { readFile, writeFile, mkdir } from "node:fs/promises";
import { resolve, join } from "node:path";

const root = resolve(import.meta.dirname, "..");
const sourcePath = join(root, "worker", "index.js");
const bundlePath = join(root, "vendor", "jspdf", "package", "dist", "jspdf.umd.min.js");
const distPath = join(root, "dist");
const source = await readFile(sourcePath, "utf8");
const bundle = await readFile(bundlePath, "utf8");
const marker = "'__VIDNOTES_PDF_BUNDLE__'";
if (!source.includes(marker)) throw new Error("PDF bundle marker missing");
const built = source.replace(marker, JSON.stringify(bundle));
await mkdir(join(distPath, "server"), { recursive: true });
await mkdir(join(distPath, ".openai"), { recursive: true });
await writeFile(join(distPath, "server", "index.js"), built);
await writeFile(
  join(distPath, ".openai", "hosting.json"),
  await readFile(join(root, ".openai", "hosting.json")),
);
console.log("Built Worker with local PDF library");
