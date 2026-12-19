import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ShieldCheck } from 'lucide-react';

export default function Footer() {
  const columns = [
    {
      title: 'Marketplace',
      links: [
        { name: 'Buy & Sell (OLX)', path: '/buy-sell' },
        { name: 'Flats & Apartments', path: '/flats' },
        { name: 'Rooms & PGs', path: '/rooms' },
        { name: 'Offices & Shops', path: '/offices' },
        { name: 'Find Flatmates', path: '/flatmates' },
      ],
    },
    {
      title: 'Train & Travel',
      links: [
        { name: 'Train Seat Swap', path: '/trains' },
        { name: 'Live PNR Status', path: '/pnr-status' },
        { name: 'Coach Position', path: '/coach-position' },
        { name: 'Live Train Running', path: '/live-train-status' },
        { name: 'Station Cab Pool', path: '/cab-pool' },
      ],
    },
    {
      title: 'Tools & Apps',
      links: [
        { name: 'Rent & Bill Split', path: '/calculator' },
        { name: 'Rental Agreement', path: '/agreement' },
        { name: 'Scam Shield Check', path: '/scam-shield' },
        { name: 'All 30+ Apps & Tools', path: '/all-apps' },
        { name: 'Manage My Ads (CMS)', path: '/dashboard/cms' },
      ],
    },
    {
      title: 'Help & Legal',
      links: [
        { name: 'How It Works', path: '/how-it-works' },
        { name: 'Safety Center', path: '/safety-center' },
        { name: 'FAQs', path: '/faqs' },
        { name: 'Contact Support', path: '/contact' },
        { name: 'About Us', path: '/about' },
      ],
    },
  ];

  return (
    <footer className="bg-white text-slate-600 pt-10 pb-6 border-t border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-8 border-b border-slate-100">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1 space-y-3">
            <Link to="/" className="inline-flex items-center space-x-2">
              <div className="w-8 h-8 rounded-xl bg-[#0284c7] flex items-center justify-center text-white shadow-2xs">
                <Compass className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-sm text-slate-900 tracking-tight">
                Unified Sharing
              </span>
            </Link>
            <p className="text-xs text-slate-500 leading-relaxed">
              Buy &amp; sell items, swap train seats, and rent rooms without brokerage.
            </p>
            <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-sky-50 border border-sky-100 text-[#0284c7] text-[10px] font-bold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Verified Community</span>
            </span>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-900 mb-3">
                {col.title}
              </h4>
              <ul className="space-y-2 text-xs">
                {col.links.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="text-slate-500 hover:text-[#0284c7] transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Statutory Railway Disclaimer */}
        <div className="py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center gap-2 text-[11px] text-slate-500 leading-relaxed">
          <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-extrabold text-[9px] tracking-wider uppercase w-fit shrink-0">
            DISCLAIMER
          </span>
          <p>
            Unified Sharing coordinates voluntary mutual communication for classifieds, stays, and train seat swaps subject to Indian Railways guidelines and TTE approval.
          </p>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2">
          <p>© 2026 Unified Sharing Marketplace by Hyper InfoSoft.</p>
          <div className="flex items-center space-x-5 text-slate-500 font-medium">
            <Link to="/terms" className="hover:text-slate-900 transition-colors">Terms</Link>
            <Link to="/privacy" className="hover:text-slate-900 transition-colors">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
