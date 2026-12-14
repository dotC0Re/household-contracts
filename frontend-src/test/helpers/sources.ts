/**
 * The panel's TypeScript sources for the source scans of the tests (texts,
 * SEC-10, SEC-11). The scan is recursive, so a module moved into a folder
 * stays covered (ARC-15).
 */

import { readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

/** The `src/` folder of the panel. */
export const SRC = join(import.meta.dirname, "../../src");

/** Every `.ts` file below `src/`, as a path relative to it with `/`, and its text. */
export function sourceFiles(): { file: string; source: string }[] {
  const files: { file: string; source: string }[] = [];
  const walk = (dir: string): void => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (entry.name.endsWith(".ts")) {
        files.push({ file: relative(SRC, path).split(sep).join("/"), source: readFileSync(path, "utf8") });
      }
    }
  };
  walk(SRC);
  return files.sort((a, b) => a.file.localeCompare(b.file));
}
