import { Product } from '../lib/supabase';
import { ShoppingCart, Star, Check, Eye } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { localName } from '../lib/i18nHelpers';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const { t } = useTranslation();

  const hasDiscount = product.compare_at_price && product.compare_at_price > product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.compare_at_price! - product.price) / product.compare_at_price!) * 100)
    : 0;

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition group overflow-hidden">
      <div className="relative overflow-hidden aspect-square">
        <img
          src={product.image_url}
          alt={localName(product)}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
        />
        {hasDiscount && (
          <div className="absolute top-3 right-3 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
            -{discountPercent}%
          </div>
        )}
        {product.stock_quantity < 10 && product.stock_quantity > 0 && (
          <div className="absolute top-3 left-3 bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
            {t('productCard.lowStock')}
          </div>
        )}
        {product.stock_quantity === 0 && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="text-white font-bold text-lg">{t('productCard.outOfStock')}</span>
          </div>
        )}
        {product.is_alcohol && (
          <div className="absolute bottom-3 left-3 bg-amber-700 text-white px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1">
            21+ {t('productCard.pickupOnly')}
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 h-12">
          {localName(product)}
        </h3>

        <div className="flex items-center gap-1 mb-3">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < Math.floor(product.rating)
                    ? 'fill-amber-400 text-amber-400'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600">
            ({product.review_count})
          </span>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-gray-900">
                ${product.price.toFixed(2)}
              </span>
              {hasDiscount && (
                <span className="text-sm text-gray-500 line-through">
                  ${product.compare_at_price!.toFixed(2)}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <Link
            to={`/product/${product.id}`}
            className="flex-1 bg-gray-800 hover:bg-gray-900 text-white py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2"
          >
            <Eye className="h-5 w-5" />
            {t('productCard.view')}
          </Link>
          <button
            onClick={handleAddToCart}
            disabled={product.stock_quantity === 0}
            className={`flex-1 ${
              added
                ? 'bg-green-600 hover:bg-green-700'
                : 'bg-red-600 hover:bg-red-700'
            } disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2`}
          >
            {added ? (
              <>
                <Check className="h-5 w-5" />
                {t('productCard.added')}
              </>
            ) : (
              <>
                <ShoppingCart className="h-5 w-5" />
                {t('productCard.add')}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
