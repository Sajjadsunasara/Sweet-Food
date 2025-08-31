import React from 'react';
import { Star, Award, Users, Leaf, Shield, Heart } from 'lucide-react';

export default function AboutPage() {
  const features = [
    {
      icon: <Leaf className="w-8 h-8 text-green-600" />,
      title: "Natural Ingredients",
      description: "Premium quality natural herbs and spices sourced from the finest farms across India"
    },
    {
      icon: <Shield className="w-8 h-8 text-blue-600" />,
      title: "Quality Assured",
      description: "Strict quality control measures ensuring the highest standards in every packet"
    },
    {
      icon: <Award className="w-8 h-8 text-yellow-600" />,
      title: "Award Winning",
      description: "Recognized for excellence in taste and quality by industry associations"
    },
    {
      icon: <Heart className="w-8 h-8 text-red-600" />,
      title: "Trusted by Millions",
      description: "Serving customers across India with authentic flavors for over 3 decades"
    }
  ];

  const stats = [
    { number: "30+", label: "Years of Excellence" },
    { number: "50M+", label: "Happy Customers" },
    { number: "500+", label: "Retail Partners" },
    { number: "25+", label: "States Served" }
  ];

  const team = [
    {
      name: "Rajesh Kumar",
      position: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face"
    },
    {
      name: "Priya Sharma",
      position: "Quality Head",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face"
    },
    {
      name: "Amit Patel",
      position: "Production Manager",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* Header Section */}
      <div className="relative bg-gradient-to-r from-orange-600 to-red-600 text-white py-20">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-6">About Swad Pan Masala</h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto leading-relaxed">
            Crafting authentic flavors since 1990, we bring you the finest pan masala 
            made with traditional recipes and premium ingredients.
          </p>
          <div className="flex justify-center items-center space-x-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-current text-yellow-400" />
            ))}
            <span className="ml-3 text-lg">Trusted by millions</span>
          </div>
        </div>
      </div>

      {/* Our Story Section */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Heritage Story</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Founded in 1990 by Mr. Rajesh Kumar in the heart of Gujarat, Swad Pan Masala 
              began as a small family business with a vision to preserve the authentic taste 
              of traditional Indian pan masala.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              What started in a small shop has now grown into one of India's most trusted 
              pan masala brands, serving millions of customers across the country while 
              maintaining our commitment to quality and authenticity.
            </p>
            <div className="bg-orange-100 p-6 rounded-lg">
              <h3 className="font-semibold text-orange-800 mb-2">Our Mission</h3>
              <p className="text-orange-700">
                To deliver the authentic taste of traditional pan masala while maintaining 
                the highest quality standards and customer satisfaction.
              </p>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&h=400&fit=crop" 
              alt="Traditional spices" 
              className="rounded-lg shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-lg shadow-xl">
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">30+</div>
                <div className="text-gray-600">Years Legacy</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Why Choose Swad?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our commitment to excellence and authentic taste makes us the preferred 
              choice for pan masala lovers across India.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group hover:transform hover:scale-105 transition-all duration-300">
                <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-50">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 text-center text-white">
            {stats.map((stat, index) => (
              <div key={index} className="transform hover:scale-110 transition-transform duration-300">
                <div className="text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-xl opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Meet Our Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The passionate individuals behind Swad Pan Masala, dedicated to bringing 
              you the finest quality products.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{member.name}</h3>
                  <p className="text-orange-600 font-medium">{member.position}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quality Promise Section */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-12">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Quality Promise</h2>
            <p className="text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Every packet of Swad Pan Masala undergoes rigorous quality checks. We source 
              our ingredients from certified suppliers and follow strict manufacturing 
              processes to ensure consistent taste and quality.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-semibold text-gray-800 mb-2">ISO Certified</h3>
                <p className="text-gray-600 text-sm">Manufacturing facility certified to international standards</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-semibold text-gray-800 mb-2">Lab Tested</h3>
                <p className="text-gray-600 text-sm">Every batch tested for purity and quality</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-semibold text-gray-800 mb-2">FSSAI Approved</h3>
                <p className="text-gray-600 text-sm">Compliant with all food safety regulations</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 py-16">
        <div className="max-w-4xl mx-auto px-6 text-center text-white">
          <h2 className="text-4xl font-bold mb-6">Experience the Authentic Taste</h2>
          <p className="text-xl mb-8 opacity-90">
            Join millions of satisfied customers who trust Swad Pan Masala for 
            authentic flavors and premium quality.
          </p>
          <button className="bg-white text-orange-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg">
            Find Our Products
          </button>
        </div>
      </div>
    </div>
  );
}