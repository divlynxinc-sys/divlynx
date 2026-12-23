/**
 * Languages the site is offered in. English lives at the root; every other
 * language at its own prefix (/ar, /nl, /es, /de), so search engines can rank
 * each one separately. Plain JS with no imports: the prerenderer reads it too.
 */
export const LOCALES = [
  { code: "en", name: "English", flag: "gb", dir: "ltr" },
  { code: "ar", name: "العربية", flag: "ae", dir: "rtl" },
  { code: "nl", name: "Nederlands", flag: "nl", dir: "ltr" },
  { code: "es", name: "Español", flag: "es", dir: "ltr" },
  { code: "de", name: "Deutsch", flag: "de", dir: "ltr" },
];

export const DEFAULT_LOCALE = "en";

export const findLocale = (code) => LOCALES.find((l) => l.code === code) ?? LOCALES[0];

/** "/es/services" -> { locale: "es", path: "/services" }; English paths have no prefix. */
export function splitLocale(pathname) {
  const match = pathname.match(/^\/([a-z]{2})(?=\/|$)/);
  const code = match && LOCALES.some((l) => l.code === match[1] && l.code !== DEFAULT_LOCALE) ? match[1] : DEFAULT_LOCALE;
  if (code === DEFAULT_LOCALE) return { locale: code, path: pathname || "/" };
  return { locale: code, path: pathname.slice(code.length + 1) || "/" };
}

/** The address of `path` in another language. */
export function localePath(code, path) {
  if (code === DEFAULT_LOCALE) return path;
  return path === "/" ? `/${code}` : `/${code}${path}`;
}

/** Router basename for a language: "" for English. */
export const basenameFor = (code) => (code === DEFAULT_LOCALE ? "" : `/${code}`);
