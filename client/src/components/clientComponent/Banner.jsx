import { Star } from 'lucide-react'
import React from 'react'

const Banner = () => {
  return (
    <div>
       <section className="relative bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-32 h-32 bg-orange-200 rounded-full opacity-20 animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-48 h-48 bg-amber-200 rounded-full opacity-20 animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-red-200 rounded-full opacity-20 animate-pulse delay-500"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center space-x-2 bg-orange-100 text-orange-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Star className="w-4 h-4 fill-current" />
                <span>Premium Quality Since 1995</span>
              </div>
              
              <h2 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Sweetest
                <span className="block bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                  Delights
                </span>
                <span className="text-2xl lg:text-3xl text-gray-600 font-normal">
                  Await You
                </span>
              </h2>
              
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Discover our premium collection of handcrafted chocolates and authentic pan masala. 
                From traditional flavors to modern innovations, we bring you the finest taste experiences.
              </p>
              
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <button className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-amber-600 hover:to-orange-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                  All Products
                </button>
                <button className="border-2 border-orange-600 text-orange-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-orange-600 hover:text-white transition-all duration-200">
                  Contact Us
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="bg-white p-6 rounded-2xl shadow-xl transform hover:scale-105 transition-transform duration-300">
                    <div className="text-4xl mb-3">🍫</div>
                    <h3 className="font-bold text-gray-900 mb-2">Premium Chocolates</h3>
                    <p className="text-gray-600 text-sm">Rich, creamy, and irresistible</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-xl transform hover:scale-105 transition-transform duration-300 mt-8">
                    <div className="text-4xl mb-3">🎁</div>
                    <h3 className="font-bold text-gray-900 mb-2">Gift Boxes</h3>
                    <p className="text-gray-600 text-sm">Perfect for every occasion</p>
                  </div>
                </div>
                <div className="space-y-4 mt-8">
                  <div className="bg-white p-6 rounded-2xl shadow-xl transform hover:scale-105 transition-transform duration-300">
                    <div className="text-4xl mb-3">🌿</div>
                    <h3 className="font-bold text-gray-900 mb-2">Pan Masala</h3>
                    <p className="text-gray-600 text-sm">Authentic traditional blends</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-xl transform hover:scale-105 transition-transform duration-300">
                    <div className="text-4xl mb-3">⭐</div>
                    <h3 className="font-bold text-gray-900 mb-2">Special Editions</h3>
                    <p className="text-gray-600 text-sm">Limited time offerings</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Banner
