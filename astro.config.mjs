// @ts-check
import { defineConfig } from 'astro/config';

// Publication sur GitHub Pages : https://aleskandrovitch.github.io/lumox/
// Si un nom de domaine perso est ajouté plus tard, changer `site` et retirer `base`.
export default defineConfig({
  site: 'https://aleskandrovitch.github.io',
  base: '/lumox',
  trailingSlash: 'ignore',
  vite: {
    build: {
      // Les PDF sont toujours servis comme fichiers (jamais intégrés en base64).
      assetsInlineLimit: (fichier) => (fichier.endsWith('.pdf') ? false : undefined),
    },
  },
});
