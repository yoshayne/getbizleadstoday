import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, "..", "public", "industries");
mkdirSync(outDir, { recursive: true });

const PHOTOS = [
  { name: "home-healthcare", id: 18271866, width: 500 },
  { name: "business-funding", id: 33175648, width: 500 },
  { name: "landscaping", id: 11364122, width: 500 },
  { name: "income-tax", id: 6863279, width: 500 },
  { name: "car-sales", id: 97079, width: 500 },
  { name: "health-insurance", id: 6578806, width: 500 },
  { name: "life-insurance", id: 30675902, width: 500 },
  { name: "headset-agent", id: 8867176, width: 600 },
];

for (const { name, id, width } of PHOTOS) {
  const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;
  const res = await fetch(url);
  if (!res.ok) {
    console.error(`Failed to fetch ${name}: HTTP ${res.status}`);
    continue;
  }
  const buffer = Buffer.from(await res.arrayBuffer());
  const outPath = path.join(outDir, `${name}.jpg`);
  writeFileSync(outPath, buffer);
  console.log(`Saved ${outPath} (${buffer.length} bytes)`);
}
