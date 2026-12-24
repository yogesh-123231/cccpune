// Run on your own computer: node scripts/fetch-images.mjs
// Saves every "url" in external-images.json into public/images/external/ and records it as "file".
import fs from "node:fs";

const FILE = "src/features/products/data/external-images.json";
const record = JSON.parse(fs.readFileSync(FILE, "utf8"));
fs.mkdirSync("public/images/external", { recursive: true });

for (const [slug, entry] of Object.entries(record)) {
  if (!entry.url) { delete entry.file; continue; }
  try {
    const res = await fetch(entry.url);
    const type = res.headers.get("content-type") ?? "";
    if (!res.ok || !type.startsWith("image/")) throw new Error(`${res.status} ${type}`);
    const file = `/images/external/${slug}.${type.split("/")[1].split(/[;+]/)[0]}`;
    fs.writeFileSync(`public${file}`, Buffer.from(await res.arrayBuffer()));
    entry.file = file;
    console.log("saved", slug);
  } catch (error) {
    console.log("failed", slug, error.message);
  }
}
fs.writeFileSync(FILE, JSON.stringify(record, null, 1) + "\n");
