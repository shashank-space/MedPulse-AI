export function detectLanguage(supported = ["en", "hi", "ta"]) {
  try {
    const saved = localStorage.getItem("language");
    if (saved && supported.includes(saved)) return saved;
    const browser = navigator.language?.slice(0, 2);
    if (browser && supported.includes(browser)) return browser;
  } catch {
    // Fallback to English
  }
  return "en";
}
