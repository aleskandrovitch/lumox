// Recherche dans les fichiers du site ce qui ne doit jamais être publié :
// adresses IP, mots de passe, clés et jetons. Utilisé par les deux hooks.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export const racine = process.env.CLAUDE_PROJECT_DIR || process.cwd();

// Dossiers publiés sur le site, et types de fichiers lus.
const DOSSIERS = ['src/', 'public/'];
const EXTENSIONS = /\.(md|mdx|astro|ts|js|mjs|json|txt|html|svg|pdf)$/i;

// Valeurs autorisées malgré tout (une par ligne), par exemple une IP d'exemple
// que tu veux garder. Les lignes qui commencent par # sont ignorées.
const FICHIER_AUTORISE = join(racine, '.claude/anonymisation-autorise.txt');

const IP = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g;
// IP sans risque : boucle locale, « toutes les interfaces » et masques de sous-réseau.
const IP_SANS_RISQUE = /^(0\.0\.0\.0|127\.0\.0\.1|255\.\d+\.\d+\.\d+)$/;

const MOT_DE_PASSE =
  /\b(mot de passe|mots de passe|mdp|password|passwd|pwd|passphrase|secret)\s*(?:[:=]|est|is)\s*["'«]?\s*([^\s"'»,;]+)/gi;
// Une valeur déjà masquée : ****, •••, xxxx, [masqué], <mot de passe>…
const VALEUR_MASQUEE = /^([*•●xX#.\-_]+|\[.*\]?|<.*>?|\(.*\)?|masqu[ée]e?s?|cach[ée]e?s?|redacted|hidden|vide|aucun|non|oui)$/i;

const CLES = [
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/g, 'clé privée'],
  [/\bAKIA[0-9A-Z]{16}\b/g, 'clé AWS'],
  [/\bgh[pousr]_[A-Za-z0-9]{36,}\b/g, 'jeton GitHub'],
  [/\bsk-[A-Za-z0-9_-]{20,}\b/g, 'clé d’API'],
  [/\bxox[abprs]-[A-Za-z0-9-]{10,}\b/g, 'jeton Slack'],
  [/\beyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]+/g, 'jeton JWT'],
  [/AccountKey=[A-Za-z0-9+/=]{20,}/g, 'clé de stockage Azure'],
  [/[?&]sig=[A-Za-z0-9%+/=]{20,}/g, 'signature SAS Azure'],
];

function autorises() {
  if (!existsSync(FICHIER_AUTORISE)) return new Set();
  return new Set(
    readFileSync(FICHIER_AUTORISE, 'utf8')
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith('#')),
  );
}

function git(args) {
  try {
    return execFileSync('git', args, { cwd: racine, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  } catch {
    return '';
  }
}

// Fichiers du site modifiés : changements non commités, plus les commits pas encore sur main.
export function fichiersModifies() {
  const liste = new Set();
  for (const ligne of git(['status', '--porcelain', '-uall', '--', ...DOSSIERS]).split('\n')) {
    if (!ligne.trim() || ligne.startsWith(' D') || ligne.startsWith('D ')) continue;
    liste.add(ligne.slice(3).replace(/^.* -> /, '').replace(/^"|"$/g, ''));
  }
  const base = git(['merge-base', 'HEAD', 'origin/main']).trim();
  if (base) {
    for (const f of git(['diff', '--name-only', '--diff-filter=d', base, 'HEAD', '--', ...DOSSIERS]).split('\n')) {
      if (f.trim()) liste.add(f.trim());
    }
  }
  return [...liste].filter((f) => EXTENSIONS.test(f) && existsSync(join(racine, f)));
}

export async function texteDe(fichier) {
  const chemin = join(racine, fichier);
  if (!/\.pdf$/i.test(fichier)) return readFileSync(chemin, 'utf8');
  const { extractText, getDocumentProxy } = await import('unpdf');
  const pdf = await getDocumentProxy(new Uint8Array(readFileSync(chemin)));
  const { text } = await extractText(pdf, { mergePages: false });
  // Une « ligne » par page pour pouvoir indiquer où se trouve le problème.
  return text.map((t, i) => `[page ${i + 1}] ${t.replace(/\s+/g, ' ')}`).join('\n');
}

const extrait = (ligne, valeur) => {
  const i = ligne.indexOf(valeur);
  return ligne.slice(Math.max(0, i - 40), i + valeur.length + 20).trim();
};

export function analyser(fichier, texte, ok = autorises()) {
  const trouves = [];
  texte.split('\n').forEach((ligne, n) => {
    const ou = /\.pdf$/i.test(fichier) ? (ligne.match(/^\[page \d+\]/)?.[0] ?? '') : `ligne ${n + 1}`;
    for (const [ip] of ligne.matchAll(IP)) {
      if (!IP_SANS_RISQUE.test(ip) && !ok.has(ip)) trouves.push(`${ou} : adresse IP ${ip} (« ${extrait(ligne, ip)} »)`);
    }
    for (const m of ligne.matchAll(MOT_DE_PASSE)) {
      const valeur = m[2];
      if (!VALEUR_MASQUEE.test(valeur) && !ok.has(valeur)) {
        trouves.push(`${ou} : mot de passe possible (« ${extrait(ligne, m[0])} »)`);
      }
    }
    for (const [re, nom] of CLES) {
      for (const [v] of ligne.matchAll(re)) if (!ok.has(v)) trouves.push(`${ou} : ${nom} (« ${v.slice(0, 12)}… »)`);
    }
  });
  return trouves;
}

export function rapport(resultats) {
  const lignes = [
    'ANONYMISATION : des données sensibles semblent présentes dans des fichiers qui seront publiés sur le site.',
    'Règle d’Alex : masquer les mots de passe, les adresses IP et les données techniques sensibles (pas ses infos personnelles déjà publiques).',
    '',
  ];
  for (const [fichier, trouves] of resultats) {
    lignes.push(`${fichier} :`);
    for (const t of trouves.slice(0, 15)) lignes.push(`  - ${t}`);
    if (trouves.length > 15) lignes.push(`  - … et ${trouves.length - 15} autre(s)`);
  }
  lignes.push(
    '',
    'Masque ces valeurs (dans le PDF : refais-le depuis la source anonymisée). Si une valeur est un faux positif ou qu’Alex a choisi de la garder, ajoute-la dans .claude/anonymisation-autorise.txt.',
  );
  return lignes.join('\n');
}
