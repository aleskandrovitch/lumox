// Retire les métadonnées (auteur, logiciel, dates, XMP…) de tous les PDF du site construit.
// Lancé automatiquement après `astro build` (voir package.json).
// Les fichiers sources dans src/ et public/ ne sont pas modifiés : seule la copie publiée l'est.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { PDFDocument, PDFName } from 'pdf-lib';

const dossier = process.argv[2] ?? 'dist';

async function* pdfs(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* pdfs(p);
    else if (e.name.toLowerCase().endsWith('.pdf')) yield p;
  }
}

let ok = 0;
let echecs = 0;
for await (const fichier of pdfs(dossier)) {
  try {
    const doc = await PDFDocument.load(await readFile(fichier), { updateMetadata: false });
    // Dictionnaire Info : on le vide entièrement
    doc.context.trailerInfo.Info = undefined;
    // Métadonnées XMP rattachées au catalogue
    doc.catalog.delete(PDFName.of('Metadata'));
    // Réécriture complète du fichier (supprime aussi les anciennes révisions)
    await writeFile(fichier, await doc.save({ updateFieldAppearances: false }));
    ok++;
  } catch (err) {
    echecs++;
    console.warn(`⚠ PDF non nettoyé (laissé tel quel) : ${fichier} — ${err.message}`);
  }
}
console.log(`PDF nettoyés : ${ok}${echecs ? ` · non nettoyés : ${echecs}` : ''}`);
