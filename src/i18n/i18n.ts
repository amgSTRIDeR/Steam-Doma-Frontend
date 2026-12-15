import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import ru from './locales/ru.json';

export const LANGUAGE_STORAGE_KEY = 'steam-doma-language-v1';

function readStoredLanguage(): 'ru' | 'en' {
  if (typeof window === 'undefined') return 'ru';

  try {
    const storedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return storedLanguage === 'en' ? 'en' : 'ru';
  } catch (error) {
    console.error('[Language] Unable to read the saved language from localStorage.', error);
    return 'ru';
  }
}

i18n.use(initReactI18next).init({
  resources: {
    ru: { translation: ru },
    en: { translation: en },
  },
  lng: readStoredLanguage(),
  fallbackLng: 'ru',
  interpolation: {
    escapeValue: false,
  },
});

i18n.on('languageChanged', (language) => {
  if (language !== 'ru' && language !== 'en') return;
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch (error) {
    console.error('[Language] Unable to save the language to localStorage.', error);
  }
});

export default i18n;
