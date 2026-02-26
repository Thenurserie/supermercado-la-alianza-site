import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Cookie, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CookieConsent() {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      setVisible(true);
    }
  }, []);

  const acceptAll = () => {
    localStorage.setItem('cookieConsent', 'all');
    setVisible(false);
  };

  const acceptEssential = () => {
    localStorage.setItem('cookieConsent', 'essential');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t-2 border-gray-200 shadow-2xl p-4 md:p-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-start gap-4">
          <Cookie className="h-8 w-8 text-amber-600 flex-shrink-0 mt-1 hidden sm:block" />
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-900 mb-1">{t('cookies.title')}</h3>
            <p className="text-sm text-gray-600 mb-4">
              {t('cookies.message')}{' '}
              <Link to="/privacy" className="text-red-600 hover:text-red-700 underline">
                {t('cookies.learnMore')}
              </Link>
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={acceptAll}
                className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition text-sm"
              >
                {t('cookies.acceptAll')}
              </button>
              <button
                onClick={acceptEssential}
                className="px-6 py-2.5 border-2 border-gray-300 hover:border-gray-400 text-gray-700 rounded-lg font-semibold transition text-sm"
              >
                {t('cookies.essentialOnly')}
              </button>
            </div>
          </div>
          <button
            onClick={acceptEssential}
            className="p-1 text-gray-400 hover:text-gray-600 flex-shrink-0"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
