import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { ChevronRight, ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    category: 'Orders & Shipping',
    questions: [
      {
        q: 'How long does shipping take?',
        a: 'Standard shipping takes 3-5 business days. Express shipping (1-2 business days) is available at checkout for an additional fee.'
      },
      {
        q: 'Do you offer free shipping?',
        a: 'Yes! We offer free standard shipping on all orders over $50. Orders under $50 have a flat shipping rate of $5.99.'
      },
      {
        q: 'Do you ship internationally?',
        a: 'Currently, we only ship within the United States. We are working on expanding our shipping options to international destinations in the future.'
      },
      {
        q: 'How can I track my order?',
        a: 'Once your order ships, you will receive a tracking number via email. You can use this number to track your package on our website or the carrier\'s website.'
      }
    ]
  },
  {
    category: 'Returns & Exchanges',
    questions: [
      {
        q: 'What is your return policy?',
        a: 'We accept returns within 30 days of delivery for a full refund or exchange. Items must be unopened and in their original packaging.'
      },
      {
        q: 'How do I initiate a return?',
        a: 'Contact our customer service team via email or phone with your order number. We will provide you with a prepaid return shipping label.'
      },
      {
        q: 'Can I exchange a product?',
        a: 'Yes! If you\'d like to exchange an item for a different size, flavor, or product, please contact us and we\'ll help facilitate the exchange.'
      },
      {
        q: 'Are there any items that cannot be returned?',
        a: 'For health and safety reasons, we cannot accept returns on opened food items. However, if you received a damaged or incorrect item, please contact us immediately.'
      }
    ]
  },
  {
    category: 'Products',
    questions: [
      {
        q: 'Are your products authentic?',
        a: 'Absolutely! We work directly with suppliers and artisans in Mexico to ensure all our products are genuine and of the highest quality.'
      },
      {
        q: 'Do you have product expiration dates?',
        a: 'Yes, all our food products have clearly marked expiration dates. We ensure that all products have at least 3 months before expiration when shipped.'
      },
      {
        q: 'Can I request a product that\'s not in your store?',
        a: 'Yes! We love hearing from our customers. Send us your product suggestions through our contact form and we\'ll do our best to add it to our catalog.'
      },
      {
        q: 'Are your products certified organic or non-GMO?',
        a: 'Many of our products carry organic, non-GMO, or other certifications. Check individual product pages for specific certifications and ingredients.'
      }
    ]
  },
  {
    category: 'Account & Payment',
    questions: [
      {
        q: 'Do I need an account to place an order?',
        a: 'No, you can checkout as a guest. However, creating an account allows you to track orders, save addresses, and receive exclusive offers.'
      },
      {
        q: 'What payment methods do you accept?',
        a: 'We accept all major credit cards (Visa, Mastercard, American Express, Discover), PayPal, and Apple Pay.'
      },
      {
        q: 'Is my payment information secure?',
        a: 'Yes! We use industry-standard SSL encryption to protect your personal and payment information. We never store your credit card details.'
      },
      {
        q: 'Can I modify or cancel my order?',
        a: 'You can modify or cancel your order within 1 hour of placing it. After that, it enters our fulfillment process. Please contact us immediately if you need to make changes.'
      }
    ]
  }
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  const toggleQuestion = (index: string) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="bg-gradient-to-r from-red-600 to-amber-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-white/80 text-sm mb-4">
            <a href="/" className="hover:text-white">Home</a>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white">FAQ</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-white/90">
            Find answers to common questions about our products and services
          </p>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-8">
          {faqs.map((section, sectionIndex) => (
            <div key={sectionIndex}>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {section.category}
              </h2>
              <div className="space-y-3">
                {section.questions.map((faq, faqIndex) => {
                  const key = `${sectionIndex}-${faqIndex}`;
                  const isOpen = openIndex === key;

                  return (
                    <div
                      key={key}
                      className="border border-gray-200 rounded-lg overflow-hidden"
                    >
                      <button
                        onClick={() => toggleQuestion(key)}
                        className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition"
                      >
                        <span className="font-semibold text-gray-900 pr-4">
                          {faq.q}
                        </span>
                        {isOpen ? (
                          <ChevronUp className="h-5 w-5 text-red-600 flex-shrink-0" />
                        ) : (
                          <ChevronDown className="h-5 w-5 text-gray-400 flex-shrink-0" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 text-gray-600 leading-relaxed">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gray-50 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Still have questions?
          </h3>
          <p className="text-gray-600 mb-6">
            Our customer service team is here to help you with any questions or concerns.
          </p>
          <a
            href="/contact"
            className="inline-block bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition"
          >
            Contact Us
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
