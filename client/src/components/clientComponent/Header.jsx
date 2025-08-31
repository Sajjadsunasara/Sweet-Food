import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingCart, Phone, Mail, MapPin, Star, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCategories } from "../../context/CategoriesContext";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
   const { categories } = useCategories();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const products = [
    { name: 'Premium Chocolates', icon: '🍫' },
    { name: 'Pan Masala', icon: '🌿' },
    { name: 'Gift Boxes', icon: '🎁' },
    { name: 'Seasonal Specials', icon: '⭐' }
  ];

  return (
    <>
      {/* Top Info Bar */}
      <div className="bg-gradient-to-r from-amber-600 to-orange-600 text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center text-sm">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span>+91 9875101057</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4" />
              <span>sunasarasajjad2004@gamil.com</span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4" />
            <span>Chhapi , Gujarat</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-gradient-to-r from-slate-900/95 to-gray-800/95 backdrop-blur-md shadow-xl' : 'bg-gradient-to-r from-slate-900 to-gray-800'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-xl">SD</span>
                </div>
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                  <Star className="w-3 h-3 text-white fill-current" />
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                  Sweet Delights
                </h1>
                <p className="text-sm text-gray-300">Premium Chocolates & Pan Masala</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8 ">
              <Link to="/" className="text-gray-300 hover:text-orange-400 font-medium transition-colors duration-200">Home</Link>
              
              {/* Products Dropdown */}
              <div className="relative group">
                <button className="flex items-center text-gray-300 hover:text-orange-400 font-medium transition-colors duration-200">
                  Products
                  <ChevronDown className="w-4 h-4 ml-1 group-hover:rotate-180 transition-transform duration-200" />
                </button>
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded shadow-2xl border border-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <div className="p-4">
                   {categories.map((category, index) => (
  <a
    key={index}
    href="#"
    className="flex items-center space-x-3 p-3 rounded hover:bg-gray-300 transition-colors duration-200"
  >
    <span className="w-10 h-10">
      <img
        src={category.image ? `/uploads/categoriesImage/${category.image}` : '/default-category.png'}
        alt={category.name}
        className="w-full h-full object-cover rounded"
      />
    </span>
    <span className="text-gray-600 font-semibold">
      {category.name}
    </span>
  </a>
))}

                  </div>
                </div>
              </div>

              <Link to="/about" className="text-gray-300 hover:text-orange-400 font-medium transition-colors duration-200">About</Link>
              <Link to="/contact" className="text-gray-300 hover:text-orange-400 font-medium transition-colors duration-200">Contact</Link>
            </nav>

          

            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden p-2 text-gray-300 hover:text-orange-400"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="px-4 py-4 bg-gray-800 border-t border-gray-700">
            <nav className="space-y-4">
              <a href="#home" className="block text-gray-300 hover:text-orange-400 font-medium">
                Home
              </a>
              <div className="space-y-2">
                <p className="text-white font-medium">Products</p>
                {products.map((product, index) => (
                  <a key={index} href="#" className="flex items-center space-x-2 pl-4 text-gray-400 hover:text-orange-400">
                    <span>{product.icon}</span>
                    <span>{product.name}</span>
                  </a>
                ))}
              </div>
              <a href="#about" className="block text-gray-300 hover:text-orange-400 font-medium">
                About
              </a>
              <a href="#contact" className="block text-gray-300 hover:text-orange-400 font-medium">
                Contact
              </a>
              <div className="flex space-x-4 pt-4">
                <button className="flex-1 bg-gradient-to-r from-amber-500 to-orange-600 text-white py-2 rounded-full font-medium">
                  Order Now
                </button>
                <button className="p-2 border border-gray-600 rounded-full text-gray-300">
                  <ShoppingCart className="w-5 h-5" />
                </button>
              </div>
            </nav>
          </div>
        </div>
      </header>  
    </>
  );
}