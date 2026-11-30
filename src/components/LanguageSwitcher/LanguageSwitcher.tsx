import { useTranslation } from 'react-i18next';

const languages = [
  { code: 'ru', label: 'Русский' },
  { code: 'en', label: 'English' },
];

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const currentLanguage = i18n.resolvedLanguage ?? 'ru';
  const nextLanguage = languages.find(({ code }) => code !== currentLanguage) ?? languages[0];

  return (
    <div className="language-switcher">
      <button
        type="button"
        className="language-switcher__trigger"
        aria-label={nextLanguage.label}
        lang={nextLanguage.code}
        title={nextLanguage.label}
        onClick={() => void i18n.changeLanguage(nextLanguage.code)}
      >
        <span key={currentLanguage} className="language-switcher__code" aria-hidden="true">
          {currentLanguage}
        </span>
      </button>
    </div>
  );
}
