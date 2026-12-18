// Hook PostToolUse : après chaque modification de fichier par Claude,
// vérifie l'anonymisation des fichiers du site modifiés.
// Un fichier déjà vérifié n'est pas relu tant que son contenu ne change pas.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { analyser, fichiersModifies, racine, rapport, texteDe } from './anonymisation.mjs';

const hash = (s) => createHash('sha1').update(s).digest('hex');
const cache = join(tmpdir(), `lumox-anonymisation-${hash(racine).slice(0, 10)}.json`);
const vus = existsSync(cache) ? JSON.parse(readFileSync(cache, 'utf8')) : {};

const resultats = [];
for (const fichier of fichiersModifies()) {
  const empreinte = hash(readFileSync(join(racine, fichier)));
  if (vus[fichier] === empreinte) continue;
  try {
    const trouves = analyser(fichier, await texteDe(fichier));
    if (trouves.length) resultats.push([fichier, trouves]);
  } catch (e) {
    resultats.push([fichier, [`lecture impossible (${e.message}) : vérifie-le à la main`]]);
  }
  vus[fichier] = empreinte;
}
writeFileSync(cache, JSON.stringify(vus));

if (resultats.length) {
  // Code 2 : le message est transmis à Claude, qui doit corriger.
  process.stderr.write(rapport(resultats) + '\n');
  process.exit(2);
}
