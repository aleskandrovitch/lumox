// Fabrique la version « clé USB » à partir du site déjà construit (lancé par `npm run build`).
// Même contenu que le site en ligne, mais tout s'ouvre par double-clic, sans serveur ni internet :
//   cle-usb/                        dossier à copier sur la clé
//   dist/portfolio-cle-usb.zip      le même dossier, téléchargeable depuis le site en ligne
//
// Un navigateur est plus strict avec les fichiers locaux qu'avec un site web, d'où :
//   - liens internes relatifs, qui visent toujours un fichier précis (…/index.html) ;
//   - polices intégrées au CSS (Firefox peut refuser les polices locales d'un autre dossier) ;
//   - scripts intégrés aux pages (un module chargé depuis un fichier local est refusé).
// Tout lien interne cassé fait échouer la construction.
import { existsSync, statSync } from 'node:fs';
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, extname, join, posix, relative, sep } from 'node:path';
import { zipSync } from 'fflate';
import config from '../astro.config.mjs';

const SOURCE = 'dist';
const CLE = 'cle-usb';
const SITE = join(CLE, 'site');
const ZIP = 'portfolio-cle-usb.zip';
const EXCLUS = new Set(['.nojekyll', '404.html', ZIP]);
const base = (config.base ?? '').replace(/^\/|\/$/g, '');
const prefixe = base ? `/${base}` : '';
const problemes = [];

async function lister(dossier) {
  const entrees = await readdir(dossier, { withFileTypes: true, recursive: true });
  return entrees.filter((e) => e.isFile()).map((e) => relative(dossier, join(e.parentPath, e.name)).split(sep).join('/'));
}

