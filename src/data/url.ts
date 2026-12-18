// Préfixe un chemin interne avec la base du site (ex. /lumox/ sur GitHub Pages).
export function url(chemin = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const propre = chemin.replace(/^\//, '');
  return propre ? `${base}/${propre}` : `${base}/`;
}

export function estActif(courant: string, href: string): boolean {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const c = courant.replace(base, '').replace(/\/$/, '') || '/';
  const h = '/' + href.replace(/^\//, '');
  return h === '/' ? c === '/' : c === h || c.startsWith(h + '/');
}
