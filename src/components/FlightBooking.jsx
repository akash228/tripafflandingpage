
import React from 'react';
import { motion } from 'framer-motion';
import { Plane, Calendar, Users, ArrowRight, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';

const FlightBooking = () => {
  const affiliateUrl = 'https://www.trip.com/?Allianceid=5001928&SID=90844069&trip_sub1=&trip_sub3=D9095319';

  const handleSearchFlights = () => {
    window.open(affiliateUrl, '_blank');
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-600 px-4 py-2 rounded-full mb-4">
            <Plane className="w-4 h-4" />
            <span className="text-sm font-semibold">Flight Deals</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Find Your Perfect Flight
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Search and compare flights from 500+ airlines. Get the best prices guaranteed.
          </p>
        </motion.div>

        {/* Search Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 mb-16 shadow-2xl"
        >
          <div className="grid md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <label className="text-white/80 text-sm mb-2 block">From</label>
              <input
                type="text"
                placeholder="New York (JFK)"
                className="bg-transparent text-white placeholder-white/60 outline-none w-full text-lg font-semibold"
              />
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <label className="text-white/80 text-sm mb-2 block">To</label>
              <input
                type="text"
                placeholder="London (LHR)"
                className="bg-transparent text-white placeholder-white/60 outline-none w-full text-lg font-semibold"
              />
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <label className="text-white/80 text-sm mb-2 block flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Date
              </label>
              <input
                type="text"
                placeholder="Dec 25, 2025"
                className="bg-transparent text-white placeholder-white/60 outline-none w-full text-lg font-semibold"
              />
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <label className="text-white/80 text-sm mb-2 block flex items-center gap-2">
                <Users className="w-4 h-4" />
                Passengers
              </label>
              <input
                type="text"
                placeholder="2 Adults"
                className="bg-transparent text-white placeholder-white/60 outline-none w-full text-lg font-semibold"
              />
            </div>
          </div>
          <Button
            onClick={handleSearchFlights}
            className="w-full bg-white text-blue-600 hover:bg-blue-50 py-6 text-lg font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
          >
            Search Flights
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </motion.div>

        {/* Popular Routes */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Popular Routes</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Route 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="group cursor-pointer"
              onClick={handleSearchFlights}
            >
              <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:scale-105">
                <div className="h-48 relative">
                   <img
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    alt="London Big Ben and red double-decker bus"
                    src="https://images.unsplash.com/photo-1520986606214-8b456906c813" />
                   <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full font-bold text-sm shadow-lg animate-pulse">
                    10% OFF
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent pointer-events-none"></div>
                <div className="absolute top-3 right-3 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full font-bold text-sm flex items-center gap-1">
                  <Tag className="w-3 h-3" />
                  $399
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold">New York</span>
                    <Plane className="w-4 h-4" />
                    <span className="font-semibold">London</span>
                  </div>
                  <div className="text-sm text-white/80">Starting from $399</div>
                </div>
              </div>
            </motion.div>

            {/* Route 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="group cursor-pointer"
              onClick={handleSearchFlights}
            >
              <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:scale-105">
                <div className="h-48 relative">
                   <img
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    alt="Tokyo skyline with Mount Fuji in background"
                    src="https://images.unsplash.com/photo-1680953001558-917c3d3867e4" />
                   <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full font-bold text-sm shadow-lg animate-pulse">
                    15% OFF
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent pointer-events-none"></div>
                <div className="absolute top-3 right-3 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full font-bold text-sm flex items-center gap-1">
                  <Tag className="w-3 h-3" />
                  $589
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold">Los Angeles</span>
                    <Plane className="w-4 h-4" />
                    <span className="font-semibold">Tokyo</span>
                  </div>
                  <div className="text-sm text-white/80">Starting from $589</div>
                </div>
              </div>
            </motion.div>

            {/* Route 3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="group cursor-pointer"
              onClick={handleSearchFlights}
            >
              <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:scale-105">
                <div className="h-48 relative">
                   <img
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    alt="Eiffel Tower in Paris with sunset sky"
                    src="https://images.unsplash.com/photo-1679231926690-cb1e8abfcefd" />
                   <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full font-bold text-sm shadow-lg animate-pulse">
                    12% OFF
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent pointer-events-none"></div>
                <div className="absolute top-3 right-3 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full font-bold text-sm flex items-center gap-1">
                  <Tag className="w-3 h-3" />
                  $459
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold">Miami</span>
                    <Plane className="w-4 h-4" />
                    <span className="font-semibold">Paris</span>
                  </div>
                  <div className="text-sm text-white/80">Starting from $459</div>
                </div>
              </div>
            </motion.div>

            {/* Route 4 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="group cursor-pointer"
              onClick={handleSearchFlights}
            >
              <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:scale-105">
                <div className="h-48 relative">
                   <img
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    alt="Dubai Burj Khalifa skyline at night"
                    src="https://images.unsplash.com/photo-1673744943665-fc0514a23845" />
                   <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full font-bold text-sm shadow-lg animate-pulse">
                    20% OFF
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent pointer-events-none"></div>
                <div className="absolute top-3 right-3 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full font-bold text-sm flex items-center gap-1">
                  <Tag className="w-3 h-3" />
                  $649
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold">Chicago</span>
                    <Plane className="w-4 h-4" />
                    <span className="font-semibold">Dubai</span>
                  </div>
                  <div className="text-sm text-white/80">Starting from $649</div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default FlightBooking;
