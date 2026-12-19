import React from 'react';
import { Compass, Train, Home, Users, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import RailwayDisclaimer from '../components/RailwayDisclaimer';

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-[#F5F8FC] py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold mb-3">
            <Compass className="w-4 h-4 text-sky-600" />
            <span>Platform Guide</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-4">
            How Unified Sharing Marketplace Works
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            A comprehensive, transparent platform designed to connect people across travel and living requirements. Discover our end-to-end workflows for accommodations and train seat exchanges.
          </p>
        </div>

        {/* Accommodation Workflow */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sky-100 card-shadow mb-10">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 flex items-center justify-center font-bold">
              <Home className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-800">
                Accommodation Sharing Workflow (Rooms, Hostels, PGs, Flatmates)
              </h2>
              <p className="text-xs text-slate-500">
                Transparent 6-step coordination from initial discovery to visit confirmation.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
              <span className="text-xs font-bold text-sky-600 uppercase">Step 1: Discover & Compare</span>
              <p className="text-xs text-slate-600">
                Filter verified listings by locality, budget, occupancy policies (men-only, women-only, unisex co-living), and lifestyle amenities.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
              <span className="text-xs font-bold text-sky-600 uppercase">Step 2: Submit Enquiry</span>
              <p className="text-xs text-slate-600">
                Interested tenants submit an enquiry outlining preferred move-in dates and budget offer. Listing owners receive immediate notifications.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
              <span className="text-xs font-bold text-sky-600 uppercase">Step 3: Review & Shortlist</span>
              <p className="text-xs text-slate-600">
                Owners compare multiple applicant enquiries for their property and mark promising candidates as "Shortlisted" or "Accepted for Discussion".
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
              <span className="text-xs font-bold text-sky-600 uppercase">Step 4: Chat & Schedule Visit</span>
              <p className="text-xs text-slate-600">
                Connect through our private chat interface and schedule an in-person or video property inspection slot.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
              <span className="text-xs font-bold text-sky-600 uppercase">Step 5: Mutual Agreement</span>
              <p className="text-xs text-slate-600">
                Tenant and property owner inspect premises, verify identity documents, and discuss lease terms directly.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
              <span className="text-xs font-bold text-sky-600 uppercase">Step 6: Update Availability</span>
              <p className="text-xs text-slate-600">
                Owner marks listing status as occupied or adjusts available beds to keep marketplace real-time accurate.
              </p>
            </div>
          </div>
        </div>

        {/* Train Seat Exchange Workflow */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sky-100 card-shadow mb-10">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center font-bold">
              <Train className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-800">
                Train Seat Exchange Coordination Workflow
              </h2>
              <p className="text-xs text-slate-500">
                Peer-to-peer berth preference coordination for confirmed passengers.
              </p>
            </div>
          </div>

          <div className="mb-6">
            <RailwayDisclaimer compact={true} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
              <span className="text-xs font-bold text-blue-600 uppercase">1. Publish Offer</span>
              <p className="text-xs text-slate-600">
                Post your train number, date, coach, held berth (Upper/Middle/Lower), and desired reciprocal berth preference.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
              <span className="text-xs font-bold text-blue-600 uppercase">2. Algorithm Matching</span>
              <p className="text-xs text-slate-600">
                Our smart matcher pairs you with passengers on the same train route seeking complementary seat adjustments.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
              <span className="text-xs font-bold text-blue-600 uppercase">3. Passenger Request</span>
              <p className="text-xs text-slate-600">
                Send or receive swap requests specifying offered coach and berth. Review passenger details with full privacy protection.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
              <span className="text-xs font-bold text-blue-600 uppercase">4. Mutual Consent & Onboard Swap</span>
              <p className="text-xs text-slate-600">
                Both parties confirm digital consent on the platform and carry out the physical swap aboard the train with TTE approval.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center pt-4">
          <Link
            to="/register"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold text-sm shadow-lg shadow-sky-500/25 hover:from-sky-600 transition-all"
          >
            <span>Get Started with Unified Sharing</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </div>
  );
}
