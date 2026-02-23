import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Mail, CheckCircle } from 'lucide-react';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const { error: submitError } = await supabase
      .from('newsletter_subscribers')
      .insert([{ email }]);

    setLoading(false);

    if (submitError) {
      if (submitError.code === '23505') {
        setError('This email is already subscribed!');
      } else {
        setError('Failed to subscribe. Please try again.');
      }
    } else {
      setSuccess(true);
      setEmail('');
      setTimeout(() => setSuccess(false), 5000);
    }
  };

  return (
    <section className="py-16 bg-gradient-to-r from-red-600 to-amber-600">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Mail className="h-16 w-16 text-white mx-auto mb-6" />
        <h2 className="text-4xl font-bold text-white mb-4">
          Get Exclusive Deals & Updates
        </h2>
        <p className="text-xl text-white/90 mb-8">
          Subscribe to our newsletter and be the first to know about new products, special offers, and authentic recipes!
        </p>

        {success ? (
          <div className="bg-white rounded-lg p-6 inline-flex items-center gap-3 shadow-lg">
            <CheckCircle className="h-6 w-6 text-green-600" />
            <span className="text-gray-900 font-semibold">
              Thank you for subscribing!
            </span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 px-6 py-4 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button
                type="submit"
                disabled={loading}
                className="bg-gray-900 hover:bg-gray-800 disabled:bg-gray-600 text-white px-8 py-4 rounded-lg font-semibold transition whitespace-nowrap"
              >
                {loading ? 'Subscribing...' : 'Subscribe'}
              </button>
            </div>
            {error && (
              <p className="mt-3 text-white bg-red-700/50 px-4 py-2 rounded-lg">
                {error}
              </p>
            )}
          </form>
        )}

        <p className="mt-6 text-white/80 text-sm">
          We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </section>
  );
}
