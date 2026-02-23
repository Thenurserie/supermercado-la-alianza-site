import Header from '../components/Header';
import Footer from '../components/Footer';
import { Store, Heart, Users, Award, ChevronRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="bg-gradient-to-r from-red-600 to-amber-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-white/80 text-sm mb-4">
            <a href="/" className="hover:text-white">Home</a>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white">About Us</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About El Mercado Latino
          </h1>
          <p className="text-xl text-white/90">
            Bringing authentic Mexican flavors to your table since 2010
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <div className="space-y-4 text-gray-600 text-lg">
              <p>
                El Mercado Latino was founded in 2010 with a simple mission: to bring the authentic
                tastes and traditions of Mexico to communities across America. What started as a
                small family-owned store has grown into a trusted source for genuine Mexican
                products.
              </p>
              <p>
                We work directly with suppliers and artisans in Mexico to ensure that every product
                we offer meets our high standards for quality and authenticity. From traditional
                spices and salsas to handmade tortillas and specialty ingredients, we're committed
                to helping you create authentic Mexican meals at home.
              </p>
              <p>
                Our passion is preserving culinary traditions while making them accessible to
                everyone. Whether you're a seasoned chef or just discovering Mexican cuisine, we're
                here to help you find exactly what you need.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/2673353/pexels-photo-2673353.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Mexican market"
              className="rounded-lg shadow-xl w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="bg-gray-50 rounded-2xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Why Choose Us
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
                <Store className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Authentic Products</h3>
              <p className="text-gray-600">
                Direct imports from Mexico ensuring genuine flavors and quality
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
                <Heart className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Family Owned</h3>
              <p className="text-gray-600">
                A family business that treats every customer like family
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Community Focus</h3>
              <p className="text-gray-600">
                Supporting local communities and Mexican artisans
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Award className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Quality Guarantee</h3>
              <p className="text-gray-600">
                100% satisfaction guaranteed on every purchase
              </p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Commitment</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            We're dedicated to providing you with the freshest, most authentic Mexican products
            available. Every item in our store is carefully selected to ensure it meets our
            standards for quality and authenticity.
          </p>
          <a
            href="/contact"
            className="inline-block bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition"
          >
            Get in Touch
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
