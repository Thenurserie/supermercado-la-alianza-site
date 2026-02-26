import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { supabase, Product, Category } from '../lib/supabase';
import { localName } from '../lib/i18nHelpers';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { ChevronRight, FolderTree } from 'lucide-react';

export default function ShopPage() {
  const { t } = useTranslation();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const [productsResult, categoriesResult] = await Promise.all([
        supabase.from('products').select('*').order('name'),
        supabase.from('categories').select('*').order('display_order'),
      ]);

      if (productsResult.data) setProducts(productsResult.data);
      if (categoriesResult.data) setCategories(categoriesResult.data);

      setLoading(false);
    }

    fetchData();
  }, []);

  const filteredProducts = selectedCategory
    ? products.filter((p) => p.category_id === selectedCategory)
    : products;

  const selectedCategoryData = categories.find((c) => c.id === selectedCategory);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="bg-gradient-to-r from-red-600 to-amber-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-white/80 text-sm mb-4">
            <a href="/" className="hover:text-white">{t('shop.breadcrumbHome')}</a>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white">{t('shop.title')}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t('shop.title')}
          </h1>
          <p className="text-xl text-white/90">
            {t('shop.subtitle')}
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="lg:grid lg:grid-cols-4 lg:gap-8">
          <aside className="lg:col-span-1 mb-8 lg:mb-0">
            <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-24">
              <div className="flex items-center gap-2 mb-6">
                <FolderTree className="h-5 w-5 text-red-600" />
                <h2 className="text-lg font-bold text-gray-900">{t('shop.categories')}</h2>
              </div>

              <div className="space-y-2">
                <Link
                  to="/shop"
                  className={`block w-full text-left px-4 py-2 rounded-lg transition ${
                    selectedCategory === null
                      ? 'bg-red-50 text-red-600 font-semibold'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {t('shop.allProducts')} ({products.length})
                </Link>

                {categories.map((category) => {
                  const count = products.filter(
                    (p) => p.category_id === category.id
                  ).length;

                  return (
                    <Link
                      key={category.id}
                      to={`/category/${category.slug}`}
                      className={`block w-full text-left px-4 py-2 rounded-lg transition flex items-center justify-between ${
                        selectedCategory === category.id
                          ? 'bg-red-50 text-red-600 font-semibold'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <span>{localName(category)}</span>
                      <span className="text-sm">({count})</span>
                    </Link>
                  );
                })}
              </div>

              <div className="mt-6 pt-6 border-t">
                <Link
                  to="/contact"
                  className="block text-center bg-gray-900 hover:bg-gray-800 text-white px-4 py-3 rounded-lg font-semibold transition"
                >
                  {t('shop.needHelp')}
                </Link>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-3">
            {loading ? (
              <div className="text-center py-12">
                <p className="text-gray-600">{t('shop.loading')}</p>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    {selectedCategoryData ? localName(selectedCategoryData) : t('shop.allProducts')}
                  </h2>
                  <p className="text-gray-600">
                    {t('shop.showing')} {filteredProducts.length}{' '}
                    {filteredProducts.length === 1 ? t('shop.product') : t('shop.products')}
                  </p>
                </div>

                {filteredProducts.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-gray-600 text-lg">
                      {t('shop.noProducts')}
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
