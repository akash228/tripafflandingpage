
import React from 'react';
import { motion } from 'framer-motion';
import { Hotel, MapPin, Star, Users, Calendar, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HotelBooking = () => {
  const affiliateUrl = 'https://www.trip.com/?Allianceid=5001928&SID=90844069&trip_sub1=&trip_sub3=D9095319';

  const handleSearchHotels = () => {
    window.open(affiliateUrl, '_blank');
  };

  return (
    <section className="py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-600 px-4 py-2 rounded-full mb-4">
            <Hotel className="w-4 h-4" />
            <span className="text-sm font-semibold">Hotel Deals</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Book Your Dream Stay
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose from 1.2M+ hotels worldwide. Exclusive discounts up to 60% off.
          </p>
        </motion.div>

        {/* Search Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-3xl p-8 mb-16 shadow-2xl border border-purple-100"
        >
          <div className="grid md:grid-cols-4 gap-4 mb-6">
            <div className="border-2 border-gray-200 rounded-xl p-4 focus-within:border-purple-500 transition-colors">
              <label className="text-gray-600 text-sm mb-2 block flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Destination
              </label>
              <input
                type="text"
                placeholder="Where are you going?"
                className="outline-none w-full text-lg font-semibold text-gray-900"
              />
            </div>
            <div className="border-2 border-gray-200 rounded-xl p-4 focus-within:border-purple-500 transition-colors">
              <label className="text-gray-600 text-sm mb-2 block flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Check-in
              </label>
              <input
                type="text"
                placeholder="Dec 25, 2025"
                className="outline-none w-full text-lg font-semibold text-gray-900"
              />
            </div>
            <div className="border-2 border-gray-200 rounded-xl p-4 focus-within:border-purple-500 transition-colors">
              <label className="text-gray-600 text-sm mb-2 block flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Check-out
              </label>
              <input
                type="text"
                placeholder="Dec 30, 2025"
                className="outline-none w-full text-lg font-semibold text-gray-900"
              />
            </div>
            <div className="border-2 border-gray-200 rounded-xl p-4 focus-within:border-purple-500 transition-colors">
              <label className="text-gray-600 text-sm mb-2 block flex items-center gap-2">
                <Users className="w-4 h-4" />
                Guests
              </label>
              <input
                type="text"
                placeholder="2 Adults, 1 Room"
                className="outline-none w-full text-lg font-semibold text-gray-900"
              />
            </div>
          </div>
          <Button
            onClick={handleSearchHotels}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-6 text-lg font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
          >
            <Search className="mr-2 w-5 h-5" />
            Search Hotels
          </Button>
        </motion.div>

        {/* Featured Hotels */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Featured Hotels</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Hotel 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="group cursor-pointer"
              onClick={handleSearchHotels}
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:scale-105 h-full flex flex-col">
                <div className="relative overflow-hidden h-56">
                  <img
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    alt="Luxury Beach Resort Maldives"
                   src="https://images.unsplash.com/photo-1540206395-25926266db56" />
                  <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full font-bold text-sm text-purple-600 shadow-lg">
                    $299/night
                  </div>
                  <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full font-bold text-sm shadow-lg animate-pulse">
                    25% OFF
                  </div>
                </div>
                <div className="p-4 flex-grow">
                  <h4 className="font-bold text-lg text-gray-900 mb-2">Luxury Beach Resort</h4>
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-600">Maldives</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold text-gray-900">4.9</span>
                    <span className="text-sm text-gray-500">(2,400 reviews)</span>
                  </div>
                </div>
              </div>
            </motion.div>

             {/* Hotel 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="group cursor-pointer"
              onClick={handleSearchHotels}
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:scale-105 h-full flex flex-col">
                <div className="relative overflow-hidden h-56">
                   <img
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    alt="Mountain View Lodge Swiss Alps"
                   src="https://images.unsplash.com/photo-1558424087-4abfbbc7714b" />
                  <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full font-bold text-sm text-purple-600 shadow-lg">
                    $189/night
                  </div>
                  <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full font-bold text-sm shadow-lg animate-pulse">
                    15% OFF
                  </div>
                </div>
                <div className="p-4 flex-grow">
                  <h4 className="font-bold text-lg text-gray-900 mb-2">Mountain View Lodge</h4>
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-600">Swiss Alps</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold text-gray-900">4.8</span>
                    <span className="text-sm text-gray-500">(1,850 reviews)</span>
                  </div>
                </div>
              </div>
            </motion.div>

             {/* Hotel 3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="group cursor-pointer"
              onClick={handleSearchHotels}
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:scale-105 h-full flex flex-col">
                <div className="relative overflow-hidden h-56">
                   <img
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    alt="City Center Hotel New York"
                   src="https://images.unsplash.com/photo-1630142346469-e1628a29bd24" />
                  <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full font-bold text-sm text-purple-600 shadow-lg">
                    $149/night
                  </div>
                  <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full font-bold text-sm shadow-lg animate-pulse">
                    20% OFF
                  </div>
                </div>
                <div className="p-4 flex-grow">
                  <h4 className="font-bold text-lg text-gray-900 mb-2">City Center Hotel</h4>
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-600">New York</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold text-gray-900">4.7</span>
                    <span className="text-sm text-gray-500">(3,200 reviews)</span>
                  </div>
                </div>
              </div>
            </motion.div>

             {/* Hotel 4 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="group cursor-pointer"
              onClick={handleSearchHotels}
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:scale-105 h-full flex flex-col">
                <div className="relative overflow-hidden h-56">
                   <img
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    alt="Desert Oasis Resort Dubai"
                   src="https://images.unsplash.com/photo-1567624928242-f97fa84bf25c" />
                  <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full font-bold text-sm text-purple-600 shadow-lg">
                    $259/night
                  </div>
                  <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full font-bold text-sm shadow-lg animate-pulse">
                    30% OFF
                  </div>
                </div>
                <div className="p-4 flex-grow">
                  <h4 className="font-bold text-lg text-gray-900 mb-2">Desert Oasis Resort</h4>
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-600">Dubai</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold text-gray-900">4.9</span>
                    <span className="text-sm text-gray-500">(1,500 reviews)</span>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default HotelBooking;
