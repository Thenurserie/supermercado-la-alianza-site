import { Search, ShoppingCart, Menu, X, Store, Package, Award, User, LogOut } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import LanguageToggle from './LanguageToggle';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { cartCount } = useCart();
  const { user, signOut } = useAuth();
  const { t } = useTranslation();

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="bg-gradient-to-r from-amber-600 to-red-600 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-medium">
            {t('header.freeShipping')}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3">
            <img src="/logo.svg" alt="Supermercado La Alianza Logo" className="h-12 w-12 object-contain" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{t('header.brandName')}</h1>
              <p className="text-xs text-gray-600">{t('header.subtitle')}</p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-red-600 font-medium transition">{t('header.home')}</Link>
            <Link to="/shop" className="text-gray-700 hover:text-red-600 font-medium transition">{t('header.shop')}</Link>
            <Link to="/about" className="text-gray-700 hover:text-red-600 font-medium transition">{t('header.aboutUs')}</Link>
            <Link to="/contact" className="text-gray-700 hover:text-red-600 font-medium transition">{t('header.contact')}</Link>
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <LanguageToggle />
            <div className="relative">
              <input
                type="text"
                placeholder={t('header.searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
            {user ? (
              <>
                <Link to="/orders" className="p-2 hover:bg-gray-100 rounded-lg transition" title={t('header.myOrders')}>
                  <Package className="h-6 w-6 text-gray-700" />
                </Link>
                <Link to="/rewards" className="p-2 hover:bg-gray-100 rounded-lg transition" title={t('header.rewards')}>
                  <Award className="h-6 w-6 text-gray-700" />
                </Link>
                <button
                  onClick={signOut}
                  className="p-2 hover:bg-gray-100 rounded-lg transition"
                  title={t('header.signOut')}
                >
                  <LogOut className="h-6 w-6 text-gray-700" />
                </button>
              </>
            ) : (
              <Link to="/signup" className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium">
                <User className="h-5 w-5" />
                {t('header.signUp')}
              </Link>
            )}
            <Link to="/cart" className="relative p-2 hover:bg-gray-100 rounded-lg transition">
              <ShoppingCart className="h-6 w-6 text-gray-700" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-gray-700" />
            ) : (
              <Menu className="h-6 w-6 text-gray-700" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-4 space-y-3">
            <div className="flex justify-center mb-3">
              <LanguageToggle />
            </div>
            <div className="relative mb-4">
              <input
                type="text"
                placeholder={t('header.searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
            <Link to="/" className="block py-2 text-gray-700 hover:text-red-600 font-medium">{t('header.home')}</Link>
            <Link to="/shop" className="block py-2 text-gray-700 hover:text-red-600 font-medium">{t('header.shop')}</Link>
            <Link to="/about" className="block py-2 text-gray-700 hover:text-red-600 font-medium">{t('header.aboutUs')}</Link>
            <Link to="/contact" className="block py-2 text-gray-700 hover:text-red-600 font-medium">{t('header.contact')}</Link>
            {user ? (
              <>
                <Link to="/orders" className="block py-2 text-gray-700 hover:text-red-600 font-medium">{t('header.myOrders')}</Link>
                <Link to="/rewards" className="block py-2 text-gray-700 hover:text-red-600 font-medium">{t('header.rewards')}</Link>
                <button
                  onClick={signOut}
                  className="block w-full text-left py-2 text-gray-700 hover:text-red-600 font-medium"
                >
                  {t('header.signOut')}
                </button>
              </>
            ) : (
              <Link to="/signup" className="block py-2 bg-red-600 text-white hover:bg-red-700 font-medium rounded-lg text-center">{t('header.signUp')}</Link>
            )}
            <Link to="/cart" className="block py-2 text-gray-700 hover:text-red-600 font-medium flex items-center justify-between">
              <span>{t('header.cart')}</span>
              {cartCount > 0 && (
                <span className="bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
