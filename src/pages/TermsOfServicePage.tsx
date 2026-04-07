import { useTranslation } from 'react-i18next';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { ChevronRight, FileText, Scale } from 'lucide-react';

export default function TermsOfServicePage() {
  const { t } = useTranslation();

  const sections = [
    { num: 1, titleKey: 'terms.s1Title', contentKey: 'terms.s1Content' },
    { num: 2, titleKey: 'terms.s2Title', contentKey: 'terms.s2Content' },
    { num: 3, titleKey: 'terms.s3Title', contentKey: 'terms.s3Content' },
    { num: 4, titleKey: 'terms.s4Title', contentKey: 'terms.s4Content' },
    { num: 5, titleKey: 'terms.s5Title', contentKey: 'terms.s5Content' },
    { num: 6, titleKey: 'terms.s6Title', contentKey: 'terms.s6Content' },
    { num: 7, titleKey: 'terms.s7Title', contentKey: 'terms.s7Content' },
    { num: 8, titleKey: 'terms.s8Title', contentKey: 'terms.s8Content' },
    { num: 9, titleKey: 'terms.s9Title', contentKey: 'terms.s9Content' },
    { num: 10, titleKey: 'terms.s10Title', contentKey: 'terms.s10Content' },
    { num: 11, titleKey: 'terms.s11Title', contentKey: 'terms.s11Content' },
    { num: 12, titleKey: 'terms.s12Title', contentKey: 'terms.s12Content' },
    { num: 13, titleKey: 'terms.s13Title', contentKey: 'terms.s13Content' },
    { num: 14, titleKey: 'terms.s14Title', contentKey: 'terms.s14Content' },
    { num: 15, titleKey: 'terms.s15Title', contentKey: 'terms.s15Content' },
    { num: 16, titleKey: 'terms.s16Title', contentKey: 'terms.s16Content' },
    { num: 17, titleKey: 'terms.s17Title', contentKey: 'terms.s17Content' },
    { num: 18, titleKey: 'terms.s18Title', contentKey: 'terms.s18Content' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="bg-gradient-to-r from-red-600 to-amber-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-white/80 text-sm mb-4">
            <a href="/" className="hover:text-white">{t('common.home')}</a>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white">{t('terms.breadcrumb')}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t('terms.title')}
          </h1>
          <p className="text-xl text-white/90">
            {t('terms.subtitle')}
          </p>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-8 mb-12 text-center">
          <Scale className="h-16 w-16 text-amber-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-3">{t('terms.effectiveDate')}</h2>
          <p className="text-gray-600 text-lg">
            {t('terms.effectiveDateText')}
          </p>
        </div>

        <div className="mb-12">
          <div className="border border-gray-200 rounded-lg p-6">
            <div className="flex items-start gap-4">
              <FileText className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">{t('terms.introTitle')}</h3>
                <p className="text-gray-600">
                  {t('terms.introText')}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {sections.map(({ num, titleKey, contentKey }) => (
            <section key={num} className="border-b border-gray-200 pb-8 last:border-b-0">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-bold text-lg">
                  {num}
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">{t(titleKey)}</h2>
                  <div className="text-gray-600 leading-relaxed whitespace-pre-line">
                    {t(contentKey)}
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>

        <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center mt-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            {t('terms.questionsTitle')}
          </h3>
          <p className="text-gray-600 mb-6">
            {t('terms.questionsText')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-block bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              {t('terms.contactUs')}
            </a>
            <a
              href="mailto:info@supermercadolaalianza.com"
              className="inline-block border-2 border-red-600 hover:bg-red-50 text-red-600 px-8 py-3 rounded-lg font-semibold transition"
            >
              {t('terms.emailUs')}
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
