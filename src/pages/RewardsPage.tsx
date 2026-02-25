import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Award, Gift, TrendingUp, History, Crown, Star } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

interface LoyaltyPoints {
  id: string;
  points_balance: number;
  points_earned_lifetime: number;
  tier: string;
  tier_id: string | null;
}

interface LoyaltyTier {
  id: string;
  name: string;
  min_points: number;
  points_multiplier: number;
  discount_percentage: number;
}

interface LoyaltyTransaction {
  id: string;
  points: number;
  transaction_type: string;
  description: string;
  created_at: string;
}

interface LoyaltyReward {
  id: string;
  name: string;
  description: string;
  points_cost: number;
  reward_type: string;
  reward_value: number;
  image_url: string | null;
  stock_quantity: number | null;
}

export default function RewardsPage() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [loyaltyData, setLoyaltyData] = useState<LoyaltyPoints | null>(null);
  const [tiers, setTiers] = useState<LoyaltyTier[]>([]);
  const [currentTier, setCurrentTier] = useState<LoyaltyTier | null>(null);
  const [nextTier, setNextTier] = useState<LoyaltyTier | null>(null);
  const [transactions, setTransactions] = useState<LoyaltyTransaction[]>([]);
  const [rewards, setRewards] = useState<LoyaltyReward[]>([]);
  const [loading, setLoading] = useState(true);
  const [redeeming, setRedeeming] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      loadLoyaltyData();
      loadTiers();
      loadTransactions();
      loadRewards();
    } else {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (loyaltyData && tiers.length > 0) {
      const sortedTiers = [...tiers].sort((a, b) => a.min_points - b.min_points);
      const current = sortedTiers
        .filter(t => loyaltyData.points_earned_lifetime >= t.min_points)
        .pop();
      const next = sortedTiers.find(
        t => t.min_points > loyaltyData.points_earned_lifetime
      );
      setCurrentTier(current || null);
      setNextTier(next || null);
    }
  }, [loyaltyData, tiers]);

  const loadLoyaltyData = async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from('loyalty_points')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle();

    if (error) {
      console.error('Error loading loyalty data:', error);
      return;
    }

    if (!data) {
      const { data: newData, error: createError } = await supabase
        .from('loyalty_points')
        .insert({
          user_id: user.id,
          points_balance: 0,
          points_earned_lifetime: 0,
          tier: 'bronze'
        })
        .select()
        .single();

      if (!createError && newData) {
        setLoyaltyData(newData);
      }
    } else {
      setLoyaltyData(data);
    }
  };

  const loadTiers = async () => {
    const { data, error } = await supabase
      .from('loyalty_tiers')
      .select('*')
      .order('min_points', { ascending: true });

    if (!error && data) {
      setTiers(data);
    }
  };

  const loadTransactions = async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from('loyalty_transactions')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(10);

    if (!error && data) {
      setTransactions(data);
    }
    setLoading(false);
  };

  const loadRewards = async () => {
    const { data, error } = await supabase
      .from('loyalty_rewards')
      .select('*')
      .eq('active', true)
      .order('points_cost', { ascending: true });

    if (!error && data) {
      setRewards(data);
    }
  };

  const handleRedeem = async (reward: LoyaltyReward) => {
    if (!user || !loyaltyData) return;

    if (loyaltyData.points_balance < reward.points_cost) {
      alert(t('rewards.notEnoughPoints'));
      return;
    }

    setRedeeming(reward.id);

    try {
      const newBalance = loyaltyData.points_balance - reward.points_cost;
      const newRedeemed = (loyaltyData.points_redeemed_lifetime || 0) + reward.points_cost;

      const { error: updateError } = await supabase
        .from('loyalty_points')
        .update({
          points_balance: newBalance,
          points_redeemed_lifetime: newRedeemed
        })
        .eq('user_id', user.id);

      if (updateError) throw updateError;

      const { error: transactionError } = await supabase
        .from('loyalty_transactions')
        .insert({
          user_id: user.id,
          points: -reward.points_cost,
          transaction_type: 'redeemed',
          description: `Redeemed: ${reward.name}`
        });

      if (transactionError) throw transactionError;

      alert(t('rewards.redeemSuccess', { name: reward.name }));
      loadLoyaltyData();
      loadTransactions();
    } catch (error) {
      console.error('Error redeeming reward:', error);
      alert(t('rewards.redeemFailed'));
    } finally {
      setRedeeming(null);
    }
  };

  const getProgressToNextTier = () => {
    if (!loyaltyData || !nextTier) return 100;
    const current = currentTier?.min_points || 0;
    const next = nextTier.min_points;
    const progress = loyaltyData.points_earned_lifetime - current;
    const total = next - current;
    return Math.min((progress / total) * 100, 100);
  };

  const getTierIcon = (tierName: string) => {
    switch (tierName.toLowerCase()) {
      case 'platinum':
        return <Crown className="w-8 h-8 text-gray-400" />;
      case 'gold':
        return <Award className="w-8 h-8 text-yellow-500" />;
      case 'silver':
        return <Star className="w-8 h-8 text-gray-300" />;
      default:
        return <Award className="w-8 h-8 text-orange-600" />;
    }
  };

  if (!user) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-gray-50 py-12">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <Award className="w-16 h-16 text-blue-600 mx-auto mb-4" />
            <h1 className="text-3xl font-bold mb-4">{t('rewards.joinTitle')}</h1>
            <p className="text-gray-600 mb-8">
              {t('rewards.joinDesc')}
            </p>
            <Link
              to="/login"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              {t('rewards.signIn')}
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (loading) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-gray-50 py-12">
          <div className="text-center">{t('common.loading')}</div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-8">{t('rewards.programTitle')}</h1>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3 mb-2">
                <Gift className="w-6 h-6 text-blue-600" />
                <h2 className="text-lg font-semibold">{t('rewards.availablePoints')}</h2>
              </div>
              <p className="text-4xl font-bold text-blue-600">
                {loyaltyData?.points_balance || 0}
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="w-6 h-6 text-green-600" />
                <h2 className="text-lg font-semibold">{t('rewards.lifetimePoints')}</h2>
              </div>
              <p className="text-4xl font-bold text-green-600">
                {loyaltyData?.points_earned_lifetime || 0}
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3 mb-2">
                {currentTier && getTierIcon(currentTier.name)}
                <h2 className="text-lg font-semibold">{t('rewards.currentTier')}</h2>
              </div>
              <p className="text-2xl font-bold capitalize">
                {currentTier?.name || 'Bronze'}
              </p>
              {currentTier && currentTier.discount_percentage > 0 && (
                <p className="text-sm text-gray-600 mt-1">
                  {currentTier.discount_percentage}% {t('rewards.discountOnOrders')}
                </p>
              )}
            </div>
          </div>

          {nextTier && (
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
              <h2 className="text-xl font-semibold mb-4">{t('rewards.progressTo')} {nextTier.name}</h2>
              <div className="relative h-4 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="absolute h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-500"
                  style={{ width: `${getProgressToNextTier()}%` }}
                />
              </div>
              <p className="text-sm text-gray-600 mt-2">
                {nextTier.min_points - (loyaltyData?.points_earned_lifetime || 0)} {t('rewards.morePointsNeeded')}
              </p>
            </div>
          )}

          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3 mb-6">
                <History className="w-6 h-6 text-gray-700" />
                <h2 className="text-2xl font-bold">{t('rewards.recentActivity')}</h2>
              </div>
              <div className="space-y-4">
                {transactions.length === 0 ? (
                  <p className="text-gray-500">{t('rewards.noTransactions')}</p>
                ) : (
                  transactions.map((transaction) => (
                    <div
                      key={transaction.id}
                      className="flex justify-between items-center border-b pb-3"
                    >
                      <div>
                        <p className="font-medium">{transaction.description}</p>
                        <p className="text-sm text-gray-500">
                          {new Date(transaction.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <span
                        className={`font-bold ${
                          transaction.points > 0 ? 'text-green-600' : 'text-red-600'
                        }`}
                      >
                        {transaction.points > 0 ? '+' : ''}
                        {transaction.points}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold mb-6">{t('rewards.membershipTiers')}</h2>
              <div className="space-y-4">
                {tiers.map((tier) => (
                  <div
                    key={tier.id}
                    className={`p-4 rounded-lg border-2 ${
                      currentTier?.id === tier.id
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {getTierIcon(tier.name)}
                        <h3 className="text-lg font-bold capitalize">{tier.name}</h3>
                      </div>
                      {currentTier?.id === tier.id && (
                        <span className="text-sm bg-blue-600 text-white px-3 py-1 rounded-full">
                          {t('rewards.current')}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600">
                      {t('rewards.requires')} {tier.min_points.toLocaleString()} {t('rewards.lifetimePointsLabel')}
                    </p>
                    {tier.discount_percentage > 0 && (
                      <p className="text-sm text-green-600 font-medium mt-1">
                        {tier.discount_percentage}% {t('rewards.discountOnOrders')}
                      </p>
                    )}
                    {tier.points_multiplier > 1 && (
                      <p className="text-sm text-blue-600 font-medium">
                        {tier.points_multiplier}x {t('rewards.pointsEarning')}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-6">{t('rewards.redeemRewards')}</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rewards.map((reward) => (
                <div key={reward.id} className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                  {reward.image_url && (
                    <img
                      src={reward.image_url}
                      alt={reward.name}
                      className="w-full h-40 object-cover rounded-lg mb-4"
                    />
                  )}
                  <h3 className="text-lg font-bold mb-2">{reward.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{reward.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-blue-600">
                      {reward.points_cost}
                      <span className="text-sm text-gray-600 ml-1">{t('rewards.points')}</span>
                    </span>
                    <button
                      onClick={() => handleRedeem(reward)}
                      disabled={
                        !loyaltyData ||
                        loyaltyData.points_balance < reward.points_cost ||
                        redeeming === reward.id
                      }
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        loyaltyData && loyaltyData.points_balance >= reward.points_cost
                          ? 'bg-blue-600 text-white hover:bg-blue-700'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      {redeeming === reward.id ? t('rewards.redeeming') : t('rewards.redeem')}
                    </button>
                  </div>
                  {reward.stock_quantity !== null && (
                    <p className="text-xs text-gray-500 mt-2">
                      {reward.stock_quantity} {t('rewards.remaining')}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
