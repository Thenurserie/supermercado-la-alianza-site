import { Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { AdminAuthProvider } from './contexts/AdminAuthContext';
import { CartProvider } from './contexts/CartContext';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import CategoryPage from './pages/CategoryPage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import FAQPage from './pages/FAQPage';
import ShippingPage from './pages/ShippingPage';
import ReturnsPage from './pages/ReturnsPage';
import LoginPage from './pages/LoginPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderConfirmationPage from './pages/OrderConfirmationPage';
import OrdersPage from './pages/OrdersPage';
import RewardsPage from './pages/RewardsPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfServicePage from './pages/TermsOfServicePage';
import AccessibilityPage from './pages/AccessibilityPage';
import CookieConsent from './components/CookieConsent';
import DashboardPage from './pages/admin/DashboardPage';
import ProductsPage from './pages/admin/ProductsPage';
import CategoriesPage from './pages/admin/CategoriesPage';
import SubscribersPage from './pages/admin/SubscribersPage';
import AdminOrdersPage from './pages/admin/OrdersPage';
import DeliveryZonesPage from './pages/admin/DeliveryZonesPage';
import CouponsPage from './pages/admin/CouponsPage';
import LoyaltyMembersPage from './pages/admin/LoyaltyMembersPage';
import RewardsManagementPage from './pages/admin/RewardsManagementPage';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import SiteConfigPage from './pages/admin/SiteConfigPage';

function App() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div></div>}>
    <BrowserRouter>
      <Routes>
        <Route path="/admin/*" element={
          <AdminAuthProvider>
            <Routes>
              <Route path="login" element={<AdminLoginPage />} />
              <Route path="" element={<DashboardPage />} />
              <Route path="products" element={<ProductsPage />} />
              <Route path="categories" element={<CategoriesPage />} />
              <Route path="subscribers" element={<SubscribersPage />} />
              <Route path="orders" element={<AdminOrdersPage />} />
              <Route path="delivery-zones" element={<DeliveryZonesPage />} />
              <Route path="coupons" element={<CouponsPage />} />
              <Route path="loyalty" element={<LoyaltyMembersPage />} />
              <Route path="rewards" element={<RewardsManagementPage />} />
              <Route path="site-config" element={<SiteConfigPage />} />
            </Routes>
          </AdminAuthProvider>
        } />
        <Route path="*" element={
          <AuthProvider>
            <CartProvider>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/shop" element={<ShopPage />} />
                <Route path="/category/:slug" element={<CategoryPage />} />
                <Route path="/product/:id" element={<ProductPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/faq" element={<FAQPage />} />
                <Route path="/shipping" element={<ShippingPage />} />
                <Route path="/returns" element={<ReturnsPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<LoginPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/order-confirmation/:orderId" element={<OrderConfirmationPage />} />
                <Route path="/orders" element={<OrdersPage />} />
                <Route path="/rewards" element={<RewardsPage />} />
                <Route path="/privacy" element={<PrivacyPolicyPage />} />
                <Route path="/terms" element={<TermsOfServicePage />} />
                <Route path="/accessibility" element={<AccessibilityPage />} />
              </Routes>
              <CookieConsent />
            </CartProvider>
          </AuthProvider>
        } />
      </Routes>
    </BrowserRouter>
    </Suspense>
  );
}

export default App;
