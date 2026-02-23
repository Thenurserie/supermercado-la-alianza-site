import { Store, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <img src="/image.png" alt="El Mercado Latino Logo" className="h-10 w-10 object-contain" />
              <div>
                <h3 className="text-white font-bold text-lg">El Mercado Latino</h3>
                <p className="text-xs text-gray-400">Authentic Mexican Products</p>
              </div>
            </Link>
            <p className="text-sm mb-4">
              Your trusted source for authentic Mexican products since 2010. We bring the flavors of Mexico directly to your home.
            </p>
            <div className="flex gap-3">
              <a href="#" className="bg-gray-800 hover:bg-red-600 p-2 rounded-lg transition">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 hover:bg-red-600 p-2 rounded-lg transition">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 hover:bg-red-600 p-2 rounded-lg transition">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-red-500 transition">About Us</Link></li>
              <li><Link to="/shop" className="hover:text-red-500 transition">Shop All Products</Link></li>
              <li><Link to="/#best-sellers" className="hover:text-red-500 transition">Best Sellers</Link></li>
              <li><Link to="/#new-arrivals" className="hover:text-red-500 transition">New Arrivals</Link></li>
              <li><Link to="/contact" className="hover:text-red-500 transition">Contact Us</Link></li>
              <li><Link to="/admin/login" className="hover:text-red-500 transition">Admin Login</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/contact" className="hover:text-red-500 transition">Contact Us</Link></li>
              <li><Link to="/shipping" className="hover:text-red-500 transition">Shipping Information</Link></li>
              <li><Link to="/returns" className="hover:text-red-500 transition">Returns & Exchanges</Link></li>
              <li><Link to="/faq" className="hover:text-red-500 transition">FAQ</Link></li>
              <li><Link to="/contact" className="hover:text-red-500 transition">Track Order</Link></li>
              <li><Link to="/contact" className="hover:text-red-500 transition">Wholesale Inquiries</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                <span>12301 Stagecoach Rd<br />Little Rock, AR 72210</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-red-500 flex-shrink-0" />
                <a href="tel:+15016075065" className="hover:text-red-500 transition">
                  (501) 607-5065
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-red-500 flex-shrink-0" />
                <a href="mailto:info@elmercadolatino.com" className="hover:text-red-500 transition">
                  info@elmercadolatino.com
                </a>
              </li>
            </ul>
            <div className="mt-4 text-sm">
              <p className="font-semibold text-white mb-1">Store Hours</p>
              <p>Mon-Sat: 8:00 AM - 8:00 PM</p>
              <p>Sunday: 9:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p>&copy; 2024 El Mercado Latino. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-red-500 transition">Privacy Policy</a>
              <a href="#" className="hover:text-red-500 transition">Terms of Service</a>
              <a href="#" className="hover:text-red-500 transition">Accessibility</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
