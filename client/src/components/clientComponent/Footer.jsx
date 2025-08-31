import React from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Facebook, 
  Instagram, 
  Twitter, 
  Youtube,
  Heart,
  Star,
  Award
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-slate-800 via-gray-900 to-black text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 bg-cyan-400 rounded-full animate-pulse"></div>
        <div className="absolute top-32 right-20 w-16 h-16 bg-purple-400 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-pink-400 rounded-full animate-pulse delay-500"></div>
        <div className="absolute bottom-40 right-1/3 w-14 h-14 bg-blue-400 rounded-full animate-pulse delay-700"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-amber-500 to-orange-600 p-2 rounded-lg shadow-lg">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">
                Sweet Spice Co.
              </h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Premium quality chocolates and authentic pan masala blends. Crafted with love, served with tradition since 1985.
            </p>
            <div className="flex items-center space-x-2 text-amber-500">
              <Award className="w-5 h-5" />
              <span className="text-sm font-medium">ISO 22000 Certified</span>
            </div>
            <div className="flex space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
              ))}
              <span className="ml-2 text-sm text-gray-300">4.8/5 Customer Rating</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent border-b border-amber-500 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {['Premium Chocolates', 'Pan Masala Collection', 'Gift Hampers', 'Bulk Orders', 'Franchise Opportunities', 'Quality Assurance'].map((link) => (
                <li key={link}>
                  <a 
                    href="#" 
                    className="text-gray-300 hover:text-cyan-300 transition-colors duration-300 hover:translate-x-1 transform inline-block"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent border-b border-amber-500 pb-2">
              Contact Us
            </h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3 group">
                <MapPin className="w-5 h-5 text-purple-400 mt-1 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    123 Spice Street, Sweet Market<br />
                    Palanpur, Gujarat - 385001
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3 group">
                <Phone className="w-5 h-5 text-green-400 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="text-gray-300">+91 98765 43210</p>
                  <p className="text-gray-300">+91 87654 32109</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 group">
                <Mail className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" />
                <p className="text-gray-300">info@sweetspiceco.com</p>
              </div>
              <div className="flex items-center space-x-3 group">
                <Clock className="w-5 h-5 text-pink-400 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="text-gray-300 text-sm">Mon-Sat: 7:00 AM - 8:00 PM</p>
                  <p className="text-gray-300 text-sm">Sunday: 7:00 AM - 1:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Newsletter & Social */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent border-b border-amber-500 pb-2">
              Stay Connected
            </h4>
            <p className="text-gray-300 text-sm">
              Subscribe for exclusive offers and new product updates!
            </p>
            
            
            {/* Social Media */}
            <div className="pt-4">
              <p className="text-sm text-gray-300 mb-3">Follow us on:</p>
              <div className="flex space-x-3">
                {[
                  { Icon: Facebook, color: 'hover:text-blue-400', bg: 'hover:bg-blue-400/20' },
                  { Icon: Instagram, color: 'hover:text-pink-400', bg: 'hover:bg-pink-400/20' },
                  { Icon: Twitter, color: 'hover:text-sky-400', bg: 'hover:bg-sky-400/20' },
                  { Icon: Youtube, color: 'hover:text-red-400', bg: 'hover:bg-red-400/20' }
                ].map(({ Icon, color, bg }, index) => (
                  <a 
                    key={index}
                    href="#" 
                    className={`p-2 rounded-full bg-white/10 text-gray-300 ${color} ${bg} transition-all duration-300 transform hover:scale-110 hover:shadow-lg backdrop-blur-sm`}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-gray-300 text-sm">
                © {currentYear} Sweet Spice Co. All rights reserved. | Made with ❤️ in Gujarat
              </p>
            </div>
            <div className="flex flex-wrap justify-center md:justify-end space-x-6 text-sm">
              <a href="#" className="text-gray-300 hover:text-cyan-300 transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-300 hover:text-cyan-300 transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-300 hover:text-cyan-300 transition-colors">Shipping Policy</a>
              <a href="#" className="text-gray-300 hover:text-cyan-300 transition-colors">Return Policy</a>
            </div>
          </div>
          
          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center items-center space-x-6 mt-6 pt-4 border-t border-white/10">
            <div className="flex items-center space-x-2 text-xs text-gray-400">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span>100% Authentic Products</span>
            </div>
            <div className="flex items-center space-x-2 text-xs text-gray-400">
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse delay-300"></div>
              <span>Secure Payment</span>
            </div>
            <div className="flex items-center space-x-2 text-xs text-gray-400">
              <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse delay-600"></div>
              <span>Fast Delivery</span>
            </div>
            <div className="flex items-center space-x-2 text-xs text-gray-400">
              <div className="w-3 h-3 bg-pink-500 rounded-full animate-pulse delay-900"></div>
              <span>24/7 Support</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;