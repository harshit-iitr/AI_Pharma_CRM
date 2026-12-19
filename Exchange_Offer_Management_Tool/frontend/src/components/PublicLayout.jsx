import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import MarketplaceCopilot from './MarketplaceCopilot';
import MobileBottomNav from './MobileBottomNav';

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] antialiased">
      <Navbar />
      <main className="flex-1 pb-16 md:pb-0">
        <Outlet />
      </main>
      <Footer />
      <MobileBottomNav />
      <MarketplaceCopilot />
    </div>
  );
}
