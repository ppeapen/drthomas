import fs from "node:fs";
import path from "node:path";

const dir = "src/assets";
for (const f of fs.readdirSync(dir)) {
  if (!f.endsWith(".asset.json")) continue;
  const fp = path.join(dir, f);
  const j = JSON.parse(fs.readFileSync(fp, "utf8"));
  const name = j.original_filename;
  if (!fs.existsSync(`public/images/${name}`)) {
    console.log("MISSING IMAGE:", name);
    continue;
  }
  j.url = `/drthomas/images/${name}`;
  fs.writeFileSync(fp, JSON.stringify(j, null, 2) + "\n");
  console.log("OK", name);
}