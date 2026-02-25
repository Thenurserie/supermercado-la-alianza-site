import { useEffect, useState } from 'react';
import { supabase, Product } from '../lib/supabase';
import ProductCard from './ProductCard';
import { Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function NewArrivalsSection() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();

  useEffect(() => {
    async function fetchNewArrivals() {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('is_new_arrival', true)
        .order('created_at', { ascending: false })
        .limit(4);

      if (!error && data) {
        setProducts(data);
      }
      setLoading(false);
    }

    fetchNewArrivals();
  }, []);

  if (loading || products.length === 0) {
    return null;
  }

  return (
    <section id="new-arrivals" className="py-16 bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-500 text-white px-4 py-2 rounded-full mb-4">
            <Sparkles className="h-5 w-5" />
            <span className="font-semibold">{t('newArrivals.badge')}</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900">{t('newArrivals.title')}</h2>
          <p className="mt-4 text-xl text-gray-600">
            {t('newArrivals.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
