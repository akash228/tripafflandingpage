
import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Wallet, Clock, Headphones, Award, Globe } from 'lucide-react';

const Benefits = () => {
  const benefits = [
    {
      icon: Wallet,
      title: 'Best Price Guarantee',
      description: 'Find a lower price? We\'ll match it and give you 110% of the difference back.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Shield,
      title: 'Secure Booking',
      description: 'Your data is protected with bank-level encryption. Book with confidence.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Clock,
      title: '24/7 Instant Confirmation',
      description: 'Get instant booking confirmation via email and SMS, anytime, anywhere.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Headphones,
      title: 'Expert Support',
      description: 'Our travel experts are available 24/7 to assist you in multiple languages.',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Award,
      title: 'Loyalty Rewards',
      description: 'Earn points on every booking and unlock exclusive perks and discounts.',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Globe,
      title: 'Global Coverage',
      description: 'Access deals in 200+ countries with local insights and recommendations.',
      color: 'from-indigo-500 to-purple-500'
    },
  ];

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
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose GoTriply?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience hassle-free travel booking with unbeatable benefits
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="relative bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                  <div className={`w-16 h-16 bg-gradient-to-br ${benefit.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
