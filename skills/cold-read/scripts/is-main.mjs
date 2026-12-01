// Tells a script whether Node started it directly or another module imported it.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

// Both paths are resolved through symlinks, because an installed skill is often reached through a link
// while import.meta.url holds the real path.
export function isMain(moduleUrl, script = process.argv[1]) {
  if (!script) return false;
  try {
    return fs.realpathSync(script) === fs.realpathSync(fileURLToPath(moduleUrl));
  } catch {
    return false;
  }
}
