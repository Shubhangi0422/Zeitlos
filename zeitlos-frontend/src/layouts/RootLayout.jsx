import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const RootLayout = () => {
  const location = useLocation();
  const hideNavAndFooter = location.pathname === '/login' || location.pathname === '/register';

  return (
    <div className="flex flex-col min-h-screen bg-zeitlos-cream text-zeitlos-black">
      {/* Premium Navbar */}
      {!hideNavAndFooter && <Navbar />}

      {/* Main Content Area */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Luxury Footer */}
      {!hideNavAndFooter && <Footer />}
    </div>
  );
};

export default RootLayout;
