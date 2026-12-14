// Builds the panel bundle (ARC-08): one minified ES module and the licence
// notices of the packages bundled into it. The build is deterministic: the
// same sources and lock file give the same bytes, which CI compares with the
// committed bundle (T-ARC-05).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

import { build } from "esbuild";

const root = dirname(fileURLToPath(import.meta.url));
const outdir = resolve(root, "../custom_components/household_contracts/frontend");
const outfile = join(outdir, "panel.js");
const licenceFile = "panel.js.LICENSE.txt";

const result = await build({
  entryPoints: [join(root, "src/panel.ts")],
  bundle: true,
  format: "esm",
  target: "es2022",
  minify: true,
  legalComments: "none",
  charset: "utf8",
  sourcemap: false,
  metafile: true,
  write: false,
  outfile,
  banner: {
    js: `/*! Household Contracts panel. Licence notices of bundled packages: ${licenceFile} */`,
  },
  logLevel: "warning",
});

// The packages whose code went into the bundle, by their package.json.
const packages = new Map();
for (const input of Object.keys(result.metafile.inputs)) {
  const parts = input.split(/[\\/]/);
  const at = parts.lastIndexOf("node_modules");
  if (at < 0) continue;
  const scoped = parts[at + 1].startsWith("@");
  const nameParts = parts.slice(at + 1, at + (scoped ? 3 : 2));
  const dir = join(root, ...parts.slice(0, at + 1), ...nameParts);
  const name = nameParts.join("/");
  if (!packages.has(name)) packages.set(name, dir);
}

const sections = [...packages.keys()].sort().map((name) => {
  const dir = packages.get(name);
  const meta = JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
  let text;
  for (const file of ["LICENSE", "LICENSE.md", "LICENSE.txt", "license"]) {
    try {
      text = readFileSync(join(dir, file), "utf8");
      break;
    } catch {
      // try the next name
    }
  }
  if (text === undefined) throw new Error(`no licence file for ${name}`);
  const body = text.replace(/\r\n/g, "\n").trim();
  return `${meta.name} ${meta.version} (${meta.license})\n${"-".repeat(72)}\n${body}\n`;
});

const header =
  "Household Contracts panel (panel.js) bundles the following packages.\n" +
  "Their licence notices follow.\n\n";

mkdirSync(outdir, { recursive: true });
for (const file of result.outputFiles) {
  const text = file.text.endsWith("\n") ? file.text : `${file.text}\n`;
  writeFileSync(file.path, text, "utf8");
  const size = Buffer.byteLength(text);
  console.log(`${relative(root, file.path).split(sep).join("/")}: ${size} bytes`);
}
writeFileSync(join(outdir, licenceFile), header + sections.join("\n"), "utf8");
console.log(`${licenceFile}: ${[...packages.keys()].sort().join(", ")}`);
