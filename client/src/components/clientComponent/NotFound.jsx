import React from "react";
import { Home, Search, ArrowLeft, Mail, Phone } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center relative">
      <div className="w-full">
        {/* Main Content Container */}
        <div className="bg-white overflow-hidden">
          <div className="py-16 px-8 text-center">
            {/* Error Code */}
            <div className="mb-8">
              <h1 className="text-8xl lg:text-9xl font-black text-transparent bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text mb-4">
                404
              </h1>
              <div className="w-24 h-1 bg-gradient-to-r from-amber-600 to-orange-600 mx-auto mb-6"></div>
            </div>

            {/* Error Message */}
            <div className="mb-8">
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
                Oops! Page Not Found
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed max-w-2xl mx-auto">
                We're sorry, but the page you're looking for seems to have
                wandered off. Don't worry though - our team is here to help
                you find what you need.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <button className="flex items-center justify-center px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg hover:from-amber-700 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer">
                <Home className="w-5 h-5 mr-2" />
                Back to Home
              </button>
              <button className="flex items-center justify-center px-6 py-3 border-2 border-slate-300 text-slate-700 rounded-lg hover:border-slate-400 hover:bg-slate-50 transition-all duration-300 cursor-pointer">
                <Search className="w-5 h-5 mr-2" />
                Search Site
              </button>
            </div>

            {/* Contact Info */}
            <div className="text-slate-600">
              Need immediate assistance?
              <a
                href="#"
                className="text-blue-600 hover:text-blue-700 font-medium ml-1 hover:underline"
              >
                Contact our support team
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}