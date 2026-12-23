/**
 * Translations. English is always bundled and fills any gap; another language
 * is fetched once, before React attaches, so each visitor only downloads the
 * language they are reading. Switching language is a full page load (see
 * LangSwitch), so the language never changes while the app is running.
 */
import { createContext, createElement, useContext } from "react";
import { DEFAULT_LOCALE, findLocale } from "./locales";
import en from "./messages/en.js";

/* A language is its interface text (messages/<code>.js) plus page content
   (content/<code>/*.js), merged. Article bodies are big and only needed on
   article pages, so they load on their own (loadBodies). */
const loaders = import.meta.glob(["./messages/*.js", "!./messages/en.js", "./content/*/*.js", "!./content/*/bodies.js"]);
const bodyLoaders = import.meta.glob("./content/*/bodies.js");
const loaded = { en };
const bodies = {};

const filesFor = (code) => Object.keys(loaders).filter((k) => k === `./messages/${code}.js` || k.startsWith(`./content/${code}/`));

/** Fetches a language's text. Resolves at once if it is already here. */
export async function loadMessages(code) {
  if (!loaded[code]) {
    const parts = await Promise.all(filesFor(code).map((k) => loaders[k]()));
    loaded[code] = parts.reduce((all, m) => merge(all, m.default), {});
  }
  return loaded[code];
}

const codes = () => [...new Set(Object.keys(loaders).map((k) => k.match(/^\.\/(?:messages\/(\w+)\.js|content\/(\w+)\/)/).slice(1).find(Boolean)))];

/** Loads every language. The prerenderer needs all of them. */
export const loadAllMessages = () => Promise.all([...codes().map(loadMessages), ...codes().map(loadBodies)]);

/** Fetches a language's article bodies (by slug). */
export async function loadBodies(code) {
  if (code === DEFAULT_LOCALE) return null;
  if (!bodies[code]) {
    const load = bodyLoaders[`./content/${code}/bodies.js`];
    bodies[code] = load ? (await load()).default : {};
  }
  return bodies[code];
}

/** A translated article body, or null to fall back to English. */
export const bodyFor = (code, slug) => bodies[code]?.[slug] ?? null;

export function merge(base, over) {
  if (over == null) return base;
  if (typeof over !== "object" || Array.isArray(over) || base == null || typeof base !== "object" || Array.isArray(base)) return over;
  const out = { ...base };
  for (const key of Object.keys(over)) out[key] = merge(base[key], over[key]);
  return out;
}

const cache = {};
/** A language's text with English filling anything not yet translated. */
export function messagesFor(code) {
  if (code === DEFAULT_LOCALE) return en;
  return (cache[code] ??= merge(en, loaded[code]));
}

/** True once a page has its own translation (its title and description are the marker). */
export const isTranslated = (code, path) => code === DEFAULT_LOCALE || Boolean(loaded[code]?.meta?.[path]);

const LocaleContext = createContext({ locale: DEFAULT_LOCALE, t: en });

/** Gives every component the page's language. Plain JS (no JSX) so this file holds no components for fast refresh to track. */
export function LocaleProvider({ locale, children }) {
  return createElement(LocaleContext.Provider, { value: { locale, dir: findLocale(locale).dir, t: messagesFor(locale) } }, children);
}

export const useI18n = () => useContext(LocaleContext);

/** Replaces {name} placeholders. */
export const fill = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");



/** A data record with its translation laid over it (keyed the same way). */
export const localized = (record, over) => merge(record, over);

/** A country or region name in the page's language. */
export const placeName = (t, place) => t.places?.[place] ?? place;

/** A service (data/services.js) in the page's language: content.services[slug]. */
export const localService = (service, t) => service && merge(service, t.services?.[service.slug]);

/** A journal post's index entry in the page's language: content.posts[slug]. */
export const localPost = (post, t) => post && merge(post, t.posts?.[post.slug]);
