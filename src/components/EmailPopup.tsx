import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { X, Mail, Gift, Copy, Check } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface PopupConfig {
  id: string;
  type: 'email_popup';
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

const defaultConfig: PopupConfig = {
  id: '',
  type: 'email_popup',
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

export default function EmailPopup() {
  const { i18n } = useTranslation();
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [config, setConfig] = useState<PopupConfig>(defaultConfig);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function fetchConfig() {
      const { data } = await supabase
        .from('site_config')
        .select('*')
        .eq('type', 'email_popup')
        .maybeSingle();
      if (data) setConfig({ ...defaultConfig, ...data });
    }
    fetchConfig();
  }, []);

  useEffect(() => {
    const dismissed = localStorage.getItem('emailPopupDismissed');
    if (dismissed) return;

    const timer = setTimeout(() => {
      setVisible(true);
    }, config.delay_seconds * 1000);

    return () => clearTimeout(timer);
  }, [config.delay_seconds]);

  const dismiss = () => {
    setVisible(false);
    localStorage.setItem('emailPopupDismissed', 'true');
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) {
      dismiss();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const { error: submitError } = await supabase
      .from('newsletter_subscribers')
      .insert([{ email }]);

    setLoading(false);

    if (submitError) {
      if (submitError.code === '23505') {
        // Already subscribed — still show the code
        setSubmitted(true);
      } else {
        const isEs = i18n.language === 'es';
        setError(isEs ? 'Error al suscribirse. Intenta de nuevo.' : 'Error subscribing. Please try again.');
      }
    } else {
      setSubmitted(true);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(config.coupon_code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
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

  if (!visible || !config.enabled) return null;

  const isEs = i18n.language === 'es';
  const headline = isEs ? config.headline_es : config.headline;
  const subtitle = isEs ? config.subtitle_es : config.subtitle;
  const successMessage = isEs ? config.success_message_es : config.success_message;
  const buttonText = isEs ? config.button_text_es : config.button_text;

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full relative overflow-hidden">
        {/* Close button */}
        <button
          onClick={dismiss}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition z-10"
        >
          <X className="h-6 w-6" />
        </button>

        {/* Top gradient bar */}
        <div className="h-2 bg-gradient-to-r from-red-600 to-amber-500" />

        <div className="p-8">
          {!submitted ? (
            <>
              <div className="flex justify-center mb-4">
                <div className="bg-red-100 p-4 rounded-full">
                  <Gift className="h-10 w-10 text-red-600" />
                </div>
              </div>

              <h2 className="text-2xl font-extrabold text-gray-900 text-center mb-2">
                {headline}
              </h2>

              <p className="text-gray-600 text-center mb-6">
                {subtitle}
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder={isEs ? 'Tu correo electrónico' : 'Your email address'}
                    className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white py-3 rounded-xl font-bold text-lg transition"
                >
                  {loading
                    ? (isEs ? 'Enviando...' : 'Submitting...')
                    : buttonText}
                </button>

                {error && (
                  <p className="text-red-600 text-sm text-center">{error}</p>
                )}
              </form>

              <p className="text-xs text-gray-400 text-center mt-4">
                {isEs
                  ? 'Respetamos tu privacidad. Cancela en cualquier momento.'
                  : 'We respect your privacy. Unsubscribe at any time.'}
              </p>
            </>
          ) : (
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-green-100 p-4 rounded-full">
                  <Check className="h-10 w-10 text-green-600" />
                </div>
              </div>

              <h2 className="text-2xl font-extrabold text-gray-900 mb-2">
                {isEs ? 'Gracias!' : 'Thank You!'}
              </h2>

              <p className="text-gray-600 mb-4">
                {successMessage}
              </p>

              <div className="inline-flex items-center gap-3 bg-gray-100 border-2 border-dashed border-red-300 rounded-xl px-6 py-3 mb-4">
                <span className="text-2xl font-mono font-bold text-red-700 tracking-wider">
                  {config.coupon_code}
                </span>
                <button
                  onClick={handleCopy}
                  className="bg-red-100 hover:bg-red-200 text-red-700 p-2 rounded-lg transition"
                >
                  {copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
                </button>
              </div>

              {copied && (
                <p className="text-green-600 font-semibold text-sm mb-4">
                  {isEs ? 'Código copiado!' : 'Code copied!'}
                </p>
              )}

              <button
                onClick={dismiss}
                className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-bold transition mt-2"
              >
                {isEs ? 'Empezar a Comprar' : 'Start Shopping'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
