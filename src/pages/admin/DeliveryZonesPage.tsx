import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { supabase } from '../../lib/supabase';
import AdminLayout from '../../components/admin/AdminLayout';
import { MapPin, Plus, Edit2, Trash2, Save, X } from 'lucide-react';

interface DeliveryZone {
  id: string;
  name: string;
  zip_codes: string[];
  delivery_fee: number;
  min_order_amount: number;
  is_active: boolean;
}

export default function DeliveryZonesPage() {
  const { t } = useTranslation();
  const [zones, setZones] = useState<DeliveryZone[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    zip_codes: '',
    delivery_fee: '',
    min_order_amount: '',
    is_active: true,
  });

  useEffect(() => {
    fetchZones();
  }, []);

  async function fetchZones() {
    const { data } = await supabase.from('delivery_zones').select('*').order('name');

    if (data) {
      setZones(data);
    }
    setLoading(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const zoneData = {
      name: formData.name,
      zip_codes: formData.zip_codes.split(',').map((z) => z.trim()),
      delivery_fee: parseFloat(formData.delivery_fee),
      min_order_amount: parseFloat(formData.min_order_amount),
      is_active: formData.is_active,
    };

    if (editingId) {
      const { error } = await supabase.from('delivery_zones').update(zoneData).eq('id', editingId);

      if (!error) {
        setEditingId(null);
        resetForm();
        fetchZones();
      }
    } else {
      const { error } = await supabase.from('delivery_zones').insert(zoneData);

      if (!error) {
        setShowAddForm(false);
        resetForm();
        fetchZones();
      }
    }
  }

  function editZone(zone: DeliveryZone) {
    setFormData({
      name: zone.name,
      zip_codes: zone.zip_codes.join(', '),
      delivery_fee: zone.delivery_fee.toString(),
      min_order_amount: zone.min_order_amount.toString(),
      is_active: zone.is_active,
    });
    setEditingId(zone.id);
    setShowAddForm(false);
  }

  async function deleteZone(id: string) {
    if (confirm(t('adminDeliveryZones.confirmDelete'))) {
      const { error } = await supabase.from('delivery_zones').delete().eq('id', id);

      if (!error) {
        fetchZones();
      }
    }
  }

  function resetForm() {
    setFormData({
      name: '',
      zip_codes: '',
      delivery_fee: '',
      min_order_amount: '',
      is_active: true,
    });
  }

  function cancelEdit() {
    setEditingId(null);
    setShowAddForm(false);
    resetForm();
  }

  return (
    <AdminLayout>
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <MapPin className="h-8 w-8 text-red-600" />
            <h1 className="text-3xl font-bold text-gray-900">{t('adminDeliveryZones.title')}</h1>
          </div>
          <button
            onClick={() => {
              setShowAddForm(true);
              setEditingId(null);
              resetForm();
            }}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition"
          >
            <Plus className="h-5 w-5" />
            {t('adminDeliveryZones.addZone')}
          </button>
        </div>
        <p className="text-gray-600">{t('adminDeliveryZones.subtitle')}</p>
      </div>

      {(showAddForm || editingId) && (
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            {editingId ? t('adminDeliveryZones.editZone') : t('adminDeliveryZones.addNewZone')}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{t('adminDeliveryZones.zoneName')}</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder={t('adminDeliveryZones.zoneName')}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('adminDeliveryZones.zipCodes')}
                </label>
                <input
                  type="text"
                  required
                  value={formData.zip_codes}
                  onChange={(e) => setFormData({ ...formData, zip_codes: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder={t('adminDeliveryZones.zipCodes')}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('adminDeliveryZones.deliveryFee')}
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={formData.delivery_fee}
                  onChange={(e) => setFormData({ ...formData, delivery_fee: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('adminDeliveryZones.minOrderAmount')}
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={formData.min_order_amount}
                  onChange={(e) => setFormData({ ...formData, min_order_amount: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="is_active"
                checked={formData.is_active}
                onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
              />
              <label htmlFor="is_active" className="text-sm font-medium text-gray-700">
                {t('adminDeliveryZones.active')}
              </label>
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold transition"
              >
                <Save className="h-4 w-4" />
                {editingId ? t('adminDeliveryZones.update') : t('adminDeliveryZones.create')}
              </button>
              <button
                type="button"
                onClick={cancelEdit}
                className="flex items-center gap-2 border border-gray-300 hover:bg-gray-50 text-gray-700 px-6 py-2 rounded-lg font-semibold transition"
              >
                <X className="h-4 w-4" />
                {t('adminDeliveryZones.cancel')}
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">{t('adminDeliveryZones.loadingZones')}</p>
        </div>
      ) : zones.length === 0 ? (
        <div className="text-center py-12 bg-white border border-gray-200 rounded-lg">
          <MapPin className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">{t('adminDeliveryZones.noZones')}</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {zones.map((zone) => (
            <div
              key={zone.id}
              className={`bg-white border rounded-lg p-6 ${
                editingId === zone.id ? 'border-red-500 ring-2 ring-red-200' : 'border-gray-200'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{zone.name}</h3>
                    {zone.is_active ? (
                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
                        {t('adminDeliveryZones.active')}
                      </span>
                    ) : (
                      <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs font-semibold rounded-full">
                        {t('adminDeliveryZones.inactive')}
                      </span>
                    )}
                  </div>
                  <div className="space-y-2 text-gray-600">
                    <p>
                      <strong>{t('adminDeliveryZones.zipCodesLabel')}</strong> {zone.zip_codes.join(', ')}
                    </p>
                    <p>
                      <strong>{t('adminDeliveryZones.deliveryFeeLabel')}</strong> ${zone.delivery_fee.toFixed(2)}
                    </p>
                    <p>
                      <strong>{t('adminDeliveryZones.minimumOrder')}</strong> ${zone.min_order_amount.toFixed(2)}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => editZone(zone)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded transition"
                    title={t('common.edit')}
                  >
                    <Edit2 className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => deleteZone(zone.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded transition"
                    title={t('common.delete')}
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  );
}
