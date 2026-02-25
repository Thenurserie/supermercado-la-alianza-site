import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Award, Gift, TrendingUp, Crown, Star, ShoppingCart, Percent, Truck } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useAuth } from '../contexts/AuthContext';

const tiers = [
  { name: 'Bronze', min_points: 0, multiplier: 1, discount: 0, icon: Award, color: 'text-orange-600', bg: 'bg-orange-50 border-orange-200' },
  { name: 'Silver', min_points: 500, multiplier: 1.25, discount: 5, icon: Star, color: 'text-gray-400', bg: 'bg-gray-50 border-gray-300' },
  { name: 'Gold', min_points: 2000, multiplier: 1.5, discount: 10, icon: Award, color: 'text-yellow-500', bg: 'bg-yellow-50 border-yellow-300' },
  { name: 'Platinum', min_points: 5000, multiplier: 2, discount: 15, icon: Crown, color: 'text-purple-500', bg: 'bg-purple-50 border-purple-300' },
];

export default function RewardsPage() {
  const { t } = useTranslation();
  const { user } = useAuth();

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50">
        {/* Hero */}
        <div className="bg-gradient-to-r from-red-600 to-amber-600 py-16">
          <div className="max-w-4xl mx-auto px-4 text-center text-white">
            <Award className="w-16 h-16 mx-auto mb-4" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('rewards.programTitle')}</h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              {t('rewards.programDescription')}
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-12">
          {/* How it works */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">{t('rewards.howItWorks')}</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl shadow-md p-8">
                <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ShoppingCart className="w-7 h-7 text-red-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">{t('rewards.step1Title')}</h3>
                <p className="text-gray-600">{t('rewards.step1Desc')}</p>
              </div>
              <div className="bg-white rounded-xl shadow-md p-8">
                <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-7 h-7 text-amber-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">{t('rewards.step2Title')}</h3>
                <p className="text-gray-600">{t('rewards.step2Desc')}</p>
              </div>
              <div className="bg-white rounded-xl shadow-md p-8">
                <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Gift className="w-7 h-7 text-green-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">{t('rewards.step3Title')}</h3>
                <p className="text-gray-600">{t('rewards.step3Desc')}</p>
              </div>
            </div>
          </div>

          {/* Membership Tiers */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">{t('rewards.membershipTiers')}</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {tiers.map((tier) => {
                const Icon = tier.icon;
                return (
                  <div key={tier.name} className={`rounded-xl border-2 p-6 ${tier.bg}`}>
                    <Icon className={`w-10 h-10 ${tier.color} mb-3`} />
                    <h3 className="text-2xl font-bold mb-1">{tier.name}</h3>
                    <p className="text-sm text-gray-600 mb-4">
                      {tier.min_points === 0 ? t('rewards.startingTier') : `${tier.min_points.toLocaleString()} ${t('rewards.lifetimePointsLabel')}`}
                    </p>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-green-600 shrink-0" />
                        {tier.multiplier}x {t('rewards.pointsPerDollar')}
                      </li>
                      {tier.discount > 0 && (
                        <li className="flex items-center gap-2">
                          <Percent className="w-4 h-4 text-blue-600 shrink-0" />
                          {tier.discount}% {t('rewards.discountOnOrders')}
                        </li>
                      )}
                      {tier.name === 'Gold' && (
                        <li className="flex items-center gap-2">
                          <Truck className="w-4 h-4 text-purple-600 shrink-0" />
                          {t('rewards.freeShipping')}
                        </li>
                      )}
                      {tier.name === 'Platinum' && (
                        <>
                          <li className="flex items-center gap-2">
                            <Truck className="w-4 h-4 text-purple-600 shrink-0" />
                            {t('rewards.freeShipping')}
                          </li>
                          <li className="flex items-center gap-2">
                            <Gift className="w-4 h-4 text-red-600 shrink-0" />
                            {t('rewards.exclusiveRewards')}
                          </li>
                        </>
                      )}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Member dashboard or CTA */}
          {user ? (
            <div className="bg-white rounded-xl shadow-md p-8 text-center">
              <Award className="w-12 h-12 text-orange-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2">
                {(user as any).firstName
                  ? `${t('rewards.welcomeMember')}, ${(user as any).firstName} ${(user as any).lastName || ''}!`
                  : `${t('rewards.welcomeMember')}!`
                }
              </h2>
              {user.email && (
                <p className="text-gray-500 text-sm mb-2">{user.email}</p>
              )}
              <p className="text-gray-600 mb-2">{t('rewards.memberStatus')}</p>
              <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-700 px-4 py-2 rounded-full font-semibold mb-4">
                <Award className="w-5 h-5" />
                Bronze — 0 {t('rewards.points')}
              </div>
              <p className="text-gray-500 text-sm">{t('rewards.startShoppingToEarn')}</p>
              <Link
                to="/shop"
                className="inline-block mt-4 bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition"
              >
                {t('rewards.shopNow')}
              </Link>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-md p-8 text-center">
              <h2 className="text-2xl font-bold mb-2">{t('rewards.readyToJoin')}</h2>
              <p className="text-gray-600 mb-6">{t('rewards.joinDesc')}</p>
              <Link
                to="/signup"
                className="inline-block bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition"
              >
                {t('rewards.signUpNow')}
              </Link>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
