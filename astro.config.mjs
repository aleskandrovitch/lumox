// @ts-check
import { defineConfig } from 'astro/config';

// Publication sur GitHub Pages : https://aleskandrovitch.github.io/lumox/
// Si un nom de domaine perso est ajouté plus tard, changer `site` et retirer `base`.
export default defineConfig({
  site: 'https://aleskandrovitch.github.io',
  base: '/lumox',
  trailingSlash: 'ignore',
});
