import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { supabase, Product, Category } from '../lib/supabase';
import { localName, localDesc } from '../lib/i18nHelpers';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { ChevronRight } from 'lucide-react';

export default function CategoryPage() {
  const { t } = useTranslation();
  const { slug } = useParams<{ slug: string }>();
  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCategoryAndProducts() {
      const { data: categoryData } = await supabase
        .from('categories')
        .select('*')
        .eq('slug', slug)
        .maybeSingle();

      if (categoryData) {
        setCategory(categoryData);

        const { data: productsData } = await supabase
          .from('products')
          .select('*')
          .eq('category_id', categoryData.id)
          .order('name');

        if (productsData) {
          setProducts(productsData);
        }
      }

      setLoading(false);
    }

    fetchCategoryAndProducts();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <p className="text-gray-600">{t('category.loading')}</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (!category) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{t('category.notFound')}</h1>
          <p className="text-gray-600">{t('category.notFoundMessage')}</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="bg-gradient-to-r from-red-600 to-amber-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-white/80 text-sm mb-4">
            <a href="/" className="hover:text-white">{t('category.home')}</a>
            <ChevronRight className="h-4 w-4" />
            <a href="/shop" className="hover:text-white">{t('category.shop')}</a>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white">{localName(category)}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {localName(category)}
          </h1>
          <p className="text-xl text-white/90 max-w-2xl">
            {localDesc(category)}
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">
              {t('category.noProducts')}
            </p>
          </div>
        ) : (
          <>
            <div className="mb-8">
              <p className="text-gray-600">
                {t('category.showing')} {products.length} {products.length === 1 ? t('category.product') : t('category.products')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
