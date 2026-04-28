import translations from '../locales/translations.json';

// Initialize language from localStorage or default to hindi
let currentLang = localStorage.getItem('appLang') || 'hi';

export function getLanguage() {
  return currentLang;
}

export function setLanguage(lang) {
  // Simple check using the first key to see if the lang code exists
  const firstKey = Object.keys(translations)[0];
  if (translations[firstKey] && typeof translations[firstKey][lang] !== 'undefined') {
    currentLang = lang;
    localStorage.setItem('appLang', lang);
    // Dispatch a custom event so the app can re-render
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
    return true;
  }
  return false;
}

export function t(key) {
  if (!translations[key]) return key;
  return translations[key][currentLang] || translations[key]['en'] || key;
}
