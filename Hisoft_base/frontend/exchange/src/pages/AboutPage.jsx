import React from 'react';
import { Compass, Users, Target, Shield, Heart } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F5F8FC] py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold mb-3">
            <Compass className="w-4 h-4 text-sky-600" />
            <span>Our Mission</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-4">
            About Unified Sharing Marketplace
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Built with modern travel-tech and community ethos to make sharing journeys, spaces, and lifestyle living safer, smarter, and more convenient.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sky-100 card-shadow space-y-6 mb-8 text-sm text-slate-600 leading-relaxed">
          <h2 className="text-xl font-bold text-slate-800">Why Unified Sharing?</h2>
          <p>
            In urban India, millions of young professionals and students move between tech cities every month, seeking rooms, hostels, or compatible roommates. Concurrently, thousands travel long distances on Indian Railways trains with suboptimal berth allocations (such as senior citizens assigned upper berths).
          </p>
          <p>
            Previously, these sharing opportunities were fragmented across unmoderated social media groups, scam-ridden classifieds, and random train coach inquiries. Unified Sharing Marketplace was conceived to provide:
          </p>
          
          <ul className="space-y-2 list-disc list-inside text-slate-700 font-medium">
            <li>A single verified account for all sharing categories.</li>
            <li>Category-specific matching algorithms with transparent scoring.</li>
            <li>Respectful, privacy-conscious voluntary gender and occupancy policies.</li>
            <li>Zero ticket reselling, zero berth trading, and total compliance with Indian Railways guidelines.</li>
          </ul>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div className="bg-white p-6 rounded-2xl border border-sky-100 card-shadow">
            <div className="text-3xl font-black text-sky-600 mb-1">5+</div>
            <div className="text-xs font-bold text-slate-700 uppercase">Core Categories</div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-sky-100 card-shadow">
            <div className="text-3xl font-black text-blue-600 mb-1">100%</div>
            <div className="text-xs font-bold text-slate-700 uppercase">Privacy Compliant</div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-sky-100 card-shadow">
            <div className="text-3xl font-black text-emerald-600 mb-1">24/7</div>
            <div className="text-xs font-bold text-slate-700 uppercase">Community Moderation</div>
          </div>
        </div>

      </div>
    </div>
  );
}
