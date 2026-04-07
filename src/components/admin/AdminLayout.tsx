import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../../contexts/AdminAuthContext';
import { Store, Package, FolderTree, Mail, LogOut, Home, LayoutDashboard, ShoppingCart, MapPin, Tag, Award, Gift, Settings } from 'lucide-react';
import LanguageToggle from '../LanguageToggle';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, loading, signOut } = useAdminAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();

  useEffect(() => {
    if (!loading && !user) {
      navigate('/admin/login', { replace: true });
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <img src="/logo.svg" alt="Supermercado La Alianza Logo" className="h-16 w-16 mx-auto mb-4 animate-pulse object-contain" />
          <p className="text-gray-600">{t('admin.loading')}</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const handleSignOut = async () => {
    await signOut();
    navigate('/admin/login');
  };

  const navItems = [
    { path: '/admin', icon: LayoutDashboard, label: t('admin.dashboard') },
    { path: '/admin/orders', icon: ShoppingCart, label: t('admin.orders') },
    { path: '/admin/products', icon: Package, label: t('admin.products') },
    { path: '/admin/categories', icon: FolderTree, label: t('admin.categories') },
    { path: '/admin/delivery-zones', icon: MapPin, label: t('admin.deliveryZones') },
    { path: '/admin/coupons', icon: Tag, label: t('admin.coupons') },
    { path: '/admin/loyalty', icon: Award, label: t('admin.loyalty') },
    { path: '/admin/rewards', icon: Gift, label: t('admin.rewards') },
    { path: '/admin/subscribers', icon: Mail, label: t('admin.subscribers') },
    { path: '/admin/site-config', icon: Settings, label: t('admin.siteConfig') },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-8">
              <Link to="/admin" className="flex items-center gap-2">
                <img src="/logo.svg" alt="Supermercado La Alianza Logo" className="h-10 w-10 object-contain" />
                <div>
                  <span className="font-bold text-gray-900">Supermercado La Alianza</span>
                  <p className="text-xs text-gray-500">{t('admin.adminPanel')}</p>
                </div>
              </Link>

              <div className="hidden md:flex items-center space-x-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                        isActive
                          ? 'bg-red-50 text-red-600 font-medium'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <LanguageToggle />
              <Link
                to="/"
                className="flex items-center gap-2 text-gray-700 hover:text-red-600 transition"
              >
                <Home className="h-5 w-5" />
                <span className="hidden sm:inline">{t('admin.viewStore')}</span>
              </Link>
              <div className="text-sm text-gray-600 hidden sm:block">
                {user.email}
              </div>
              <button
                onClick={handleSignOut}
                className="flex items-center gap-2 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg transition"
              >
                <LogOut className="h-5 w-5" />
                <span className="hidden sm:inline">{t('admin.signOut')}</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}
