import { useTranslation } from 'react-i18next';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { ChevronRight, Eye, Heart, Monitor, Globe, Users } from 'lucide-react';

export default function AccessibilityPage() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="bg-gradient-to-r from-red-600 to-amber-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-white/80 text-sm mb-4">
            <a href="/" className="hover:text-white">{t('common.home')}</a>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white">{t('accessibility.breadcrumb')}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t('accessibility.title')}
          </h1>
          <p className="text-xl text-white/90">
            {t('accessibility.subtitle')}
          </p>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* Commitment Section */}
        <section className="mb-12">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-8 text-center">
            <Heart className="h-16 w-16 text-blue-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-3">{t('accessibility.commitmentTitle')}</h2>
            <p className="text-gray-600 text-lg">
              {t('accessibility.commitment')}
            </p>
          </div>
        </section>

        {/* What We Do Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('accessibility.whatWeDoTitle')}</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Eye className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{t('accessibility.altTextTitle')}</h3>
              </div>
              <p className="text-gray-600">{t('accessibility.altTextDesc')}</p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <Monitor className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{t('accessibility.keyboardNavTitle')}</h3>
              </div>
              <p className="text-gray-600">{t('accessibility.keyboardNavDesc')}</p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                  <Eye className="h-6 w-6 text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{t('accessibility.colorContrastTitle')}</h3>
              </div>
              <p className="text-gray-600">{t('accessibility.colorContrastDesc')}</p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Monitor className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{t('accessibility.screenReaderTitle')}</h3>
              </div>
              <p className="text-gray-600">{t('accessibility.screenReaderDesc')}</p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <Eye className="h-6 w-6 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{t('accessibility.resizableTextTitle')}</h3>
              </div>
              <p className="text-gray-600">{t('accessibility.resizableTextDesc')}</p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                  <Users className="h-6 w-6 text-teal-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{t('accessibility.clearNavTitle')}</h3>
              </div>
              <p className="text-gray-600">{t('accessibility.clearNavDesc')}</p>
            </div>
          </div>
        </section>

        {/* Bilingual Accessibility Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('accessibility.bilingualTitle')}</h2>

          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <div className="flex items-start gap-4">
              <Globe className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">{t('accessibility.bilingualSubtitle')}</h3>
                <p className="text-gray-600 mb-4">
                  {t('accessibility.bilingualDesc')}
                </p>
                <ul className="text-gray-600 space-y-2">
                  <li>• {t('accessibility.bilingualItem1')}</li>
                  <li>• {t('accessibility.bilingualItem2')}</li>
                  <li>• {t('accessibility.bilingualItem3')}</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Known Limitations Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('accessibility.limitationsTitle')}</h2>

          <div className="border border-gray-200 rounded-lg p-6">
            <p className="text-gray-600 mb-4">
              {t('accessibility.limitationsDesc')}
            </p>
            <ul className="text-gray-600 space-y-2">
              <li>• {t('accessibility.limitationsItem1')}</li>
              <li>• {t('accessibility.limitationsItem2')}</li>
              <li>• {t('accessibility.limitationsItem3')}</li>
            </ul>
            <div className="mt-4 p-4 bg-amber-50 rounded-lg">
              <p className="text-sm text-amber-900">
                <strong>{t('accessibility.improvementsNote')}:</strong> {t('accessibility.improvementsDesc')}
              </p>
            </div>
          </div>
        </section>

        {/* Assistive Technology Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('accessibility.assistiveTechTitle')}</h2>

          <div className="bg-gray-50 rounded-lg p-6">
            <div className="flex items-start gap-4">
              <Monitor className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">{t('accessibility.assistiveTechSubtitle')}</h3>
                <p className="text-gray-600 mb-4">
                  {t('accessibility.assistiveTechDesc')}
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-white rounded border border-gray-200 p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">{t('accessibility.screenReadersTitle')}</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• JAWS</li>
                      <li>• NVDA</li>
                      <li>• VoiceOver (macOS/iOS)</li>
                      <li>• TalkBack (Android)</li>
                    </ul>
                  </div>
                  <div className="bg-white rounded border border-gray-200 p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">{t('accessibility.otherToolsTitle')}</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• {t('accessibility.voiceRecognition')}</li>
                      <li>• {t('accessibility.screenMagnification')}</li>
                      <li>• {t('accessibility.switchDevices')}</li>
                      <li>• {t('accessibility.textToSpeech')}</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Request Accessible Alternatives */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('accessibility.alternativesTitle')}</h2>

          <div className="border border-gray-200 rounded-lg p-6">
            <p className="text-gray-600 mb-4">
              {t('accessibility.alternativesDesc')}
            </p>
            <ul className="text-gray-600 space-y-2">
              <li>• {t('accessibility.alternativesItem1')}</li>
              <li>• {t('accessibility.alternativesItem2')}</li>
              <li>• {t('accessibility.alternativesItem3')}</li>
              <li>• {t('accessibility.alternativesItem4')}</li>
            </ul>
          </div>
        </section>

        {/* Feedback and Contact Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('accessibility.feedbackTitle')}</h2>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <p className="text-gray-600 mb-4">
              {t('accessibility.feedbackDesc')}
            </p>
            <div className="space-y-3 text-gray-700">
              <p>
                <strong>{t('accessibility.emailLabel')}:</strong>{' '}
                <a href="mailto:info@supermercadolaalianza.com" className="text-blue-600 hover:underline">
                  info@supermercadolaalianza.com
                </a>
              </p>
              <p>
                <strong>{t('accessibility.phoneLabel')}:</strong>{' '}
                <a href="tel:+15017946214" className="text-blue-600 hover:underline">
                  (501) 794-6214
                </a>
              </p>
              <p>
                <strong>{t('accessibility.addressLabel')}:</strong>{' '}
                18718 I-30 W, Benton, AR 72019
              </p>
            </div>
            <p className="text-gray-600 mt-4">
              {t('accessibility.feedbackResponse')}
            </p>
          </div>
        </section>

        {/* Third-Party Content Disclaimer */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('accessibility.thirdPartyTitle')}</h2>

          <div className="border border-gray-200 rounded-lg p-6">
            <p className="text-gray-600">
              {t('accessibility.thirdPartyDesc')}
            </p>
          </div>
        </section>

        {/* Statement Review Date */}
        <section className="mb-12">
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
            <p className="text-gray-600">
              <strong>{t('accessibility.reviewDateLabel')}:</strong> {t('accessibility.reviewDate')}
            </p>
            <p className="text-sm text-gray-500 mt-2">
              {t('accessibility.reviewDateNote')}
            </p>
          </div>
        </section>

        {/* Contact CTA */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            {t('accessibility.ctaTitle')}
          </h3>
          <p className="text-gray-600 mb-6">
            {t('accessibility.ctaDesc')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-block bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              {t('accessibility.contactUs')}
            </a>
            <a
              href="mailto:info@supermercadolaalianza.com"
              className="inline-block border-2 border-red-600 hover:bg-red-50 text-red-600 px-8 py-3 rounded-lg font-semibold transition"
            >
              {t('accessibility.emailUs')}
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
