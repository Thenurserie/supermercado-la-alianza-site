import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Tag, Copy, Check, ShoppingBag } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface BannerConfig {
  id: string;
  type: 'promo_banner';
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

const defaultConfig: BannerConfig = {
  id: '',
  type: 'promo_banner',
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

export default function PromoBanner() {
  const { t, i18n } = useTranslation();
  const [copied, setCopied] = useState(false);
  const [config, setConfig] = useState<BannerConfig>(defaultConfig);

  useEffect(() => {
    async function fetchConfig() {
      const { data } = await supabase
        .from('site_config')
        .select('*')
        .eq('type', 'promo_banner')
        .maybeSingle();
      if (data) setConfig({ ...defaultConfig, ...data });
    }
    fetchConfig();
  }, []);

  if (!config.enabled) return null;

  const isEs = i18n.language === 'es';
  const headline = isEs ? config.headline_es : config.headline;
  const subtitle = isEs ? config.subtitle_es : config.subtitle;
  const ctaText = isEs ? config.cta_text_es : config.cta_text;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(config.coupon_code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for non-secure contexts
      const textarea = document.createElement('textarea');
      textarea.value = config.coupon_code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section className={`py-10 bg-gradient-to-r ${config.bg_from} ${config.bg_to}`}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex items-center justify-center gap-3 mb-3">
          <Tag className="h-8 w-8 text-yellow-300" />
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            {headline}
          </h2>
        </div>

        <p className="text-lg text-white/90 mb-5">
          {subtitle}
        </p>

        <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-sm border-2 border-dashed border-white/60 rounded-xl px-6 py-3 mb-6">
          <span className="text-2xl md:text-3xl font-mono font-bold text-white tracking-wider">
            {config.coupon_code}
          </span>
          <button
            onClick={handleCopy}
            className="bg-white/30 hover:bg-white/50 text-white p-2 rounded-lg transition"
            title={copied ? (isEs ? 'Copiado!' : 'Copied!') : (isEs ? 'Copiar código' : 'Copy code')}
          >
            {copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
          </button>
        </div>

        {copied && (
          <p className="text-white font-semibold mb-4 animate-pulse">
            {isEs ? 'Código copiado al portapapeles!' : 'Code copied to clipboard!'}
          </p>
        )}

        <div>
          <Link
            to={config.cta_link}
            className="inline-flex items-center gap-2 bg-white text-red-700 hover:bg-gray-100 px-8 py-3 rounded-full font-bold text-lg transition shadow-lg"
          >
            <ShoppingBag className="h-5 w-5" />
            {ctaText}
          </Link>
        </div>
      </div>
    </section>
  );
}
