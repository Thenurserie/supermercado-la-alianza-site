import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Award, TrendingUp, Users, Search, Gift } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import { supabase } from '../../lib/supabase';

interface LoyaltyMember {
  id: string;
  user_id: string;
  points_balance: number;
  points_earned_lifetime: number;
  points_redeemed_lifetime: number;
  tier: string;
  created_at: string;
  user_email?: string;
}

interface LoyaltyStats {
  totalMembers: number;
  totalPointsIssued: number;
  totalPointsRedeemed: number;
  activeMembers: number;
}

export default function LoyaltyMembersPage() {
  const { t } = useTranslation();
  const [members, setMembers] = useState<LoyaltyMember[]>([]);
  const [filteredMembers, setFilteredMembers] = useState<LoyaltyMember[]>([]);
  const [stats, setStats] = useState<LoyaltyStats>({
    totalMembers: 0,
    totalPointsIssued: 0,
    totalPointsRedeemed: 0,
    activeMembers: 0
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTier, setSelectedTier] = useState('all');
  const [loading, setLoading] = useState(true);
  const [adjustingPoints, setAdjustingPoints] = useState<string | null>(null);
  const [pointsAdjustment, setPointsAdjustment] = useState('');
  const [adjustmentReason, setAdjustmentReason] = useState('');

  useEffect(() => {
    loadMembers();
  }, []);

  useEffect(() => {
    filterMembers();
  }, [members, searchTerm, selectedTier]);

  const loadMembers = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from('loyalty_points')
      .select('*')
      .order('points_earned_lifetime', { ascending: false });

    if (error) {
      console.error('Error loading members:', error);
      setLoading(false);
      return;
    }

    if (data) {
      const membersWithEmails = await Promise.all(
        data.map(async (member) => {
          const { data: userData } = await supabase.auth.admin.getUserById(member.user_id);
          return {
            ...member,
            user_email: userData?.user?.email || t('adminAlerts.unknown')
          };
        })
      );

      setMembers(membersWithEmails);

      const totalMembers = data.length;
      const totalPointsIssued = data.reduce((sum, m) => sum + m.points_earned_lifetime, 0);
      const totalPointsRedeemed = data.reduce((sum, m) => sum + (m.points_redeemed_lifetime || 0), 0);
      const activeMembers = data.filter(m => m.points_balance > 0).length;

      setStats({
        totalMembers,
        totalPointsIssued,
        totalPointsRedeemed,
        activeMembers
      });
    }

    setLoading(false);
  };

  const filterMembers = () => {
    let filtered = [...members];

    if (searchTerm) {
      filtered = filtered.filter(member =>
        member.user_email?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedTier !== 'all') {
      filtered = filtered.filter(member => member.tier === selectedTier);
    }

    setFilteredMembers(filtered);
  };

  const handleAdjustPoints = async (memberId: string) => {
    const adjustment = parseInt(pointsAdjustment);
    if (isNaN(adjustment) || adjustment === 0) {
      alert(t('adminAlerts.invalidPoints'));
      return;
    }

    if (!adjustmentReason.trim()) {
      alert(t('adminAlerts.provideReason'));
      return;
    }

    const member = members.find(m => m.id === memberId);
    if (!member) return;

    const newBalance = member.points_balance + adjustment;
    if (newBalance < 0) {
      alert(t('adminAlerts.cannotReduceBelow'));
      return;
    }

    try {
      const { error: updateError } = await supabase
        .from('loyalty_points')
        .update({
          points_balance: newBalance,
          points_earned_lifetime: adjustment > 0
            ? member.points_earned_lifetime + adjustment
            : member.points_earned_lifetime
        })
        .eq('id', memberId);

      if (updateError) throw updateError;

      const { error: transactionError } = await supabase
        .from('loyalty_transactions')
        .insert({
          user_id: member.user_id,
          points: adjustment,
          transaction_type: adjustment > 0 ? 'bonus' : 'redeemed',
          description: adjustmentReason
        });

      if (transactionError) throw transactionError;

      alert(t('adminAlerts.pointsAdjusted'));
      setAdjustingPoints(null);
      setPointsAdjustment('');
      setAdjustmentReason('');
      loadMembers();
    } catch (error) {
      console.error('Error adjusting points:', error);
      alert(t('adminAlerts.failedAdjustPoints'));
    }
  };

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{t('adminLoyalty.title')}</h1>
        <p className="text-gray-600">{t('adminLoyalty.subtitle')}</p>
      </div>

      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center gap-3 mb-2">
            <Users className="w-6 h-6 text-blue-600" />
            <h3 className="font-semibold text-gray-700">{t('adminLoyalty.totalMembers')}</h3>
          </div>
          <p className="text-3xl font-bold text-blue-600">{stats.totalMembers}</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-6 h-6 text-green-600" />
            <h3 className="font-semibold text-gray-700">{t('adminLoyalty.pointsIssued')}</h3>
          </div>
          <p className="text-3xl font-bold text-green-600">
            {stats.totalPointsIssued.toLocaleString()}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center gap-3 mb-2">
            <Gift className="w-6 h-6 text-purple-600" />
            <h3 className="font-semibold text-gray-700">{t('adminLoyalty.pointsRedeemed')}</h3>
          </div>
          <p className="text-3xl font-bold text-purple-600">
            {stats.totalPointsRedeemed.toLocaleString()}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center gap-3 mb-2">
            <Award className="w-6 h-6 text-orange-600" />
            <h3 className="font-semibold text-gray-700">{t('adminLoyalty.activeMembers')}</h3>
          </div>
          <p className="text-3xl font-bold text-orange-600">{stats.activeMembers}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder={t('adminLoyalty.searchPlaceholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <select
            value={selectedTier}
            onChange={(e) => setSelectedTier(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">{t('adminLoyalty.allTiers')}</option>
            <option value="bronze">{t('adminLoyalty.bronze')}</option>
            <option value="silver">{t('adminLoyalty.silver')}</option>
            <option value="gold">{t('adminLoyalty.gold')}</option>
            <option value="platinum">{t('adminLoyalty.platinum')}</option>
          </select>
        </div>

        {loading ? (
          <div className="text-center py-8">{t('adminLoyalty.loading')}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold">{t('adminLoyalty.member')}</th>
                  <th className="text-left py-3 px-4 font-semibold">{t('adminLoyalty.tier')}</th>
                  <th className="text-right py-3 px-4 font-semibold">{t('adminLoyalty.currentPoints')}</th>
                  <th className="text-right py-3 px-4 font-semibold">{t('adminLoyalty.lifetimePoints')}</th>
                  <th className="text-right py-3 px-4 font-semibold">{t('adminLoyalty.redeemed')}</th>
                  <th className="text-center py-3 px-4 font-semibold">{t('adminLoyalty.actions')}</th>
                </tr>
              </thead>
              <tbody>
                {filteredMembers.map((member) => (
                  <tr key={member.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-medium">{member.user_email}</p>
                        <p className="text-sm text-gray-500">
                          {t('adminLoyalty.memberSince')} {new Date(member.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        member.tier === 'platinum' ? 'bg-gray-200 text-gray-800' :
                        member.tier === 'gold' ? 'bg-yellow-100 text-yellow-800' :
                        member.tier === 'silver' ? 'bg-gray-100 text-gray-700' :
                        'bg-orange-100 text-orange-800'
                      }`}>
                        {t(`tierNames.${member.tier}`)}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-medium">
                      {member.points_balance.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-right">
                      {member.points_earned_lifetime.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-right">
                      {(member.points_redeemed_lifetime || 0).toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-center">
                      {adjustingPoints === member.id ? (
                        <div className="flex flex-col gap-2">
                          <input
                            type="number"
                            placeholder={t('adminLoyalty.pointsPlaceholder')}
                            value={pointsAdjustment}
                            onChange={(e) => setPointsAdjustment(e.target.value)}
                            className="px-2 py-1 border rounded text-sm"
                          />
                          <input
                            type="text"
                            placeholder={t('adminLoyalty.reasonPlaceholder')}
                            value={adjustmentReason}
                            onChange={(e) => setAdjustmentReason(e.target.value)}
                            className="px-2 py-1 border rounded text-sm"
                          />
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleAdjustPoints(member.id)}
                              className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                            >
                              {t('adminLoyalty.save')}
                            </button>
                            <button
                              onClick={() => {
                                setAdjustingPoints(null);
                                setPointsAdjustment('');
                                setAdjustmentReason('');
                              }}
                              className="px-3 py-1 bg-gray-300 rounded text-sm hover:bg-gray-400"
                            >
                              {t('adminLoyalty.cancel')}
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => setAdjustingPoints(member.id)}
                          className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                        >
                          {t('adminLoyalty.adjustPoints')}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredMembers.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                {t('adminLoyalty.noMembers')}
              </div>
            )}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
