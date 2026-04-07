import { Store, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <img src="/logo.svg" alt="Supermercado La Alianza Logo" className="h-10 w-10 object-contain" />
              <div>
                <h3 className="text-white font-bold text-lg">Supermercado La Alianza</h3>
                <p className="text-xs text-gray-400">{t('header.subtitle')}</p>
              </div>
            </Link>
            <p className="text-sm mb-4">
              {t('footer.description')}
            </p>
            <div className="flex gap-3">
              <a href="#" className="bg-gray-800 hover:bg-red-600 p-2 rounded-lg transition">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 hover:bg-red-600 p-2 rounded-lg transition">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 hover:bg-red-600 p-2 rounded-lg transition">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-red-500 transition">{t('footer.aboutUs')}</Link></li>
              <li><Link to="/shop" className="hover:text-red-500 transition">{t('footer.shopAll')}</Link></li>
              <li><Link to="/#best-sellers" className="hover:text-red-500 transition">{t('footer.bestSellers')}</Link></li>
              <li><Link to="/#new-arrivals" className="hover:text-red-500 transition">{t('footer.newArrivals')}</Link></li>
              <li><Link to="/contact" className="hover:text-red-500 transition">{t('footer.contactUs')}</Link></li>
              <li><Link to="/admin/login" className="hover:text-red-500 transition">{t('footer.adminLogin')}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">{t('footer.customerService')}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/contact" className="hover:text-red-500 transition">{t('footer.contactUs')}</Link></li>
              <li><Link to="/shipping" className="hover:text-red-500 transition">{t('footer.shippingInfo')}</Link></li>
              <li><Link to="/returns" className="hover:text-red-500 transition">{t('footer.returnsExchanges')}</Link></li>
              <li><Link to="/faq" className="hover:text-red-500 transition">{t('footer.faq')}</Link></li>
              <li><Link to="/contact" className="hover:text-red-500 transition">{t('footer.trackOrder')}</Link></li>
              <li><Link to="/contact" className="hover:text-red-500 transition">{t('footer.wholesale')}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">{t('footer.contactInfo')}</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                <span>18718 I-30 W<br />Benton, AR 72019</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-red-500 flex-shrink-0" />
                <a href="tel:+15017946214" className="hover:text-red-500 transition">
                  (501) 794-6214
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-red-500 flex-shrink-0" />
                <a href="mailto:info@supermercadolaalianza.com" className="hover:text-red-500 transition">
                  info@supermercadolaalianza.com
                </a>
              </li>
            </ul>
            <div className="mt-4 text-sm">
              <p className="font-semibold text-white mb-1">{t('footer.storeHours')}</p>
              <p>{t('footer.monSat')}</p>
              <p>{t('footer.sunday')}</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p>{t('footer.copyright')}</p>
            <div className="flex gap-6">
              <Link to="/privacy" className="hover:text-red-500 transition">{t('footer.privacyPolicy')}</Link>
              <Link to="/terms" className="hover:text-red-500 transition">{t('footer.termsOfService')}</Link>
              <Link to="/accessibility" className="hover:text-red-500 transition">{t('footer.accessibility')}</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
