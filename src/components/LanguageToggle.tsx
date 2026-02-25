import { useTranslation } from 'react-i18next';

export default function LanguageToggle() {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'es' ? 'en' : 'es';
    i18n.changeLanguage(newLang);
  };

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg transition text-sm font-medium text-gray-700"
      title={i18n.language === 'es' ? 'Switch to English' : 'Cambiar a Español'}
    >
      <span className="text-base leading-none">{i18n.language === 'es' ? '🇺🇸' : '🇲🇽'}</span>
      <span>{i18n.language === 'es' ? 'EN' : 'ES'}</span>
    </button>
  );
}
