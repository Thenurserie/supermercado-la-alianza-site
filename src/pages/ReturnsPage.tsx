import { useTranslation } from 'react-i18next';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { ChevronRight, RotateCcw, Package, CheckCircle, XCircle } from 'lucide-react';

export default function ReturnsPage() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="bg-gradient-to-r from-red-600 to-amber-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-white/80 text-sm mb-4">
            <a href="/" className="hover:text-white">{t('common.home')}</a>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white">{t('returns.breadcrumb')}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t('returns.title')}
          </h1>
          <p className="text-xl text-white/90">
            {t('returns.subtitle')}
          </p>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-green-50 border border-green-200 rounded-lg p-8 mb-12 text-center">
          <RotateCcw className="h-16 w-16 text-green-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-3">{t('returns.policyTitle')}</h2>
          <p className="text-gray-600 text-lg">
            {t('returns.policyDesc')}
          </p>
        </div>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('returns.eligibilityTitle')}</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="border border-green-200 rounded-lg p-6 bg-green-50">
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle className="h-8 w-8 text-green-600 flex-shrink-0" />
                <h3 className="text-xl font-semibold text-gray-900">{t('returns.eligible')}</h3>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li>{t('returns.eligibleItem1')}</li>
                <li>{t('returns.eligibleItem2')}</li>
                <li>{t('returns.eligibleItem3')}</li>
                <li>{t('returns.eligibleItem4')}</li>
                <li>{t('returns.eligibleItem5')}</li>
              </ul>
            </div>

            <div className="border border-red-200 rounded-lg p-6 bg-red-50">
              <div className="flex items-center gap-3 mb-4">
                <XCircle className="h-8 w-8 text-red-600 flex-shrink-0" />
                <h3 className="text-xl font-semibold text-gray-900">{t('returns.notEligible')}</h3>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li>{t('returns.notEligibleItem1')}</li>
                <li>{t('returns.notEligibleItem2')}</li>
                <li>{t('returns.notEligibleItem3')}</li>
                <li>{t('returns.notEligibleItem4')}</li>
                <li>{t('returns.notEligibleItem5')}</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('returns.howToTitle')}</h2>

          <div className="space-y-6">
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-bold text-xl">
                1
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('returns.step1Title')}</h3>
                <p className="text-gray-600">{t('returns.step1Desc')}</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-bold text-xl">
                2
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('returns.step2Title')}</h3>
                <p className="text-gray-600">{t('returns.step2Desc')}</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-bold text-xl">
                3
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('returns.step3Title')}</h3>
                <p className="text-gray-600">{t('returns.step3Desc')}</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-bold text-xl">
                4
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('returns.step4Title')}</h3>
                <p className="text-gray-600">{t('returns.step4Desc')}</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-bold text-xl">
                5
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('returns.step5Title')}</h3>
                <p className="text-gray-600">{t('returns.step5Desc')}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('returns.exchangesTitle')}</h2>

          <div className="border border-gray-200 rounded-lg p-6">
            <div className="flex items-start gap-4">
              <Package className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">{t('returns.howExchangesWork')}</h3>
                <p className="text-gray-600 mb-4">
                  {t('returns.exchangeDesc')}
                </p>
                <ol className="space-y-2 text-gray-600 list-decimal list-inside">
                  <li>{t('returns.exchangeStep1')}</li>
                  <li>{t('returns.exchangeStep2')}</li>
                  <li>{t('returns.exchangeStep3')}</li>
                  <li>{t('returns.exchangeStep4')}</li>
                  <li>{t('returns.exchangeStep5')}</li>
                </ol>
                <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-900">
                    <strong>{t('returns.note')}:</strong> {t('returns.exchangeNote')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('returns.damagedTitle')}</h2>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
            <h3 className="font-semibold text-gray-900 mb-3">{t('returns.damagedQuestion')}</h3>
            <p className="text-gray-600 mb-4">
              {t('returns.damagedDesc')}
            </p>
            <div className="space-y-2 text-gray-600">
              <p><strong>{t('returns.contactImmediately')}:</strong></p>
              <ul className="space-y-1 ml-4">
                <li>• {t('returns.damagedStep1')}</li>
                <li>• {t('returns.damagedStep2')}</li>
                <li>• {t('returns.damagedStep3')}</li>
              </ul>
              <p className="mt-4">
                {t('returns.damagedResolution')}
              </p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('returns.faqTitle')}</h2>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">{t('returns.faqQ1')}</h3>
              <p className="text-gray-600">{t('returns.faqA1')}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">{t('returns.faqQ2')}</h3>
              <p className="text-gray-600">{t('returns.faqA2')}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">{t('returns.faqQ3')}</h3>
              <p className="text-gray-600">{t('returns.faqA3')}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">{t('returns.faqQ4')}</h3>
              <p className="text-gray-600">{t('returns.faqA4')}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">{t('returns.faqQ5')}</h3>
              <p className="text-gray-600">{t('returns.faqA5')}</p>
            </div>
          </div>
        </section>

        <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            {t('returns.needHelp')}
          </h3>
          <p className="text-gray-600 mb-6">
            {t('returns.needHelpDesc')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-block bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              {t('returns.contactUs')}
            </a>
            <a
              href="mailto:returns@supermercadolaalianza.com"
              className="inline-block border-2 border-red-600 hover:bg-red-50 text-red-600 px-8 py-3 rounded-lg font-semibold transition"
            >
              {t('returns.emailReturns')}
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
