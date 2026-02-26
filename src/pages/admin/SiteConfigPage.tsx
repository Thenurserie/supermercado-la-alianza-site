import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import AdminLayout from '../../components/admin/AdminLayout';
import { supabase } from '../../lib/supabase';
import { Megaphone, Mail, Check, Eye, EyeOff } from 'lucide-react';

interface PromoBannerConfig {
  enabled: boolean;
  headline: string;
  headline_es: string;
  subtitle: string;
  subtitle_es: string;
  coupon_code: string;
  cta_text: string;
  cta_text_es: string;
  cta_link: string;
  bg_from: string;
  bg_to: string;
  position: string;
}

interface EmailPopupConfig {
  enabled: boolean;
  delay_seconds: number;
  headline: string;
  headline_es: string;
  subtitle: string;
  subtitle_es: string;
  coupon_code: string;
  success_message: string;
  success_message_es: string;
  button_text: string;
  button_text_es: string;
}

const defaultPromo: PromoBannerConfig = {
  enabled: true,
  headline: 'Get 10% Off Your First Order!',
  headline_es: 'Obtén 10% de Descuento en Tu Primer Pedido!',
  subtitle: 'Use code at checkout:',
  subtitle_es: 'Usa el código al pagar:',
  coupon_code: 'BIENVENIDO10',
  cta_text: 'Shop Now',
  cta_text_es: 'Comprar Ahora',
  cta_link: '/shop',
  bg_from: 'from-red-700',
  bg_to: 'to-amber-600',
  position: 'above_categories',
};

const defaultPopup: EmailPopupConfig = {
  enabled: true,
  delay_seconds: 3,
  headline: 'Welcome! Get 10% Off',
  headline_es: 'Bienvenido! Obtén 10% de Descuento',
  subtitle: 'Subscribe to our newsletter and receive your exclusive discount code.',
  subtitle_es: 'Suscríbete a nuestro boletín y recibe tu código de descuento exclusivo.',
  coupon_code: 'BIENVENIDO10',
  success_message: 'Your discount code:',
  success_message_es: 'Tu código de descuento:',
  button_text: 'Get My Discount',
  button_text_es: 'Obtener Mi Descuento',
};

