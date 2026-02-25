import { useTranslation } from 'react-i18next';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { ChevronRight, Truck, Package, MapPin, Clock } from 'lucide-react';

export default function ShippingPage() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="bg-gradient-to-r from-red-600 to-amber-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-white/80 text-sm mb-4">
            <a href="/" className="hover:text-white">{t('common.home')}</a>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white">{t('shipping.breadcrumb')}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t('shipping.title')}
          </h1>
          <p className="text-xl text-white/90">
            {t('shipping.subtitle')}
          </p>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Truck className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">{t('shipping.freeShipping')}</h3>
            </div>
            <p className="text-gray-600 mb-2">
              <span className="font-semibold">{t('shipping.onOrdersOver')}</span>
            </p>
            <p className="text-gray-600">
              {t('shipping.freeShippingDesc')}
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Clock className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">{t('shipping.fastProcessing')}</h3>
            </div>
            <p className="text-gray-600 mb-2">
              <span className="font-semibold">{t('shipping.sameDayProcessing')}</span>
            </p>
            <p className="text-gray-600">
              {t('shipping.fastProcessingDesc')}
            </p>
          </div>
        </div>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('shipping.shippingOptions')}</h2>

          <div className="space-y-4">
            <div className="border border-gray-200 rounded-lg p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('shipping.standardShipping')}</h3>
                  <p className="text-gray-600">{t('shipping.standardDelivery')}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-gray-900">$5.99</p>
                  <p className="text-sm text-green-600 font-semibold">{t('shipping.freeOver50')}</p>
                </div>
              </div>
              <ul className="text-gray-600 space-y-1 text-sm">
                <li>• {t('shipping.allStates')}</li>
                <li>• {t('shipping.trackingProvided')}</li>
                <li>• {t('shipping.noSignature')}</li>
              </ul>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('shipping.expressShipping')}</h3>
                  <p className="text-gray-600">{t('shipping.expressDelivery')}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-gray-900">$14.99</p>
                </div>
              </div>
              <ul className="text-gray-600 space-y-1 text-sm">
                <li>• {t('shipping.mostAddresses')}</li>
                <li>• {t('shipping.priorityHandling')}</li>
                <li>• {t('shipping.realTimeTracking')}</li>
              </ul>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('shipping.localPickup')}</h3>
                  <p className="text-gray-600">{t('shipping.readyWithin')}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-600">{t('shipping.free')}</p>
                </div>
              </div>
              <ul className="text-gray-600 space-y-1 text-sm">
                <li>• {t('shipping.selectAtCheckout')}</li>
                <li>• {t('shipping.pickupLocation')}</li>
                <li>• {t('shipping.emailWhenReady')}</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('shipping.shippingZones')}</h2>

          <div className="bg-gray-50 rounded-lg p-6">
            <div className="flex items-start gap-4 mb-4">
              <MapPin className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">{t('shipping.domesticShipping')}</h3>
                <p className="text-gray-600 mb-4">
                  {t('shipping.domesticDesc')}
                </p>

                <div className="bg-white rounded border border-gray-200 p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">{t('shipping.deliveryEstimates')}</h4>
                  <div className="grid md:grid-cols-2 gap-2 text-sm text-gray-600">
                    <div>• {t('shipping.westCoast')}</div>
                    <div>• {t('shipping.midwest')}</div>
                    <div>• {t('shipping.eastCoast')}</div>
                    <div>• {t('shipping.alaskaHawaii')}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('shipping.orderTracking')}</h2>

          <div className="border border-gray-200 rounded-lg p-6">
            <div className="flex items-start gap-4">
              <Package className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">{t('shipping.trackPackage')}</h3>
                <p className="text-gray-600 mb-4">
                  {t('shipping.trackDesc')}
                </p>
                <ul className="text-gray-600 space-y-2 mb-4">
                  <li>{t('shipping.trackItem1')}</li>
                  <li>{t('shipping.trackItem2')}</li>
                  <li>{t('shipping.trackItem3')}</li>
                  <li>{t('shipping.trackItem4')}</li>
                </ul>
                <p className="text-gray-600">
                  {t('shipping.trackAlso')}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('shipping.shippingFaqs')}</h2>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">{t('shipping.faqQ1')}</h3>
              <p className="text-gray-600">{t('shipping.faqA1')}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">{t('shipping.faqQ2')}</h3>
              <p className="text-gray-600">{t('shipping.faqA2')}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">{t('shipping.faqQ3')}</h3>
              <p className="text-gray-600">{t('shipping.faqA3')}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">{t('shipping.faqQ4')}</h3>
              <p className="text-gray-600">{t('shipping.faqA4')}</p>
            </div>
          </div>
        </section>

        <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            {t('shipping.questionsTitle')}
          </h3>
          <p className="text-gray-600 mb-6">
            {t('shipping.questionsDesc')}
          </p>
          <a
            href="/contact"
            className="inline-block bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition"
          >
            {t('shipping.contactSupport')}
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
