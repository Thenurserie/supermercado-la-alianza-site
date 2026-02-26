import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Truck, Clock, Tag, Gift, CreditCard, MapPin, Calendar, AlertTriangle } from 'lucide-react';

interface DeliveryZone {
  id: string;
  name: string;
  zip_codes: string[];
  delivery_fee: number;
  min_order_amount: number;
}

interface PickupSlot {
  id: string;
  day_of_week: number;
  start_time: string;
  end_time: string;
  max_orders: number;
}

interface Coupon {
  id: string;
  code: string;
  discount_type: 'percentage' | 'fixed';
  discount_value: number;
  min_purchase: number;
  max_discount: number | null;
}

interface LoyaltyPoints {
  points_balance: number;
  tier: string;
}

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const { t } = useTranslation();

  const [orderType, setOrderType] = useState<'delivery' | 'pickup'>('delivery');
  const [deliveryZones, setDeliveryZones] = useState<DeliveryZone[]>([]);
  const [pickupSlots, setPickupSlots] = useState<PickupSlot[]>([]);
  const [selectedZone, setSelectedZone] = useState<string>('');
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [pickupDate, setPickupDate] = useState<string>('');
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [loyaltyPoints, setLoyaltyPoints] = useState<LoyaltyPoints | null>(null);
  const [pointsToRedeem, setPointsToRedeem] = useState(0);
  const [loading, setLoading] = useState(false);
  const [couponError, setCouponError] = useState('');
  const [ageConfirmed, setAgeConfirmed] = useState(false);

  const hasAlcohol = cart.some((item) => item.is_alcohol);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    specialInstructions: '',
  });

  useEffect(() => {
    if (hasAlcohol) {
      setOrderType('pickup');
    }
  }, [hasAlcohol]);

  useEffect(() => {
    fetchDeliveryZones();
    fetchPickupSlots();
    if (user) {
      fetchLoyaltyPoints();
    }
  }, [user]);

  async function fetchDeliveryZones() {
    const { data } = await supabase
      .from('delivery_zones')
      .select('*')
      .eq('is_active', true)
      .order('name');
    if (data) setDeliveryZones(data);
  }

  async function fetchPickupSlots() {
    const { data } = await supabase
      .from('pickup_time_slots')
      .select('*')
      .eq('is_active', true)
      .order('day_of_week, start_time');
    if (data) setPickupSlots(data);
  }

  async function fetchLoyaltyPoints() {
    if (!user) return;
    const { data } = await supabase
      .from('loyalty_points')
      .select('points_balance, tier')
      .eq('user_id', user.id)
      .maybeSingle();
    if (data) setLoyaltyPoints(data);
  }

  async function applyCoupon() {
    setCouponError('');
    if (!couponCode.trim()) return;

    const { data, error } = await supabase
      .from('coupons')
      .select('*')
      .eq('code', couponCode.toUpperCase())
      .eq('is_active', true)
      .maybeSingle();

    if (error || !data) {
      setCouponError(t('checkout.invalidCoupon'));
      return;
    }

    if (data.valid_until && new Date(data.valid_until) < new Date()) {
      setCouponError(t('checkout.expiredCoupon'));
      return;
    }

    if (data.min_purchase > cartTotal) {
      setCouponError(t('checkout.minPurchase', { amount: data.min_purchase.toFixed(2) }));
      return;
    }

    if (data.usage_limit && data.usage_count >= data.usage_limit) {
      setCouponError(t('checkout.usageLimitReached'));
      return;
    }

    setAppliedCoupon(data);
  }

  function removeCoupon() {
    setAppliedCoupon(null);
    setCouponCode('');
    setCouponError('');
  }

  function calculateDiscount() {
    if (!appliedCoupon) return 0;

    if (appliedCoupon.discount_type === 'percentage') {
      const discount = (cartTotal * appliedCoupon.discount_value) / 100;
      return appliedCoupon.max_discount
        ? Math.min(discount, appliedCoupon.max_discount)
        : discount;
    }
    return appliedCoupon.discount_value;
  }

  function calculateDeliveryFee() {
    if (orderType === 'pickup') return 0;
    const zone = deliveryZones.find((z) => z.id === selectedZone);
    return zone ? zone.delivery_fee : 0;
  }

  function calculatePointsDiscount() {
    return pointsToRedeem * 0.01;
  }

  function calculateTax() {
    const subtotalAfterDiscounts = cartTotal - calculateDiscount() - calculatePointsDiscount();
    return Math.max(0, subtotalAfterDiscounts) * 0.08;
  }

  function calculateTotal() {
    return (
      cartTotal +
      calculateDeliveryFee() -
      calculateDiscount() -
      calculatePointsDiscount() +
      calculateTax()
    );
  }

  function calculatePointsEarned() {
    return Math.floor(calculateTotal() / 10);
  }

  const maxRedeemablePoints = loyaltyPoints
    ? Math.min(loyaltyPoints.points_balance, Math.floor(cartTotal * 0.2))
    : 0;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      const orderNumber = await generateOrderNumber();
      const deliveryFee = calculateDeliveryFee();
      const discountAmount = calculateDiscount();
      const pointsDiscount = calculatePointsDiscount();
      const taxAmount = calculateTax();
      const totalAmount = calculateTotal();

      const orderData = {
        order_number: orderNumber,
        user_id: user?.id || null,
        order_type: orderType,
        status: 'pending',
        subtotal: cartTotal,
        delivery_fee: deliveryFee,
        discount_amount: discountAmount + pointsDiscount,
        points_redeemed: pointsToRedeem,
        points_earned: calculatePointsEarned(),
        tax_amount: taxAmount,
        total_amount: totalAmount,
        coupon_code: appliedCoupon?.code || null,
        delivery_zone_id: orderType === 'delivery' ? selectedZone : null,
        delivery_address:
          orderType === 'delivery'
            ? {
                address: formData.address,
                city: formData.city,
                state: formData.state,
                zipCode: formData.zipCode,
              }
            : null,
        pickup_time_slot_id: orderType === 'pickup' ? selectedSlot : null,
        pickup_date: orderType === 'pickup' ? pickupDate : null,
        customer_name: formData.name,
        customer_email: formData.email,
        customer_phone: formData.phone,
        special_instructions: formData.specialInstructions || null,
      };

      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert(orderData)
        .select()
        .single();

      if (orderError) throw orderError;

      const orderItems = cart.map((item) => ({
        order_id: order.id,
        product_id: item.id,
        product_name: item.name,
        product_price: item.price,
        quantity: item.quantity,
        subtotal: item.price * item.quantity,
      }));

      const { error: itemsError } = await supabase.from('order_items').insert(orderItems);

      if (itemsError) throw itemsError;

      if (appliedCoupon) {
        await supabase
          .from('coupons')
          .update({ usage_count: appliedCoupon.usage_count + 1 })
          .eq('id', appliedCoupon.id);
      }

      if (user) {
        let currentPoints = loyaltyPoints?.points_balance || 0;

        if (pointsToRedeem > 0) {
          await supabase.from('loyalty_transactions').insert({
            user_id: user.id,
            points: -pointsToRedeem,
            transaction_type: 'redeemed',
            description: `Redeemed for order ${orderNumber}`,
            order_id: order.id,
          });
          currentPoints -= pointsToRedeem;
        }

        const pointsEarned = calculatePointsEarned();
        await supabase.from('loyalty_transactions').insert({
          user_id: user.id,
          points: pointsEarned,
          transaction_type: 'earned',
          description: `Earned from order ${orderNumber}`,
          order_id: order.id,
        });
        currentPoints += pointsEarned;

        const { data: existingLoyalty } = await supabase
          .from('loyalty_points')
          .select('*')
          .eq('user_id', user.id)
          .maybeSingle();

        if (existingLoyalty) {
          await supabase
            .from('loyalty_points')
            .update({
              points_balance: currentPoints,
              points_earned_lifetime: existingLoyalty.points_earned_lifetime + pointsEarned,
              points_redeemed_lifetime:
                existingLoyalty.points_redeemed_lifetime + pointsToRedeem,
              updated_at: new Date().toISOString(),
            })
            .eq('user_id', user.id);
        } else {
          await supabase.from('loyalty_points').insert({
            user_id: user.id,
            points_balance: pointsEarned,
            points_earned_lifetime: pointsEarned,
            points_redeemed_lifetime: 0,
            tier: 'bronze',
          });
        }
      }

      clearCart();
      navigate(`/order-confirmation/${order.id}`);
    } catch (error) {
      console.error('Error creating order:', error);
      alert(t('checkout.orderFailed'));
    } finally {
      setLoading(false);
    }
  }

  async function generateOrderNumber() {
    const { data } = await supabase.rpc('generate_order_number');
    return data;
  }

  const getDayName = (day: number) => {
    const days = [
      t('checkout.sunday'), t('checkout.monday'), t('checkout.tuesday'),
      t('checkout.wednesday'), t('checkout.thursday'), t('checkout.friday'), t('checkout.saturday')
    ];
    return days[day];
  };

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="bg-gradient-to-r from-red-600 to-amber-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{t('checkout.title')}</h1>
          <p className="text-xl text-white/90">{t('checkout.subtitle')}</p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <form onSubmit={handleSubmit} className="lg:grid lg:grid-cols-3 lg:gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('checkout.orderType')}</h2>
              {hasAlcohol && (
                <div className="bg-amber-50 border-2 border-amber-400 rounded-lg p-4 mb-4 flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-amber-800 font-medium">
                    {t('alcohol.checkoutPickupOnly')}
                  </p>
                </div>
              )}
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => !hasAlcohol && setOrderType('delivery')}
                  disabled={hasAlcohol}
                  className={`p-6 border-2 rounded-lg transition ${
                    hasAlcohol
                      ? 'border-gray-200 bg-gray-100 opacity-50 cursor-not-allowed'
                      : orderType === 'delivery'
                        ? 'border-red-600 bg-red-50'
                        : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <Truck className={`h-8 w-8 mx-auto mb-3 ${hasAlcohol ? 'text-gray-400' : 'text-red-600'}`} />
                  <span className={`font-semibold ${hasAlcohol ? 'text-gray-400' : 'text-gray-900'}`}>{t('checkout.delivery')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setOrderType('pickup')}
                  className={`p-6 border-2 rounded-lg transition ${
                    orderType === 'pickup'
                      ? 'border-red-600 bg-red-50'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <Clock className="h-8 w-8 mx-auto mb-3 text-red-600" />
                  <span className="font-semibold text-gray-900">{t('checkout.pickup')}</span>
                </button>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('checkout.contactInfo')}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('checkout.fullName')} *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('checkout.email')} *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('checkout.phone')} *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {orderType === 'delivery' && (
              <>
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <MapPin className="h-6 w-6" />
                    {t('checkout.deliveryAddress')}
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('checkout.streetAddress')} *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {t('checkout.city')} *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {t('checkout.state')} *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.state}
                          onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {t('checkout.zipCode')} *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.zipCode}
                          onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('checkout.deliveryZone')} *
                      </label>
                      <select
                        required
                        value={selectedZone}
                        onChange={(e) => setSelectedZone(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      >
                        <option value="">{t('checkout.selectZone')}</option>
                        {deliveryZones.map((zone) => (
                          <option key={zone.id} value={zone.id}>
                            {zone.name} - ${zone.delivery_fee.toFixed(2)} ({t('checkout.minOrder')}: $
                            {zone.min_order_amount.toFixed(2)})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </>
            )}

            {orderType === 'pickup' && (
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <Calendar className="h-6 w-6" />
                  {t('checkout.pickupDetails')}
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('checkout.pickupDate')} *
                    </label>
                    <input
                      type="date"
                      required
                      value={pickupDate}
                      onChange={(e) => setPickupDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('checkout.timeSlot')} *
                    </label>
                    <select
                      required
                      value={selectedSlot}
                      onChange={(e) => setSelectedSlot(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    >
                      <option value="">{t('checkout.selectTimeSlot')}</option>
                      {pickupSlots.map((slot) => (
                        <option key={slot.id} value={slot.id}>
                          {getDayName(slot.day_of_week)} - {formatTime(slot.start_time)} {t('checkout.to')}{' '}
                          {formatTime(slot.end_time)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            )}

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('checkout.specialInstructions')}
              </label>
              <textarea
                value={formData.specialInstructions}
                onChange={(e) =>
                  setFormData({ ...formData, specialInstructions: e.target.value })
                }
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder={t('checkout.specialPlaceholder')}
              />
            </div>
          </div>

          <div className="lg:col-span-1 mt-8 lg:mt-0">
            <div className="sticky top-24 space-y-6">
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Tag className="h-5 w-5" />
                  {t('checkout.promoCode')}
                </h2>
                {!appliedCoupon ? (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                      placeholder={t('checkout.enterCode')}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    />
                    <button
                      type="button"
                      onClick={applyCoupon}
                      className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition"
                    >
                      {t('checkout.apply')}
                    </button>
                  </div>
                ) : (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-center justify-between">
                    <span className="text-green-800 font-semibold">{appliedCoupon.code}</span>
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="text-red-600 hover:text-red-700 text-sm font-semibold"
                    >
                      {t('checkout.removeCoupon')}
                    </button>
                  </div>
                )}
                {couponError && <p className="text-red-600 text-sm mt-2">{couponError}</p>}
              </div>

              {loyaltyPoints && loyaltyPoints.points_balance > 0 && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Gift className="h-5 w-5" />
                    {t('checkout.loyaltyPoints')}
                  </h2>
                  <p className="text-sm text-gray-600 mb-3">
                    {t('checkout.available')}: {loyaltyPoints.points_balance} {t('checkout.points')} (${' '}
                    {(loyaltyPoints.points_balance * 0.01).toFixed(2)})
                  </p>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="0"
                      max={maxRedeemablePoints}
                      value={pointsToRedeem}
                      onChange={(e) => setPointsToRedeem(Math.min(parseInt(e.target.value) || 0, maxRedeemablePoints))}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    />
                    <button
                      type="button"
                      onClick={() => setPointsToRedeem(maxRedeemablePoints)}
                      className="px-3 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-sm font-semibold transition"
                    >
                      {t('checkout.max')}
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    {t('checkout.maxRedeemable')}: {maxRedeemablePoints} {t('checkout.points')}
                  </p>
                </div>
              )}

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">{t('checkout.orderSummary')}</h2>
                <div className="space-y-3">
                  <div className="flex justify-between text-gray-600">
                    <span>{t('checkout.subtotal')}</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  {orderType === 'delivery' && (
                    <div className="flex justify-between text-gray-600">
                      <span>{t('checkout.deliveryFee')}</span>
                      <span>${calculateDeliveryFee().toFixed(2)}</span>
                    </div>
                  )}
                  {appliedCoupon && (
                    <div className="flex justify-between text-green-600">
                      <span>{t('checkout.discount')} ({appliedCoupon.code})</span>
                      <span>-${calculateDiscount().toFixed(2)}</span>
                    </div>
                  )}
                  {pointsToRedeem > 0 && (
                    <div className="flex justify-between text-amber-600">
                      <span>{t('checkout.pointsDiscount')} ({pointsToRedeem} pts)</span>
                      <span>-${calculatePointsDiscount().toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-600">
                    <span>{t('checkout.tax')}</span>
                    <span>${calculateTax().toFixed(2)}</span>
                  </div>
                  <div className="border-t pt-3">
                    <div className="flex justify-between text-xl font-bold text-gray-900">
                      <span>{t('checkout.total')}</span>
                      <span>${calculateTotal().toFixed(2)}</span>
                    </div>
                  </div>
                  {user && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <p className="text-sm text-green-800">
                        {t('checkout.earnPoints', { points: calculatePointsEarned() })}
                      </p>
                    </div>
                  )}
                </div>

                {hasAlcohol && (
                  <div className="bg-amber-50 border border-amber-300 rounded-lg p-4 mt-4">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={ageConfirmed}
                        onChange={(e) => setAgeConfirmed(e.target.checked)}
                        className="mt-1 h-5 w-5 rounded border-amber-400 text-red-600 focus:ring-red-500"
                      />
                      <span className="text-sm text-amber-800 font-medium">
                        {t('alcohol.ageConfirmation')}
                      </span>
                    </label>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading || (hasAlcohol && !ageConfirmed)}
                  className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-lg font-semibold transition mt-6 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <CreditCard className="h-5 w-5" />
                  {loading ? t('checkout.processing') : t('checkout.placeOrder')}
                </button>

                <p className="text-center text-xs text-gray-500 mt-4">
                  {t('checkout.termsAgreement')}
                </p>
              </div>
            </div>
          </div>
        </form>
      </main>

      <Footer />
    </div>
  );
}
