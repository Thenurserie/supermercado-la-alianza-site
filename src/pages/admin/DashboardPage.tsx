import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { supabase } from '../../lib/supabase';
import AdminLayout from '../../components/admin/AdminLayout';
import { Package, FolderTree, Mail, TrendingUp } from 'lucide-react';

export default function DashboardPage() {
  const { t } = useTranslation();
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalCategories: 0,
    totalSubscribers: 0,
    bestSellers: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      const [products, categories, subscribers, bestSellers] = await Promise.all([
        supabase.from('products').select('id', { count: 'exact', head: true }),
        supabase.from('categories').select('id', { count: 'exact', head: true }),
        supabase.from('newsletter_subscribers').select('id', { count: 'exact', head: true }),
        supabase.from('products').select('id', { count: 'exact', head: true }).eq('is_best_seller', true),
      ]);

      setStats({
        totalProducts: products.count || 0,
        totalCategories: categories.count || 0,
        totalSubscribers: subscribers.count || 0,
        bestSellers: bestSellers.count || 0,
      });
      setLoading(false);
    }

    fetchStats();
  }, []);

  const statCards = [
    {
      title: t('adminDashboard.totalProducts'),
      value: stats.totalProducts,
      icon: Package,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
    },
    {
      title: t('adminDashboard.categories'),
      value: stats.totalCategories,
      icon: FolderTree,
      color: 'bg-green-500',
      bgColor: 'bg-green-50',
    },
    {
      title: t('adminDashboard.subscribers'),
      value: stats.totalSubscribers,
      icon: Mail,
      color: 'bg-amber-500',
      bgColor: 'bg-amber-50',
    },
    {
      title: t('adminDashboard.bestSellers'),
      value: stats.bestSellers,
      icon: TrendingUp,
      color: 'bg-red-500',
      bgColor: 'bg-red-50',
    },
  ];

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{t('adminDashboard.title')}</h1>
        <p className="text-gray-600 mt-2">{t('adminDashboard.welcome')}</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg shadow p-6 animate-pulse">
              <div className="h-12 w-12 bg-gray-200 rounded-lg mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
              <div className="h-8 bg-gray-200 rounded w-16"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.title} className="bg-white rounded-lg shadow hover:shadow-lg transition p-6">
                <div className={`inline-flex p-3 rounded-lg ${stat.bgColor} mb-4`}>
                  <Icon className={`h-6 w-6 text-${stat.color.replace('bg-', '')}`} />
                </div>
                <p className="text-gray-600 text-sm mb-1">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-8 bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">{t('adminDashboard.quickActions')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="/admin/products"
            className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-red-600 hover:bg-red-50 transition"
          >
            <Package className="h-8 w-8 text-red-600" />
            <div>
              <p className="font-semibold text-gray-900">{t('adminDashboard.manageProducts')}</p>
              <p className="text-sm text-gray-600">{t('adminDashboard.manageProductsDesc')}</p>
            </div>
          </a>
          <a
            href="/admin/categories"
            className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-red-600 hover:bg-red-50 transition"
          >
            <FolderTree className="h-8 w-8 text-red-600" />
            <div>
              <p className="font-semibold text-gray-900">{t('adminDashboard.manageCategories')}</p>
              <p className="text-sm text-gray-600">{t('adminDashboard.manageCategoriesDesc')}</p>
            </div>
          </a>
          <a
            href="/admin/subscribers"
            className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-red-600 hover:bg-red-50 transition"
          >
            <Mail className="h-8 w-8 text-red-600" />
            <div>
              <p className="font-semibold text-gray-900">{t('adminDashboard.viewSubscribers')}</p>
              <p className="text-sm text-gray-600">{t('adminDashboard.viewSubscribersDesc')}</p>
            </div>
          </a>
        </div>
      </div>
    </AdminLayout>
  );
}
