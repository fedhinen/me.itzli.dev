import { ui, defaultLang } from './ui';

export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as keyof typeof ui;
  return defaultLang;
}

export function useTranslations(lang: keyof typeof ui) {
  return function t(key: keyof typeof ui[typeof defaultLang]) {
    return ui[lang][key] || ui[defaultLang][key];
  }
}

/**
 * The same page in the other language. `exact` is false when the page has no
 * translation and the result is the closest parent (a blog post or tag without
 * a counterpart falls back to that language's blog index).
 */
export function alternatePath(pathname: string, target: keyof typeof ui): { path: string; exact: boolean } {
  const current = /^\/en(\/|$)/.test(pathname) ? 'en' : 'es';
  if (current === target) return { path: pathname.replace(/(.)\/$/, '$1'), exact: true };
  const base = (pathname.replace(/^\/en(?=\/|$)/, '') || '/').replace(/(.)\/$/, '$1');
  const prefix = target === 'en' ? '/en' : '';
  const join = (p: string) => (p === '/' ? prefix || '/' : `${prefix}${p}`);

  // Project slugs differ per language: `mars` ↔ `mars-en`.
  const project = base.match(/^\/projects\/([^/]+)$/);
  if (project) {
    const slug = project[1].replace(/-en$/, '');
    return { path: join(`/projects/${target === 'en' ? `${slug}-en` : slug}`), exact: true };
  }
  // Posts and tags are not translated one to one.
  if (/^\/blog\/.+/.test(base)) return { path: join('/blog'), exact: false };

  return { path: join(base), exact: true };
}
