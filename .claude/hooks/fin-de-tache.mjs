// Hook Stop : quand Claude a fini une tâche qui a touché au site,
// revérifie l'anonymisation puis lance `astro check` et le build.
// En cas de problème, Claude reprend la main pour corriger avant de rendre la tâche.
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { analyser, fichiersModifies, racine, rapport, texteDe } from './anonymisation.mjs';

const entree = JSON.parse(readFileSync(0, 'utf8') || '{}');
// Déjà relancé une fois par ce hook : on laisse Claude terminer pour éviter une boucle.
if (entree.stop_hook_active) process.exit(0);

const git = (args) => {
  try {
    return execFileSync('git', args, { cwd: racine, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  } catch {
    return '';
  }
};

// Rien à vérifier si aucun fichier du site n'a changé.
const CHEMINS = ['src', 'public', 'scripts', 'astro.config.mjs', 'package.json', 'package-lock.json', 'tsconfig.json'];
const etat = git(['status', '--porcelain', '-uall', '--', ...CHEMINS]) + git(['diff', 'HEAD', '--', ...CHEMINS]) + git(['rev-parse', 'HEAD']);
const empreinte = createHash('sha1').update(etat).digest('hex');
const cache = join(tmpdir(), `lumox-fin-de-tache-${createHash('sha1').update(racine).digest('hex').slice(0, 10)}`);
if (existsSync(cache) && readFileSync(cache, 'utf8') === empreinte) process.exit(0);
const base = git(['merge-base', 'HEAD', 'origin/main']).trim();
const enCours = git(['status', '--porcelain', '--', ...CHEMINS]).trim() || (base && git(['diff', '--name-only', base, 'HEAD', '--', ...CHEMINS]).trim());
if (!enCours) process.exit(0);

const problemes = [];

// 1. Anonymisation, sans cache cette fois.
const resultats = [];
for (const fichier of fichiersModifies()) {
  try {
    const trouves = analyser(fichier, await texteDe(fichier));
    if (trouves.length) resultats.push([fichier, trouves]);
  } catch (e) {
    resultats.push([fichier, [`lecture impossible (${e.message}) : vérifie-le à la main`]]);
  }
}
if (resultats.length) problemes.push(rapport(resultats));

// 2. Vérification des types et du contenu, puis construction du site.
const lancer = (commande) => {
  const r = spawnSync(commande, { cwd: racine, shell: true, encoding: 'utf8', env: { ...process.env, FORCE_COLOR: '0', NO_COLOR: '1' } });
  return { ok: r.status === 0, sortie: `${r.stdout ?? ''}\n${r.stderr ?? ''}`.trim() };
};
if (!existsSync(join(racine, 'node_modules'))) {
  const r = lancer('npm ci --no-audit --no-fund');
  if (!r.ok) problemes.push(`npm ci a échoué :\n${r.sortie.slice(-2000)}`);
}
if (!problemes.some((p) => p.startsWith('npm ci'))) {
  for (const [nom, commande] of [
    ['astro check', 'npm run check'],
    ['build', 'npm run build'],
  ]) {
    const r = lancer(commande);
    if (!r.ok) {
      problemes.push(`${nom} a échoué (${commande}) :\n${r.sortie.slice(-3000)}`);
      break;
    }
  }
}

if (problemes.length) {
  process.stderr.write(`Vérification de fin de tâche : à corriger avant de rendre la main.\n\n${problemes.join('\n\n')}\n`);
  process.exit(2);
}
writeFileSync(cache, empreinte);
