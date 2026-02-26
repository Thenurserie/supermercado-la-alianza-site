import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase, Category } from '../lib/supabase';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { localName } from '../lib/i18nHelpers';

export default function CategoriesSection() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();

  useEffect(() => {
    async function fetchCategories() {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .eq('featured', true)
        .order('display_order');

      if (!error && data) {
        setCategories(data);
      }
      setLoading(false);
    }

    fetchCategories();
  }, []);

  if (loading) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900">{t('categories.title')}</h2>
            <p className="mt-4 text-xl text-gray-600">{t('categories.subtitle')}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="animate-pulse w-[calc(50%-0.5rem)] md:w-[calc(33.333%-0.75rem)] lg:w-[calc(16.666%-1rem)]">
                <div className="bg-gray-300 rounded-lg aspect-square mb-3"></div>
                <div className="h-4 bg-gray-300 rounded w-3/4 mx-auto"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="categories" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900">{t('categories.title')}</h2>
          <p className="mt-4 text-xl text-gray-600">{t('categories.subtitle')}</p>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/category/${category.slug}`}
              className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition transform hover:scale-105 w-[calc(50%-0.75rem)] md:w-[calc(33.333%-1rem)] lg:w-[calc(16.666%-1.25rem)]"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={category.image_url}
                  alt={localName(category)}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end">
                <div className="p-4 w-full">
                  <h3 className="text-white font-bold text-lg text-center">
                    {localName(category)}
                  </h3>
                </div>
              </div>
              <div className="absolute top-2 right-2 bg-red-600 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition">
                <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
