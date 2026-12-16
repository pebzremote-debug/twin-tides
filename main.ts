// Twin Tides — entry program (Node 22, standard library only).
//
// The playable game lives in this directory's game/ folder: one static,
// self-contained HTML file a desktop browser loads offline (canvas 2D,
// synthesized WebAudio, no library, no network request). This program
// hands the entry in: it copies game/ and screenshots/ from beside this
// file into the output directory and writes dossier.json there — the
// summary the judge reads — using the vendored make.fun game library.
//
// Run it the way the grader does, with MAKEFUN_OUTPUT_DIR standing in
// for /output outside the grader's container:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Play it locally by serving game/ with any static file server, e.g.
//   python3 -m http.server 8080 --directory game
// then open http://localhost:8080 in a desktop browser.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps: at most 4 screenshots of at most 256 KiB each,
// at most 993 files under game/ totalling at most 48 MiB, no game path
// over 1000 bytes, and dossier text capped at 160 KiB.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log('Twin Tides: dossier written to ' + join(out, 'dossier.json'));
} catch (err) {
  if (err instanceof DossierError) {
    console.error('Twin Tides: dossier refused — ' + err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