export default function SiteConfigPage() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<'promo' | 'popup'>('promo');
  const [promo, setPromo] = useState<PromoBannerConfig>(defaultPromo);
  const [popup, setPopup] = useState<EmailPopupConfig>(defaultPopup);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchConfigs() {
      const { data: promoData } = await supabase
        .from('site_config')
        .select('*')
        .eq('type', 'promo_banner')
        .maybeSingle();
      if (promoData) {
        setPromo({ ...defaultPromo, ...promoData });
      }

      const { data: popupData } = await supabase
        .from('site_config')
        .select('*')
        .eq('type', 'email_popup')
        .maybeSingle();
      if (popupData) {
        setPopup({ ...defaultPopup, ...popupData });
      }

      setLoading(false);
    }
    fetchConfigs();
  }, []);

  const handleSavePromo = async () => {
    await supabase.from('site_config').insert({
      type: 'promo_banner',
      ...promo,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleSavePopup = async () => {
    await supabase.from('site_config').insert({
      type: 'email_popup',
      ...popup,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const positionOptions = [
    { value: 'above_categories', label: t('adminSiteConfig.aboveCategories') },
    { value: 'below_hero', label: t('adminSiteConfig.belowHero') },
    { value: 'above_best_sellers', label: t('adminSiteConfig.aboveBestSellers') },
  ];

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{t('adminSiteConfig.title')}</h1>
        <p className="text-gray-600 mt-2">{t('adminSiteConfig.subtitle')}</p>
      </div>

      {/* Tab Nav */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab('promo')}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
            activeTab === 'promo'
              ? 'bg-red-600 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
          }`}
        >
          <Megaphone className="h-5 w-5" />
          {t('adminSiteConfig.promoBanner')}
        </button>
        <button
          onClick={() => setActiveTab('popup')}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
            activeTab === 'popup'
              ? 'bg-red-600 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
          }`}
        >
          <Mail className="h-5 w-5" />
          {t('adminSiteConfig.emailPopup')}
        </button>
      </div>

      {saved && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 flex items-center gap-2">
          <Check className="h-5 w-5 text-green-600" />
          <span className="text-green-800 font-medium">{t('adminSiteConfig.saved')}</span>
        </div>
      )}

      {/* Promo Banner Config */}
      {activeTab === 'promo' && (
        <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Megaphone className="h-6 w-6 text-red-600" />
              {t('adminSiteConfig.promoBanner')}
            </h2>
            <button
              onClick={() => setPromo({ ...promo, enabled: !promo.enabled })}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition ${
                promo.enabled
                  ? 'bg-green-100 text-green-700'
                  : 'bg-gray-100 text-gray-500'
              }`}
            >
              {promo.enabled ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              {promo.enabled ? t('adminSiteConfig.enabled') : t('adminSiteConfig.disabled')}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('adminSiteConfig.headline')}</label>
              <input
                type="text"
                value={promo.headline}
                onChange={(e) => setPromo({ ...promo, headline: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('adminSiteConfig.headlineEs')}</label>
              <input
                type="text"
                value={promo.headline_es}
                onChange={(e) => setPromo({ ...promo, headline_es: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('adminSiteConfig.subtitle_field')}</label>
              <input
                type="text"
                value={promo.subtitle}
                onChange={(e) => setPromo({ ...promo, subtitle: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('adminSiteConfig.subtitleEs')}</label>
              <input
                type="text"
                value={promo.subtitle_es}
                onChange={(e) => setPromo({ ...promo, subtitle_es: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('adminSiteConfig.couponCode')}</label>
              <input
                type="text"
                value={promo.coupon_code}
                onChange={(e) => setPromo({ ...promo, coupon_code: e.target.value.toUpperCase() })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent font-mono"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('adminSiteConfig.ctaLink')}</label>
              <input
                type="text"
                value={promo.cta_link}
                onChange={(e) => setPromo({ ...promo, cta_link: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('adminSiteConfig.ctaText')}</label>
              <input
                type="text"
                value={promo.cta_text}
                onChange={(e) => setPromo({ ...promo, cta_text: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('adminSiteConfig.ctaTextEs')}</label>
              <input
                type="text"
                value={promo.cta_text_es}
                onChange={(e) => setPromo({ ...promo, cta_text_es: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('adminSiteConfig.position')}</label>
              <select
                value={promo.position}
                onChange={(e) => setPromo({ ...promo, position: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                {positionOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('adminSiteConfig.bgFrom')}</label>
              <select
                value={promo.bg_from}
                onChange={(e) => setPromo({ ...promo, bg_from: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                <option value="from-red-700">{t('adminSiteConfig2.colorRed')}</option>
                <option value="from-blue-700">{t('adminSiteConfig2.colorBlue')}</option>
                <option value="from-green-700">{t('adminSiteConfig2.colorGreen')}</option>
                <option value="from-purple-700">{t('adminSiteConfig2.colorPurple')}</option>
                <option value="from-amber-700">{t('adminSiteConfig2.colorAmber')}</option>
                <option value="from-gray-800">{t('adminSiteConfig2.colorDarkGray')}</option>
              </select>
            </div>
          </div>

          {/* Live Preview */}
          <div className="border-t pt-6">
            <h3 className="text-sm font-medium text-gray-500 mb-3 uppercase tracking-wide">{t('adminSiteConfig2.livePreview')}</h3>
            <div className={`bg-gradient-to-r ${promo.bg_from} ${promo.bg_to} rounded-lg p-6 text-center`}>
              <h4 className="text-xl font-bold text-white mb-1">{promo.headline}</h4>
              <p className="text-white/80 mb-2">{promo.subtitle}</p>
              <span className="inline-block bg-white/20 text-white font-mono font-bold px-4 py-1 rounded border border-dashed border-white/50">
                {promo.coupon_code}
              </span>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleSavePromo}
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              {t('adminSiteConfig.save')}
            </button>
          </div>
        </div>
      )}

      {/* Email Popup Config */}
      {activeTab === 'popup' && (
        <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Mail className="h-6 w-6 text-red-600" />
              {t('adminSiteConfig.emailPopup')}
            </h2>
            <button
              onClick={() => setPopup({ ...popup, enabled: !popup.enabled })}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition ${
                popup.enabled
                  ? 'bg-green-100 text-green-700'
                  : 'bg-gray-100 text-gray-500'
              }`}
            >
              {popup.enabled ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              {popup.enabled ? t('adminSiteConfig.enabled') : t('adminSiteConfig.disabled')}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('adminSiteConfig.headline')}</label>
              <input
                type="text"
                value={popup.headline}
                onChange={(e) => setPopup({ ...popup, headline: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('adminSiteConfig.headlineEs')}</label>
              <input
                type="text"
                value={popup.headline_es}
                onChange={(e) => setPopup({ ...popup, headline_es: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('adminSiteConfig.subtitle_field')}</label>
              <textarea
                value={popup.subtitle}
                onChange={(e) => setPopup({ ...popup, subtitle: e.target.value })}
                rows={2}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('adminSiteConfig.subtitleEs')}</label>
              <textarea
                value={popup.subtitle_es}
                onChange={(e) => setPopup({ ...popup, subtitle_es: e.target.value })}
                rows={2}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('adminSiteConfig.couponCode')}</label>
              <input
                type="text"
                value={popup.coupon_code}
                onChange={(e) => setPopup({ ...popup, coupon_code: e.target.value.toUpperCase() })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent font-mono"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('adminSiteConfig.delaySeconds')}</label>
              <input
                type="number"
                min="1"
                max="30"
                value={popup.delay_seconds}
                onChange={(e) => setPopup({ ...popup, delay_seconds: parseInt(e.target.value) || 3 })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('adminSiteConfig.successMessage')}</label>
              <input
                type="text"
                value={popup.success_message}
                onChange={(e) => setPopup({ ...popup, success_message: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('adminSiteConfig.successMessageEs')}</label>
              <input
                type="text"
                value={popup.success_message_es}
                onChange={(e) => setPopup({ ...popup, success_message_es: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('adminSiteConfig.buttonText')}</label>
              <input
                type="text"
                value={popup.button_text}
                onChange={(e) => setPopup({ ...popup, button_text: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('adminSiteConfig.buttonTextEs')}</label>
              <input
                type="text"
                value={popup.button_text_es}
                onChange={(e) => setPopup({ ...popup, button_text_es: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleSavePopup}
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              {t('adminSiteConfig.save')}
            </button>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