// '/lumox/competences#C5' vu depuis 'veille/index.html' devient '../competences/index.html#C5'
function versRelatif(adresse, page) {
  const [, chemin, reste] = adresse.match(/^([^?#]*)(.*)$/);
  if (prefixe && chemin !== prefixe && !chemin.startsWith(`${prefixe}/`)) {
    problemes.push(`${page} : lien hors du site (${adresse})`);
    return adresse;
  }
  let cible = decodeURIComponent(chemin.slice(prefixe.length)).replace(/^\/|\/$/g, '');
  const reel = join(SITE, cible);
  if (!cible || (existsSync(reel) && statSync(reel).isDirectory())) cible = posix.join(cible, 'index.html');
  if (!existsSync(join(SITE, cible))) problemes.push(`${page} : fichier introuvable (${adresse})`);
  return posix.relative(posix.dirname(page), cible).split('/').map(encodeURIComponent).join('/') + reste;
}

// Le bloc @font-face sert-il à au moins un caractère du site ?
function policeUtile(bloc, caracteres) {
  const plages = bloc.match(/unicode-range:([^;}]+)/i)?.[1];
  if (!plages) return true;
  return plages.split(',').some((plage) => {
    const [debut, fin = debut] = plage.trim().replace(/^U\+/i, '').split('-');
    const min = parseInt(debut.replaceAll('?', '0'), 16);
    const max = parseInt(fin.replaceAll('?', 'F'), 16);
    return caracteres.some((c) => c >= min && c <= max);
  });
}

async function convertirCss(css, fichier, caracteres) {
  css = css.replace(/@font-face\s*\{[^}]*\}/g, (bloc) => {
    if (!policeUtile(bloc, caracteres)) return '';
    // Le .woff ne sert qu'à de très vieux navigateurs : on garde le .woff2
    return bloc.replace(/,\s*url\([^)]*\.woff["']?\)\s*format\([^)]*\)/g, '');
  });
  const remplacements = new Map();
  for (const [entier, , adresse] of css.matchAll(/url\((["']?)(\/(?!\/)[^"')]+)\1\)/g)) {
    const chemin = join(SITE, versRelatif(adresse, 'index.html').replace(/[?#].*$/, ''));
    if (extname(chemin) === '.woff2' && existsSync(chemin)) {
      const donnees = (await readFile(chemin)).toString('base64');
      remplacements.set(entier, `url(data:font/woff2;base64,${donnees})`);
    } else {
      remplacements.set(entier, `url("${versRelatif(adresse, fichier)}")`);
    }
  }
  for (const [avant, apres] of remplacements) css = css.replaceAll(avant, () => apres);
  return css;
}

async function convertirPage(html, page) {
  // Scripts externes : intégrés à la page
  for (const [balise, attributs, src] of html.matchAll(/<script\b([^>]*?)\ssrc="(\/(?!\/)[^"]+)"[^>]*><\/script>/g)) {
    const chemin = join(SITE, versRelatif(src, 'index.html'));
    if (!existsSync(chemin)) continue;
    const code = await readFile(chemin, 'utf8');
    if (/\bimport\s*(?:[\w{*"'(])|\bfrom\s*["']/.test(code)) {
      problemes.push(`${page} : le script ${src} en importe un autre, il ne marcherait pas depuis une clé`);
    }
    html = html.replace(balise, () => `<script${attributs}>${code.replaceAll('</script', '<\\/script')}</script>`);
  }
  // L'adresse « officielle » n'a de sens qu'en ligne
  html = html.replace(/<link rel="canonical"[^>]*>/, '');
  // href, src, data-url… : toute valeur d'attribut qui est une adresse interne
  html = html.replace(/(\s[\w-]+=")(\/(?!\/)[^"]*)"/g, (_, debut, adresse) => `${debut}${versRelatif(adresse, page)}"`);
  // Télécharger un fichier déjà local ne marche pas partout (erreur dans Firefox) : le lien ouvre
  // le document dans un nouvel onglet, et la visionneuse garde seulement son bouton « Ouvrir ».
  html = html.replace(/<a\b[^>]*\sdownload(?:="[^"]*")?(?=[\s>])[^>]*>/g, (lien) =>
    lien.replace(/\sdownload(?:="[^"]*")?(?=[\s>])/, '').replace(/^<a\b(?!.*\starget=)/s, '<a target="_blank" rel="noopener"'),
  );
  html = html.replace('</head>', '<style>.pdf-viewer .dl{display:none!important}</style></head>');
  if (prefixe && html.includes(`${prefixe}/`)) {
    const i = html.indexOf(`${prefixe}/`);
    problemes.push(`${page} : adresse non convertie (…${html.slice(Math.max(0, i - 40), i + 60)}…)`);
  }
  return html;
}

await rm(CLE, { recursive: true, force: true });
await mkdir(SITE, { recursive: true });
for (const f of await lister(SOURCE)) {
  if (EXCLUS.has(f)) continue;
  await mkdir(dirname(join(SITE, f)), { recursive: true });
  await cp(join(SOURCE, f), join(SITE, f));
}

const fichiers = await lister(SITE);
const pages = fichiers.filter((f) => f.endsWith('.html'));
const textes = await Promise.all(
  fichiers.filter((f) => /\.(html|css|js)$/.test(f)).map((f) => readFile(join(SITE, f), 'utf8')),
);
const texte = textes.join('');
const caracteres = [...new Set(texte + texte.toUpperCase())].map((c) => c.codePointAt(0));

for (const f of fichiers.filter((f) => f.endsWith('.css'))) {
  await writeFile(join(SITE, f), await convertirCss(await readFile(join(SITE, f), 'utf8'), f, caracteres));
}
for (const f of pages) await writeFile(join(SITE, f), await convertirPage(await readFile(join(SITE, f), 'utf8'), f));
// Polices et scripts sont maintenant intégrés
for (const f of fichiers) if (/^_astro\/.*\.(woff2?|js)$/.test(f)) await rm(join(SITE, f));

if (problemes.length) {
  console.error(`✗ Version clé USB : ${problemes.length} problème(s)\n${[...new Set(problemes)].join('\n')}`);
  process.exit(1);
}

await writeFile(
  join(CLE, 'OUVRIR-LE-PORTFOLIO.html'),
  `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ouvrir le portfolio</title>
<meta http-equiv="refresh" content="0; url=site/index.html">
<style>body{font:1.1rem/1.6 system-ui,sans-serif;max-width:36rem;margin:15vh auto;padding:0 1.5rem;color:#1c1f1b;background:#ebe6d9}a{color:inherit}</style>
</head>
<body>
<p><a href="site/index.html">Ouvrir le portfolio</a></p>
<p>Si la page ne s’ouvre pas, le dossier est sans doute encore compressé : clic droit sur le fichier .zip, « Extraire tout », puis rouvrir ce fichier depuis le dossier extrait.</p>
</body>
</html>
`,
);
const date = new Date().toLocaleDateString('fr-FR', { dateStyle: 'long', timeZone: 'Europe/Paris' });
await writeFile(
  join(CLE, 'LISEZ-MOI.txt'),
  // BOM et fins de ligne Windows : lisible dans n'importe quel Bloc-notes
  '\uFEFF' +
    `PORTFOLIO - VERSION CLÉ USB
Générée le ${date}

Double-cliquer sur OUVRIR-LE-PORTFOLIO.html.
Aucune installation, aucune connexion internet nécessaire.

- Garder le dossier « site » à côté de ce fichier.
- Si tout est encore dans un .zip : clic droit, « Extraire tout » d'abord.
- Seuls les liens vers d'autres sites (GitHub, sources de veille) demandent internet.
`.replaceAll('\n', '\r\n'),
);

const contenu = {};
for (const f of await lister(CLE)) contenu[f] = new Uint8Array(await readFile(join(CLE, f)));
const zip = zipSync(contenu, { level: 9 });
await writeFile(join(SOURCE, ZIP), zip);
console.log(`Version clé USB : ${pages.length} pages, ${(zip.length / 1e6).toFixed(1)} Mo → ${CLE}/ et ${SOURCE}/${ZIP}`);
