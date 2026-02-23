import Header from '../components/Header';
import Footer from '../components/Footer';
import { ChevronRight, Truck, Package, MapPin, Clock } from 'lucide-react';

export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="bg-gradient-to-r from-red-600 to-amber-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-white/80 text-sm mb-4">
            <a href="/" className="hover:text-white">Home</a>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white">Shipping Information</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Shipping Information
          </h1>
          <p className="text-xl text-white/90">
            Fast, reliable delivery to your doorstep
          </p>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Truck className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Free Shipping</h3>
            </div>
            <p className="text-gray-600 mb-2">
              <span className="font-semibold">On orders over $50</span>
            </p>
            <p className="text-gray-600">
              Enjoy free standard shipping on all orders of $50 or more. It's our way of saying thank you for shopping with us!
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Clock className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Fast Processing</h3>
            </div>
            <p className="text-gray-600 mb-2">
              <span className="font-semibold">Same-day processing</span>
            </p>
            <p className="text-gray-600">
              Orders placed before 2 PM EST Monday-Friday are processed and shipped the same day.
            </p>
          </div>
        </div>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Shipping Options</h2>

          <div className="space-y-4">
            <div className="border border-gray-200 rounded-lg p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Standard Shipping</h3>
                  <p className="text-gray-600">Delivery in 3-5 business days</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-gray-900">$5.99</p>
                  <p className="text-sm text-green-600 font-semibold">FREE over $50</p>
                </div>
              </div>
              <ul className="text-gray-600 space-y-1 text-sm">
                <li>• Available to all 50 states</li>
                <li>• Tracking number provided</li>
                <li>• Signature not required</li>
              </ul>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Express Shipping</h3>
                  <p className="text-gray-600">Delivery in 1-2 business days</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-gray-900">$14.99</p>
                </div>
              </div>
              <ul className="text-gray-600 space-y-1 text-sm">
                <li>• Available to most addresses</li>
                <li>• Priority handling</li>
                <li>• Real-time tracking</li>
              </ul>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Local Pickup</h3>
                  <p className="text-gray-600">Ready within 2 hours</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-600">FREE</p>
                </div>
              </div>
              <ul className="text-gray-600 space-y-1 text-sm">
                <li>• Select at checkout</li>
                <li>• Pickup at our Little Rock, AR location</li>
                <li>• Receive email when ready</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Shipping Zones</h2>

          <div className="bg-gray-50 rounded-lg p-6">
            <div className="flex items-start gap-4 mb-4">
              <MapPin className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Domestic Shipping (United States)</h3>
                <p className="text-gray-600 mb-4">
                  We ship to all 50 states including Alaska and Hawaii. Some remote areas may require additional delivery time.
                </p>

                <div className="bg-white rounded border border-gray-200 p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Delivery Estimates by Region:</h4>
                  <div className="grid md:grid-cols-2 gap-2 text-sm text-gray-600">
                    <div>• West Coast: 2-3 business days</div>
                    <div>• Midwest: 3-4 business days</div>
                    <div>• East Coast: 3-5 business days</div>
                    <div>• Alaska & Hawaii: 5-7 business days</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Order Tracking</h2>

          <div className="border border-gray-200 rounded-lg p-6">
            <div className="flex items-start gap-4">
              <Package className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Track Your Package</h3>
                <p className="text-gray-600 mb-4">
                  Once your order ships, you'll receive:
                </p>
                <ul className="text-gray-600 space-y-2 mb-4">
                  <li>✓ Email confirmation with tracking number</li>
                  <li>✓ Link to track your package in real-time</li>
                  <li>✓ Estimated delivery date</li>
                  <li>✓ Delivery status updates</li>
                </ul>
                <p className="text-gray-600">
                  You can also track your order by logging into your account and viewing your order history.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Shipping FAQs</h2>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">When will my order ship?</h3>
              <p className="text-gray-600">
                Orders placed before 2 PM EST Monday-Friday ship the same day. Weekend orders ship the following Monday.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Do you ship to PO Boxes?</h3>
              <p className="text-gray-600">
                Yes, we ship to PO Boxes using USPS. However, express shipping options may not be available for PO Box addresses.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">What if I'm not home for delivery?</h3>
              <p className="text-gray-600">
                Most orders don't require a signature. The carrier will leave your package in a safe location. If a signature is required, you'll receive a delivery notice to schedule redelivery or pickup.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Can I change my shipping address after ordering?</h3>
              <p className="text-gray-600">
                Contact us within 1 hour of placing your order and we'll do our best to update your shipping address before it ships.
              </p>
            </div>
          </div>
        </section>

        <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Questions About Shipping?
          </h3>
          <p className="text-gray-600 mb-6">
            Our customer service team is ready to help with any shipping questions or concerns.
          </p>
          <a
            href="/contact"
            className="inline-block bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition"
          >
            Contact Support
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
