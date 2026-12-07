import en from "./locales/en.json";
import hi from "./locales/hi.json";
import ta from "./locales/ta.json";
import { detectLanguage } from "./detector";

export const locales = { en, hi, ta };

export function translate(key, lang = detectLanguage()) {
  return locales[lang]?.[key] || locales.en[key] || key;
}

export default { locales, translate, detectLanguage };
