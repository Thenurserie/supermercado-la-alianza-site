import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { supabase } from '../lib/supabase';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { CheckCircle, Package, Clock, MapPin, Calendar, Phone, Mail } from 'lucide-react';

interface Order {
  id: string;
  order_number: string;
  order_type: 'delivery' | 'pickup';
  status: string;
  total_amount: number;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  delivery_address: any;
  pickup_date: string;
  special_instructions: string;
  points_earned: number;
  created_at: string;
}

interface OrderItem {
  product_name: string;
  product_price: number;
  quantity: number;
  subtotal: number;
}

export default function OrderConfirmationPage() {
  const { t } = useTranslation();
  const { orderId } = useParams<{ orderId: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (orderId) {
      fetchOrder();
    }
  }, [orderId]);

  async function fetchOrder() {
    const { data: orderData } = await supabase
      .from('orders')
      .select('*')
      .eq('id', orderId)
      .single();

    if (orderData) {
      setOrder(orderData);

      const { data: itemsData } = await supabase
        .from('order_items')
        .select('*')
        .eq('order_id', orderId);

      if (itemsData) {
        setOrderItems(itemsData);
      }
    }
    setLoading(false);
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="max-w-3xl mx-auto px-4 py-16 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">{t('orderConfirmation.loading')}</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="max-w-3xl mx-auto px-4 py-16 text-center">
          <Package className="h-24 w-24 text-gray-400 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{t('orderConfirmation.notFound')}</h2>
          <p className="text-gray-600 mb-8">
            {t('orderConfirmation.notFoundMessage')}
          </p>
          <Link
            to="/"
            className="inline-block bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold transition"
          >
            {t('orderConfirmation.backToHome')}
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="bg-gradient-to-r from-green-600 to-emerald-600 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <CheckCircle className="h-20 w-20 text-white mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t('orderConfirmation.confirmed')}
          </h1>
          <p className="text-xl text-white/90">
            {t('orderConfirmation.thankYou')}
          </p>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gray-50 border-2 border-green-200 rounded-lg p-8 mb-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {t('orderConfirmation.orderNumber')} #{order.order_number}
            </h2>
            <p className="text-gray-600">
              {t('orderConfirmation.placedOn')} {new Date(order.created_at).toLocaleDateString()} {t('orderConfirmation.at')}{' '}
              {new Date(order.created_at).toLocaleTimeString()}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Package className="h-5 w-5 text-red-600" />
                {t('orderConfirmation.orderType')}
              </h3>
              <p className="text-gray-700 capitalize flex items-center gap-2">
                {order.order_type === 'delivery' ? (
                  <>
                    <MapPin className="h-4 w-4" />
                    {t('orderConfirmation.delivery')}
                  </>
                ) : (
                  <>
                    <Clock className="h-4 w-4" />
                    {t('orderConfirmation.pickup')}
                  </>
                )}
              </p>
            </div>

            <div className="bg-white rounded-lg p-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                {t('orderConfirmation.status')}
              </h3>
              <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-semibold capitalize">
                {order.status}
              </span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">{t('orderConfirmation.contactInfo')}</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-700">
                <Mail className="h-5 w-5 text-gray-400" />
                <span>{order.customer_email}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <Phone className="h-5 w-5 text-gray-400" />
                <span>{order.customer_phone}</span>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              {order.order_type === 'delivery' ? t('orderConfirmation.deliveryDetails') : t('orderConfirmation.pickupDetails')}
            </h3>
            {order.order_type === 'delivery' && order.delivery_address ? (
              <div className="flex items-start gap-3 text-gray-700">
                <MapPin className="h-5 w-5 text-gray-400 mt-1" />
                <div>
                  <p>{order.delivery_address.address}</p>
                  <p>
                    {order.delivery_address.city}, {order.delivery_address.state}{' '}
                    {order.delivery_address.zipCode}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-3 text-gray-700">
                <Calendar className="h-5 w-5 text-gray-400 mt-1" />
                <div>
                  <p className="font-semibold">{t('orderConfirmation.pickupDate')}:</p>
                  <p>{order.pickup_date ? new Date(order.pickup_date).toLocaleDateString() : t('orderConfirmation.tbd')}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {order.special_instructions && (
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 mb-8">
            <h3 className="font-bold text-gray-900 mb-2">{t('orderConfirmation.specialInstructions')}</h3>
            <p className="text-gray-700">{order.special_instructions}</p>
          </div>
        )}

        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">{t('orderConfirmation.orderItems')}</h3>
          <div className="divide-y divide-gray-200">
            {orderItems.map((item, index) => (
              <div key={index} className="py-4 flex justify-between items-center">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{item.product_name}</h4>
                  <p className="text-sm text-gray-600">
                    ${item.product_price.toFixed(2)} x {item.quantity}
                  </p>
                </div>
                <span className="font-bold text-gray-900">
                  ${item.subtotal.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-200 pt-4 mt-4">
            <div className="flex justify-between text-2xl font-bold text-gray-900">
              <span>{t('orderConfirmation.total')}</span>
              <span>${order.total_amount.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {order.points_earned > 0 && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-6 w-6 text-green-600" />
              <div>
                <h3 className="font-bold text-green-900">
                  {t('orderConfirmation.earnedPoints', { points: order.points_earned })}
                </h3>
                <p className="text-sm text-green-700">
                  {t('orderConfirmation.pointsWorth', { value: (order.points_earned * 0.01).toFixed(2) })}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="text-center space-x-4">
          <Link
            to="/"
            className="inline-block bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold transition"
          >
            {t('orderConfirmation.continueShopping')}
          </Link>
          <Link
            to="/orders"
            className="inline-block border-2 border-gray-300 hover:border-gray-400 text-gray-700 px-8 py-4 rounded-lg font-semibold transition"
          >
            {t('orderConfirmation.viewOrders')}
          </Link>
        </div>

        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="font-bold text-blue-900 mb-2">{t('orderConfirmation.whatsNext')}</h3>
          <ul className="space-y-2 text-blue-800">
            <li className="flex items-start gap-2">
              <CheckCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
              <span>{t('orderConfirmation.nextStep1')}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
              <span>{t('orderConfirmation.nextStep2')}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
              <span>
                {order.order_type === 'delivery'
                  ? t('orderConfirmation.nextStepDelivery')
                  : t('orderConfirmation.nextStepPickup')}
              </span>
            </li>
          </ul>
        </div>
      </main>

      <Footer />
    </div>
  );
}
