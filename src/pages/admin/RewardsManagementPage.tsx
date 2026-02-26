import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Gift, Plus, Edit2, Trash2, Save, X } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import { supabase } from '../../lib/supabase';

interface LoyaltyReward {
  id: string;
  name: string;
  description: string;
  points_cost: number;
  reward_type: string;
  reward_value: number;
  image_url: string | null;
  active: boolean;
  stock_quantity: number | null;
  created_at: string;
}

interface LoyaltyTier {
  id: string;
  name: string;
  min_points: number;
  points_multiplier: number;
  discount_percentage: number;
}

export default function RewardsManagementPage() {
  const { t } = useTranslation();
  const [rewards, setRewards] = useState<LoyaltyReward[]>([]);
  const [tiers, setTiers] = useState<LoyaltyTier[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingReward, setEditingReward] = useState<string | null>(null);
  const [editingTier, setEditingTier] = useState<string | null>(null);
  const [showAddReward, setShowAddReward] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    points_cost: '',
    reward_type: 'discount',
    reward_value: '',
    image_url: '',
    active: true,
    stock_quantity: ''
  });

  useEffect(() => {
    loadRewards();
    loadTiers();
  }, []);

  const loadRewards = async () => {
    const { data, error } = await supabase
      .from('loyalty_rewards')
      .select('*')
      .order('points_cost', { ascending: true });

    if (!error && data) {
      setRewards(data);
    }
    setLoading(false);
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

  const handleAddReward = async () => {
    if (!formData.name || !formData.description || !formData.points_cost) {
      alert(t('adminAlerts.fillRequiredFields'));
      return;
    }

    const newReward = {
      name: formData.name,
      description: formData.description,
      points_cost: parseInt(formData.points_cost),
      reward_type: formData.reward_type,
      reward_value: parseFloat(formData.reward_value) || 0,
      image_url: formData.image_url || null,
      active: formData.active,
      stock_quantity: formData.stock_quantity ? parseInt(formData.stock_quantity) : null
    };

    const { error } = await supabase
      .from('loyalty_rewards')
      .insert(newReward);

    if (error) {
      console.error('Error adding reward:', error);
      alert(t('adminAlerts.failedAddReward'));
      return;
    }

    setShowAddReward(false);
    setFormData({
      name: '',
      description: '',
      points_cost: '',
      reward_type: 'discount',
      reward_value: '',
      image_url: '',
      active: true,
      stock_quantity: ''
    });
    loadRewards();
  };

  const handleUpdateReward = async (id: string, updates: Partial<LoyaltyReward>) => {
    const { error } = await supabase
      .from('loyalty_rewards')
      .update(updates)
      .eq('id', id);

    if (error) {
      console.error('Error updating reward:', error);
      alert(t('adminAlerts.failedUpdateReward'));
      return;
    }

    setEditingReward(null);
    loadRewards();
  };

  const handleDeleteReward = async (id: string) => {
    if (!confirm(t('adminRewards.confirmDelete'))) return;

    const { error } = await supabase
      .from('loyalty_rewards')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting reward:', error);
      alert(t('adminAlerts.failedDeleteReward'));
      return;
    }

    loadRewards();
  };

  const handleUpdateTier = async (id: string, updates: Partial<LoyaltyTier>) => {
    const { error } = await supabase
      .from('loyalty_tiers')
      .update(updates)
      .eq('id', id);

    if (error) {
      console.error('Error updating tier:', error);
      alert(t('adminAlerts.failedUpdateTier'));
      return;
    }

    setEditingTier(null);
    loadTiers();
  };

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{t('adminRewards.title')}</h1>
        <p className="text-gray-600">{t('adminRewards.subtitle')}</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <Gift className="w-6 h-6" />
                {t('adminRewards.rewardsCatalog')}
              </h2>
              <button
                onClick={() => setShowAddReward(true)}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                <Plus className="w-4 h-4" />
                {t('adminRewards.addReward')}
              </button>
            </div>

            {showAddReward && (
              <div className="border rounded-lg p-4 mb-4 bg-gray-50">
                <h3 className="font-bold mb-3">{t('adminRewards.newReward')}</h3>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder={t('adminRewards.rewardName')}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                  <textarea
                    placeholder={t('adminRewards.description')}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                    rows={2}
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="number"
                      placeholder={t('adminRewards.pointsCost')}
                      value={formData.points_cost}
                      onChange={(e) => setFormData({ ...formData, points_cost: e.target.value })}
                      className="px-3 py-2 border rounded-lg"
                    />
                    <select
                      value={formData.reward_type}
                      onChange={(e) => setFormData({ ...formData, reward_type: e.target.value })}
                      className="px-3 py-2 border rounded-lg"
                    >
                      <option value="discount">{t('adminRewards.discount')}</option>
                      <option value="free_shipping">{t('adminRewards.freeShipping')}</option>
                      <option value="product">{t('adminRewards.productReward')}</option>
                      <option value="voucher">{t('adminRewards.voucher')}</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="number"
                      step="0.01"
                      placeholder={t('adminRewards.rewardValue')}
                      value={formData.reward_value}
                      onChange={(e) => setFormData({ ...formData, reward_value: e.target.value })}
                      className="px-3 py-2 border rounded-lg"
                    />
                    <input
                      type="number"
                      placeholder={t('adminRewards.stockQty')}
                      value={formData.stock_quantity}
                      onChange={(e) => setFormData({ ...formData, stock_quantity: e.target.value })}
                      className="px-3 py-2 border rounded-lg"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder={t('adminRewards.imageUrl')}
                    value={formData.image_url}
                    onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="active"
                      checked={formData.active}
                      onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                      className="w-4 h-4"
                    />
                    <label htmlFor="active" className="text-sm">{t('adminRewards.active')}</label>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={handleAddReward}
                      className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                    >
                      {t('adminRewards.addReward')}
                    </button>
                    <button
                      onClick={() => setShowAddReward(false)}
                      className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
                    >
                      {t('adminRewards.cancel')}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {loading ? (
              <div className="text-center py-8">{t('adminRewards.loading')}</div>
            ) : (
              <div className="space-y-3">
                {rewards.map((reward) => (
                  <div
                    key={reward.id}
                    className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    {editingReward === reward.id ? (
                      <div className="space-y-3">
                        <input
                          type="text"
                          defaultValue={reward.name}
                          id={`name-${reward.id}`}
                          className="w-full px-3 py-2 border rounded-lg"
                        />
                        <textarea
                          defaultValue={reward.description}
                          id={`desc-${reward.id}`}
                          className="w-full px-3 py-2 border rounded-lg"
                          rows={2}
                        />
                        <div className="grid grid-cols-2 gap-3">
                          <input
                            type="number"
                            defaultValue={reward.points_cost}
                            id={`cost-${reward.id}`}
                            className="px-3 py-2 border rounded-lg"
                          />
                          <input
                            type="number"
                            step="0.01"
                            defaultValue={reward.reward_value}
                            id={`value-${reward.id}`}
                            className="px-3 py-2 border rounded-lg"
                          />
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              const name = (document.getElementById(`name-${reward.id}`) as HTMLInputElement).value;
                              const description = (document.getElementById(`desc-${reward.id}`) as HTMLTextAreaElement).value;
                              const points_cost = parseInt((document.getElementById(`cost-${reward.id}`) as HTMLInputElement).value);
                              const reward_value = parseFloat((document.getElementById(`value-${reward.id}`) as HTMLInputElement).value);
                              handleUpdateReward(reward.id, { name, description, points_cost, reward_value });
                            }}
                            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                          >
                            <Save className="w-4 h-4" />
                            {t('adminRewards.save')}
                          </button>
                          <button
                            onClick={() => setEditingReward(null)}
                            className="flex items-center gap-2 bg-gray-300 px-4 py-2 rounded-lg hover:bg-gray-400"
                          >
                            <X className="w-4 h-4" />
                            {t('adminRewards.cancel')}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <h3 className="font-bold text-lg">{reward.name}</h3>
                            <p className="text-sm text-gray-600">{reward.description}</p>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => setEditingReward(reward.id)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteReward(reward.id)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-bold text-blue-600">
                            {reward.points_cost} {t('adminRewards.points')}
                          </span>
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-1 rounded ${reward.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                              {reward.active ? t('adminRewards.active') : t('adminRewards.inactive')}
                            </span>
                            <button
                              onClick={() => handleUpdateReward(reward.id, { active: !reward.active })}
                              className="text-blue-600 hover:underline text-xs"
                            >
                              {t('adminRewards.toggle')}
                            </button>
                          </div>
                        </div>
                        {reward.stock_quantity !== null && (
                          <p className="text-xs text-gray-500 mt-1">
                            {t('adminRewards.stock')}: {reward.stock_quantity}
                          </p>
                        )}
                      </>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-6">{t('adminRewards.membershipTiers')}</h2>
            <div className="space-y-4">
              {tiers.map((tier) => (
                <div
                  key={tier.id}
                  className="border-2 rounded-lg p-4"
                >
                  {editingTier === tier.id ? (
                    <div className="space-y-3">
                      <input
                        type="text"
                        defaultValue={tier.name}
                        id={`tier-name-${tier.id}`}
                        className="w-full px-3 py-2 border rounded-lg font-bold"
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs text-gray-600">{t('adminRewards.minPoints')}</label>
                          <input
                            type="number"
                            defaultValue={tier.min_points}
                            id={`tier-min-${tier.id}`}
                            className="w-full px-3 py-2 border rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="text-xs text-gray-600">{t('adminRewards.pointsMultiplier')}</label>
                          <input
                            type="number"
                            step="0.01"
                            defaultValue={tier.points_multiplier}
                            id={`tier-mult-${tier.id}`}
                            className="w-full px-3 py-2 border rounded-lg"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-xs text-gray-600">{t('adminRewards.discountPercent')}</label>
                        <input
                          type="number"
                          step="0.01"
                          defaultValue={tier.discount_percentage}
                          id={`tier-discount-${tier.id}`}
                          className="w-full px-3 py-2 border rounded-lg"
                        />
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            const name = (document.getElementById(`tier-name-${tier.id}`) as HTMLInputElement).value;
                            const min_points = parseInt((document.getElementById(`tier-min-${tier.id}`) as HTMLInputElement).value);
                            const points_multiplier = parseFloat((document.getElementById(`tier-mult-${tier.id}`) as HTMLInputElement).value);
                            const discount_percentage = parseFloat((document.getElementById(`tier-discount-${tier.id}`) as HTMLInputElement).value);
                            handleUpdateTier(tier.id, { name, min_points, points_multiplier, discount_percentage });
                          }}
                          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                        >
                          <Save className="w-4 h-4" />
                          {t('adminRewards.save')}
                        </button>
                        <button
                          onClick={() => setEditingTier(null)}
                          className="flex items-center gap-2 bg-gray-300 px-4 py-2 rounded-lg hover:bg-gray-400"
                        >
                          <X className="w-4 h-4" />
                          {t('adminRewards.cancel')}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-xl font-bold">{t(`tierNames.${tier.name}`)}</h3>
                        <button
                          onClick={() => setEditingTier(tier.id)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="space-y-2 text-sm">
                        <p>
                          <span className="text-gray-600">{t('adminRewards.requiredPoints')}</span>{' '}
                          <span className="font-bold">{tier.min_points.toLocaleString()}</span>
                        </p>
                        <p>
                          <span className="text-gray-600">{t('adminRewards.pointsMultiplier')}:</span>{' '}
                          <span className="font-bold">{tier.points_multiplier}x</span>
                        </p>
                        <p>
                          <span className="text-gray-600">{t('adminRewards.discountPercent')}:</span>{' '}
                          <span className="font-bold">{tier.discount_percentage}%</span>
                        </p>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
