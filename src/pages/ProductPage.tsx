import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { supabase, Product } from '../lib/supabase';
import { localName, localDesc } from '../lib/i18nHelpers';
import { useCart } from '../contexts/CartContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import {
  ChevronRight,
  Star,
  ShoppingCart,
  Check,
  Truck,
  RotateCcw,
  Shield,
  ArrowLeft,
  AlertTriangle
} from 'lucide-react';

export default function ProductPage() {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    async function fetchProduct() {
      const { data } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .maybeSingle();

      if (data) {
        setProduct(data);
      }
      setLoading(false);
    }

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      for (let i = 0; i < quantity; i++) {
        addToCart(product);
      }
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <p className="text-gray-600">{t('product.loading')}</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{t('product.notFound')}</h1>
          <p className="text-gray-600 mb-8">{t('product.notFoundMessage')}</p>
          <Link
            to="/shop"
            className="inline-block bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold"
          >
            {t('product.continueShopping')}
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const hasDiscount = product.compare_at_price && product.compare_at_price > product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.compare_at_price! - product.price) / product.price) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-red-600 mb-6 transition"
        >
          <ArrowLeft className="h-5 w-5" />
          {t('product.back')}
        </button>

        <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
          <Link to="/" className="hover:text-red-600">{t('product.home')}</Link>
          <ChevronRight className="h-4 w-4" />
          <Link to="/shop" className="hover:text-red-600">{t('product.shop')}</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-900">{localName(product)}</span>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <div className="relative bg-gray-100 rounded-2xl overflow-hidden aspect-square">
              <img
                src={product.image_url}
                alt={localName(product)}
                className="w-full h-full object-cover"
              />
              {hasDiscount && (
                <div className="absolute top-6 right-6 bg-red-600 text-white px-4 py-2 rounded-full text-lg font-bold">
                  -{discountPercent}%
                </div>
              )}
              {product.stock_quantity < 10 && product.stock_quantity > 0 && (
                <div className="absolute top-6 left-6 bg-amber-500 text-white px-4 py-2 rounded-full font-semibold">
                  {t('product.onlyLeft', { count: product.stock_quantity })}
                </div>
              )}
              {product.stock_quantity === 0 && (
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                  <span className="text-white font-bold text-2xl">{t('product.outOfStock')}</span>
                </div>
              )}
            </div>
          </div>

          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {localName(product)}
            </h1>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(product.rating)
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-gray-600">
                {product.rating.toFixed(1)} ({product.review_count} {t('product.reviews')})
              </span>
            </div>

            <div className="mb-8">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-4xl font-bold text-gray-900">
                  ${product.price.toFixed(2)}
                </span>
                {hasDiscount && (
                  <>
                    <span className="text-2xl text-gray-500 line-through">
                      ${product.compare_at_price!.toFixed(2)}
                    </span>
                    <span className="text-green-600 font-semibold">
                      {t('product.save')} ${(product.compare_at_price! - product.price).toFixed(2)}
                    </span>
                  </>
                )}
              </div>
              {product.stock_quantity > 0 && (
                <p className="text-green-600 font-semibold flex items-center gap-2">
                  <Check className="h-5 w-5" />
                  {t('product.inStock')}
                  {product.stock_quantity <= 10 && ` (${product.stock_quantity} ${t('product.available')})`}
                </p>
              )}
            </div>

            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <h3 className="font-semibold text-gray-900 mb-3">{t('product.description')}</h3>
              <p className="text-gray-600 leading-relaxed">
                {localDesc(product) || t('product.defaultDescription')}
              </p>
            </div>

            {product.is_alcohol && (
              <div className="bg-amber-50 border-2 border-amber-400 rounded-lg p-5 mb-8">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-6 w-6 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-amber-800 text-lg mb-2">
                      {t('alcohol.pickupOnlyTitle')}
                    </h4>
                    <ul className="space-y-1 text-amber-700 text-sm">
                      <li>{t('alcohol.pickupOnlyNotice')}</li>
                      <li>{t('alcohol.idRequired')}</li>
                      <li>{t('alcohol.salesHours')}</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('product.quantity')}
              </label>
              <div className="flex items-center gap-4">
                <div className="flex items-center border-2 border-gray-300 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-3 hover:bg-gray-50 transition text-lg font-semibold"
                  >
                    -
                  </button>
                  <span className="px-6 py-3 border-x-2 border-gray-300 min-w-[80px] text-center text-lg font-semibold">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock_quantity, quantity + 1))}
                    disabled={quantity >= product.stock_quantity}
                    className="px-4 py-3 hover:bg-gray-50 transition text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <button
                onClick={handleAddToCart}
                disabled={product.stock_quantity === 0}
                className={`w-full ${
                  added
                    ? 'bg-green-600 hover:bg-green-700'
                    : 'bg-red-600 hover:bg-red-700'
                } disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-4 rounded-lg text-lg font-semibold transition flex items-center justify-center gap-3`}
              >
                {added ? (
                  <>
                    <Check className="h-6 w-6" />
                    {t('product.addedToCart')}
                  </>
                ) : (
                  <>
                    <ShoppingCart className="h-6 w-6" />
                    {t('product.addToCart')}
                  </>
                )}
              </button>

              <Link
                to="/cart"
                className="block w-full border-2 border-gray-300 hover:border-gray-400 text-gray-700 py-4 rounded-lg text-lg font-semibold transition text-center"
              >
                {t('product.viewCart')}
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <Truck className="h-8 w-8 text-red-600 mx-auto mb-2" />
                <p className="text-sm font-semibold text-gray-900">{t('product.freeShipping')}</p>
                <p className="text-xs text-gray-600">{t('product.onOrders')}</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <RotateCcw className="h-8 w-8 text-red-600 mx-auto mb-2" />
                <p className="text-sm font-semibold text-gray-900">{t('product.easyReturns')}</p>
                <p className="text-xs text-gray-600">{t('product.returnPolicy')}</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <Shield className="h-8 w-8 text-red-600 mx-auto mb-2" />
                <p className="text-sm font-semibold text-gray-900">{t('product.securePayment')}</p>
                <p className="text-xs text-gray-600">{t('product.protected')}</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
