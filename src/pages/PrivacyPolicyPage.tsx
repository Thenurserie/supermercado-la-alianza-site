import { useTranslation } from 'react-i18next';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { ChevronRight, Shield, Lock, Eye, FileText } from 'lucide-react';

export default function PrivacyPolicyPage() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="bg-gradient-to-r from-red-600 to-amber-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-white/80 text-sm mb-4">
            <a href="/" className="hover:text-white">{t('common.home')}</a>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white">{t('privacy.breadcrumb')}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t('privacy.title')}
          </h1>
          <p className="text-xl text-white/90">
            {t('privacy.subtitle')}
          </p>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Trust Banner */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-8 mb-12 text-center">
          <Shield className="h-16 w-16 text-green-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-3">{t('privacy.commitmentTitle')}</h2>
          <p className="text-gray-600 text-lg">
            {t('privacy.commitmentDesc')}
          </p>
        </div>

        {/* Effective Date & Last Updated */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-12">
          <div className="flex items-start gap-4">
            <FileText className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
            <div>
              <p className="text-gray-700">
                <strong>{t('privacy.effectiveDateLabel')}:</strong> {t('privacy.effectiveDate')}
              </p>
              <p className="text-gray-700 mt-1">
                <strong>{t('privacy.lastUpdatedLabel')}:</strong> {t('privacy.lastUpdated')}
              </p>
            </div>
          </div>
        </div>

        {/* Introduction */}
        <section className="mb-12">
          <p className="text-gray-600 leading-relaxed">
            {t('privacy.introText')}
          </p>
        </section>

        {/* What We Collect */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
              <Eye className="h-5 w-5 text-red-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">{t('privacy.whatWeCollectTitle')}</h2>
          </div>

          <p className="text-gray-600 mb-4">{t('privacy.whatWeCollectIntro')}</p>

          <div className="space-y-4">
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{t('privacy.personalInfoTitle')}</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• {t('privacy.personalInfoItem1')}</li>
                <li>• {t('privacy.personalInfoItem2')}</li>
                <li>• {t('privacy.personalInfoItem3')}</li>
                <li>• {t('privacy.personalInfoItem4')}</li>
                <li>• {t('privacy.personalInfoItem5')}</li>
              </ul>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{t('privacy.autoCollectedTitle')}</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• {t('privacy.autoCollectedItem1')}</li>
                <li>• {t('privacy.autoCollectedItem2')}</li>
                <li>• {t('privacy.autoCollectedItem3')}</li>
                <li>• {t('privacy.autoCollectedItem4')}</li>
                <li>• {t('privacy.autoCollectedItem5')}</li>
              </ul>
            </div>
          </div>
        </section>

        {/* How We Use Information */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('privacy.howWeUseTitle')}</h2>

          <div className="border border-gray-200 rounded-lg p-6">
            <p className="text-gray-600 mb-4">{t('privacy.howWeUseIntro')}</p>
            <ul className="space-y-2 text-gray-600">
              <li>• {t('privacy.howWeUseItem1')}</li>
              <li>• {t('privacy.howWeUseItem2')}</li>
              <li>• {t('privacy.howWeUseItem3')}</li>
              <li>• {t('privacy.howWeUseItem4')}</li>
              <li>• {t('privacy.howWeUseItem5')}</li>
              <li>• {t('privacy.howWeUseItem6')}</li>
              <li>• {t('privacy.howWeUseItem7')}</li>
            </ul>
            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-900">
                <strong>{t('privacy.optOutNote')}:</strong> {t('privacy.optOutDesc')}
              </p>
            </div>
          </div>
        </section>

        {/* How We Share Information */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('privacy.howWeShareTitle')}</h2>

          <div className="space-y-4">
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{t('privacy.serviceProvidersTitle')}</h3>
              <p className="text-gray-600 mb-3">{t('privacy.serviceProvidersDesc')}</p>
              <ul className="space-y-2 text-gray-600">
                <li>• {t('privacy.serviceProvidersItem1')}</li>
                <li>• {t('privacy.serviceProvidersItem2')}</li>
                <li>• {t('privacy.serviceProvidersItem3')}</li>
              </ul>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{t('privacy.neverSoldTitle')}</h3>
              <p className="text-gray-600">{t('privacy.neverSoldDesc')}</p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{t('privacy.legalDisclosureTitle')}</h3>
              <p className="text-gray-600">{t('privacy.legalDisclosureDesc')}</p>
            </div>
          </div>
        </section>

        {/* Data Security */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <Lock className="h-5 w-5 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">{t('privacy.dataSecurityTitle')}</h2>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
            <p className="text-gray-600 mb-4">{t('privacy.dataSecurityIntro')}</p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">{t('privacy.sslTitle')}</h4>
                <p className="text-sm text-gray-600">{t('privacy.sslDesc')}</p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">{t('privacy.pciTitle')}</h4>
                <p className="text-sm text-gray-600">{t('privacy.pciDesc')}</p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">{t('privacy.secureServersTitle')}</h4>
                <p className="text-sm text-gray-600">{t('privacy.secureServersDesc')}</p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">{t('privacy.accessControlTitle')}</h4>
                <p className="text-sm text-gray-600">{t('privacy.accessControlDesc')}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Cookies and Tracking */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('privacy.cookiesTitle')}</h2>

          <div className="border border-gray-200 rounded-lg p-6">
            <p className="text-gray-600 mb-4">{t('privacy.cookiesIntro')}</p>
            <div className="space-y-3">
              <div>
                <h4 className="font-semibold text-gray-900">{t('privacy.essentialCookiesTitle')}</h4>
                <p className="text-gray-600 text-sm">{t('privacy.essentialCookiesDesc')}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">{t('privacy.analyticsCookiesTitle')}</h4>
                <p className="text-gray-600 text-sm">{t('privacy.analyticsCookiesDesc')}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">{t('privacy.preferenceCookiesTitle')}</h4>
                <p className="text-gray-600 text-sm">{t('privacy.preferenceCookiesDesc')}</p>
              </div>
            </div>
            <p className="text-gray-600 mt-4 text-sm">{t('privacy.cookiesManage')}</p>
          </div>
        </section>

        {/* Children's Privacy */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('privacy.childrenTitle')}</h2>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
            <p className="text-gray-600">{t('privacy.childrenDesc')}</p>
          </div>
        </section>

        {/* California Residents (CCPA) */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('privacy.ccpaTitle')}</h2>

          <div className="border border-gray-200 rounded-lg p-6">
            <p className="text-gray-600 mb-4">{t('privacy.ccpaIntro')}</p>
            <ul className="space-y-3 text-gray-600">
              <li>
                <strong>{t('privacy.ccpaRightToKnow')}:</strong> {t('privacy.ccpaRightToKnowDesc')}
              </li>
              <li>
                <strong>{t('privacy.ccpaRightToDelete')}:</strong> {t('privacy.ccpaRightToDeleteDesc')}
              </li>
              <li>
                <strong>{t('privacy.ccpaRightToOptOut')}:</strong> {t('privacy.ccpaRightToOptOutDesc')}
              </li>
              <li>
                <strong>{t('privacy.ccpaNonDiscrimination')}:</strong> {t('privacy.ccpaNonDiscriminationDesc')}
              </li>
            </ul>
            <p className="text-gray-600 mt-4">{t('privacy.ccpaExercise')}</p>
          </div>
        </section>

        {/* Arkansas Compliance */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('privacy.arkansasTitle')}</h2>

          <div className="border border-gray-200 rounded-lg p-6">
            <p className="text-gray-600 mb-3">{t('privacy.arkansasDesc')}</p>
            <ul className="space-y-2 text-gray-600">
              <li>• {t('privacy.arkansasItem1')}</li>
              <li>• {t('privacy.arkansasItem2')}</li>
              <li>• {t('privacy.arkansasItem3')}</li>
            </ul>
          </div>
        </section>

        {/* Data Retention */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('privacy.dataRetentionTitle')}</h2>

          <div className="border border-gray-200 rounded-lg p-6">
            <p className="text-gray-600 mb-4">{t('privacy.dataRetentionIntro')}</p>
            <ul className="space-y-2 text-gray-600">
              <li>• {t('privacy.dataRetentionItem1')}</li>
              <li>• {t('privacy.dataRetentionItem2')}</li>
              <li>• {t('privacy.dataRetentionItem3')}</li>
              <li>• {t('privacy.dataRetentionItem4')}</li>
            </ul>
          </div>
        </section>

        {/* Your Rights */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <Shield className="h-5 w-5 text-blue-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">{t('privacy.yourRightsTitle')}</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="border border-gray-200 rounded-lg p-6 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Eye className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{t('privacy.rightToAccess')}</h3>
              <p className="text-sm text-gray-600">{t('privacy.rightToAccessDesc')}</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-6 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <FileText className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{t('privacy.rightToCorrect')}</h3>
              <p className="text-sm text-gray-600">{t('privacy.rightToCorrectDesc')}</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-6 text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Lock className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{t('privacy.rightToDelete')}</h3>
              <p className="text-sm text-gray-600">{t('privacy.rightToDeleteDesc')}</p>
            </div>
          </div>

          <p className="text-gray-600 mt-4">{t('privacy.exerciseRights')}</p>
        </section>

        {/* Policy Updates */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('privacy.policyUpdatesTitle')}</h2>

          <div className="border border-gray-200 rounded-lg p-6">
            <p className="text-gray-600">{t('privacy.policyUpdatesDesc')}</p>
          </div>
        </section>

        {/* Contact Us About Privacy */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center">
          <Shield className="h-12 w-12 text-red-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            {t('privacy.contactTitle')}
          </h3>
          <p className="text-gray-600 mb-2">
            {t('privacy.contactDesc')}
          </p>
          <div className="text-gray-600 mb-6 space-y-1">
            <p><strong>Supermercado La Alianza</strong></p>
            <p>18718 I-30 W, Benton, AR 72019</p>
            <p>{t('privacy.contactPhone')}: (501) 794-6214</p>
            <p>{t('privacy.contactEmail')}: info@supermercadolaalianza.com</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-block bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              {t('privacy.contactUs')}
            </a>
            <a
              href="mailto:info@supermercadolaalianza.com"
              className="inline-block border-2 border-red-600 hover:bg-red-50 text-red-600 px-8 py-3 rounded-lg font-semibold transition"
            >
              {t('privacy.emailUs')}
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
