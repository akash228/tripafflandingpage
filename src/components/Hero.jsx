
import React from 'react';
import { motion } from 'framer-motion';
import { Plane, Hotel, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  const affiliateUrl = 'https://www.trip.com/?Allianceid=5001928&SID=90844069&trip_sub1=&trip_sub3=D9095319';

  const handleBookNow = () => {
    window.open(affiliateUrl, '_blank');
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white">
      <div className="absolute inset-0 bg-black/10"></div>
      
      {/* Animated background elements */}
      <motion.div
        className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl"
        animate={{
          x: [0, -40, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6"
            >
              <MapPin className="w-4 h-4" />
              <span className="text-sm font-medium">Trusted by 50M+ travelers worldwide</span>
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Your Journey Starts with{' '}
              <span className="bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">
                GoTriply
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl mb-8 text-blue-50 leading-relaxed">
              Discover unbeatable deals on flights and hotels. Save up to 60% on your dream vacation with our exclusive Trip.com partnerships.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button
                onClick={handleBookNow}
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-6 text-lg font-semibold rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <Plane className="mr-2 w-5 h-5" />
                Book Flights Now
              </Button>
              <Button
                onClick={handleBookNow}
                size="lg"
                variant="outline"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-6 text-lg font-semibold rounded-xl transition-all duration-300 hover:scale-105"
              >
                <Hotel className="mr-2 w-5 h-5" />
                Find Hotels
              </Button>
            </div>

            <div className="mt-12 flex items-center gap-8">
              <div>
                <div className="text-3xl font-bold">50M+</div>
                <div className="text-blue-100 text-sm">Happy Travelers</div>
              </div>
              <div className="w-px h-12 bg-white/30"></div>
              <div>
                <div className="text-3xl font-bold">1.2M+</div>
                <div className="text-blue-100 text-sm">Hotels Worldwide</div>
              </div>
              <div className="w-px h-12 bg-white/30"></div>
              <div>
                <div className="text-3xl font-bold">500+</div>
                <div className="text-blue-100 text-sm">Airlines</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative z-10">
              <img 
                className="rounded-2xl shadow-2xl w-full h-auto transform hover:scale-105 transition-transform duration-500" 
                alt="Travelers exploring beautiful destinations"
               src="https://images.unsplash.com/photo-1563147156-454f20f31177" />
            </div>
            
            {/* Floating cards */}
            <motion.div
              className="absolute -top-6 -left-6 bg-white text-gray-800 p-4 rounded-xl shadow-xl"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
                  ✓
                </div>
                <div>
                  <div className="font-semibold">Best Price</div>
                  <div className="text-sm text-gray-600">Guaranteed</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute -bottom-6 -right-6 bg-gradient-to-r from-orange-500 to-pink-500 text-white p-4 rounded-xl shadow-xl"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
            >
              <div className="font-bold text-2xl">60% OFF</div>
              <div className="text-sm">Limited Time Offer</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
