
import React from 'react';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import Hero from '@/components/Hero';
import FlightBooking from '@/components/FlightBooking';
import HotelBooking from '@/components/HotelBooking';
import Benefits from '@/components/Benefits';
import Testimonials from '@/components/Testimonials';
import CallToAction from '@/components/CallToAction';
import Footer from '@/components/Footer';

function App() {
  return (
    <>
      <Helmet>
        <title>GoTriply - Your Gateway to Amazing Travel Deals | Flights & Hotels</title>
        <meta name="description" content="Discover incredible flight tickets and hotel bookings with GoTriply. Save big on your next adventure with exclusive deals from Trip.com. Book flights, hotels, and vacation packages today!" />
      </Helmet>
      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-50">
        <Hero />
        <FlightBooking />
        <HotelBooking />
        <Benefits />
        <Testimonials />
        <CallToAction />
        <Footer />
        <Toaster />
      </div>
    </>
  );
}

export default App;
