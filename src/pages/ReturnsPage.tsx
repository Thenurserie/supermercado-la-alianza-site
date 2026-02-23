import Header from '../components/Header';
import Footer from '../components/Footer';
import { ChevronRight, RotateCcw, Package, CheckCircle, XCircle } from 'lucide-react';

export default function ReturnsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="bg-gradient-to-r from-red-600 to-amber-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-white/80 text-sm mb-4">
            <a href="/" className="hover:text-white">Home</a>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white">Returns & Exchanges</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Returns & Exchanges
          </h1>
          <p className="text-xl text-white/90">
            Easy returns within 30 days of delivery
          </p>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-green-50 border border-green-200 rounded-lg p-8 mb-12 text-center">
          <RotateCcw className="h-16 w-16 text-green-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-3">30-Day Return Policy</h2>
          <p className="text-gray-600 text-lg">
            Not satisfied with your purchase? Return it within 30 days of delivery for a full refund or exchange.
          </p>
        </div>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Return Eligibility</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="border border-green-200 rounded-lg p-6 bg-green-50">
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle className="h-8 w-8 text-green-600 flex-shrink-0" />
                <h3 className="text-xl font-semibold text-gray-900">Eligible for Return</h3>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Unopened products in original packaging</li>
                <li>✓ Undamaged items with all tags attached</li>
                <li>✓ Products within 30 days of delivery</li>
                <li>✓ Items with original receipt or order number</li>
                <li>✓ Defective or damaged items (any condition)</li>
              </ul>
            </div>

            <div className="border border-red-200 rounded-lg p-6 bg-red-50">
              <div className="flex items-center gap-3 mb-4">
                <XCircle className="h-8 w-8 text-red-600 flex-shrink-0" />
                <h3 className="text-xl font-semibold text-gray-900">Not Eligible</h3>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li>✗ Opened food items (health & safety)</li>
                <li>✗ Products past 30-day return window</li>
                <li>✗ Items without proof of purchase</li>
                <li>✗ Products damaged by customer misuse</li>
                <li>✗ Clearance or final sale items</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">How to Return an Item</h2>

          <div className="space-y-6">
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-bold text-xl">
                1
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Contact Customer Service</h3>
                <p className="text-gray-600">
                  Email us at <a href="mailto:returns@elmercadolatino.com" className="text-red-600 hover:text-red-700">returns@elmercadolatino.com</a> or call (123) 456-7890 with your order number and reason for return.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-bold text-xl">
                2
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Receive Return Authorization</h3>
                <p className="text-gray-600">
                  We'll send you a Return Merchandise Authorization (RMA) number and a prepaid return shipping label via email within 24 hours.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-bold text-xl">
                3
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Pack Your Items</h3>
                <p className="text-gray-600">
                  Securely pack the items in their original packaging if possible. Include your RMA number and order receipt inside the package.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-bold text-xl">
                4
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Ship Your Return</h3>
                <p className="text-gray-600">
                  Attach the prepaid label to your package and drop it off at any USPS location. Keep your tracking number for reference.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-bold text-xl">
                5
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Receive Your Refund</h3>
                <p className="text-gray-600">
                  Once we receive and inspect your return (typically 3-5 business days), we'll process your refund. It will appear on your original payment method within 5-10 business days.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Exchanges</h2>

          <div className="border border-gray-200 rounded-lg p-6">
            <div className="flex items-start gap-4">
              <Package className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">How Exchanges Work</h3>
                <p className="text-gray-600 mb-4">
                  If you'd like to exchange an item for a different size, flavor, or product, follow these steps:
                </p>
                <ol className="space-y-2 text-gray-600 list-decimal list-inside">
                  <li>Contact our customer service team with your order number</li>
                  <li>Specify which item you want to exchange and what you'd like instead</li>
                  <li>We'll send you return instructions and create a new order</li>
                  <li>Ship back the original item using our prepaid label</li>
                  <li>Your exchange item will ship once we receive your return</li>
                </ol>
                <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-900">
                    <strong>Note:</strong> If there's a price difference, we'll either refund the difference or send you a payment link for the additional amount.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Damaged or Defective Items</h2>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
            <h3 className="font-semibold text-gray-900 mb-3">Received a damaged or incorrect item?</h3>
            <p className="text-gray-600 mb-4">
              We're sorry! We take great care in packaging our products, but sometimes accidents happen during shipping.
            </p>
            <div className="space-y-2 text-gray-600">
              <p><strong>Please contact us immediately:</strong></p>
              <ul className="space-y-1 ml-4">
                <li>• Include photos of the damaged item and packaging</li>
                <li>• Provide your order number</li>
                <li>• Describe the issue</li>
              </ul>
              <p className="mt-4">
                We'll send a replacement right away at no additional cost, or provide a full refund if you prefer. You won't need to return damaged items.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Return FAQs</h2>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">How long does it take to process a return?</h3>
              <p className="text-gray-600">
                Once we receive your return, we'll inspect it within 3-5 business days and process your refund. The refund will appear on your original payment method within 5-10 business days.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Who pays for return shipping?</h3>
              <p className="text-gray-600">
                We provide a prepaid return shipping label for all returns, so you won't pay anything to ship items back to us.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Can I return items I purchased in-store?</h3>
              <p className="text-gray-600">
                Yes! In-store purchases can be returned by mail or at our retail location with your receipt within 30 days.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">What if I lost my receipt?</h3>
              <p className="text-gray-600">
                If you created an account or have your order confirmation email, we can look up your order. Without proof of purchase, we may offer store credit for returns.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Can I return opened food items?</h3>
              <p className="text-gray-600">
                For health and safety reasons, we cannot accept returns on opened food items unless they are defective or damaged. Unopened items in original packaging can be returned within 30 days.
              </p>
            </div>
          </div>
        </section>

        <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Need Help with a Return?
          </h3>
          <p className="text-gray-600 mb-6">
            Our customer service team is here to make your return as easy as possible.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-block bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              Contact Us
            </a>
            <a
              href="mailto:returns@elmercadolatino.com"
              className="inline-block border-2 border-red-600 hover:bg-red-50 text-red-600 px-8 py-3 rounded-lg font-semibold transition"
            >
              Email Returns Team
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
