import React from 'react';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#F5F8FC] py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-sky-100 card-shadow space-y-6 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <h1 className="text-2xl font-black text-slate-900 tracking-tight pb-3 border-b border-slate-100">
            Terms & Conditions of Service
          </h1>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-800">1. Acceptance of Terms</h2>
            <p>
              By accessing Unified Sharing Marketplace, you agree to comply with and be bound by these Terms of Service. If you disagree with any part of these terms, you must not use this application.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-800">2. Indian Railways Seat Coordination Disclaimer</h2>
            <p>
              Unified Sharing Marketplace operates solely as an online coordination forum to facilitate communication among confirmed passengers travelling on the same train who voluntarily seek reciprocal seat adjustments. The platform does not guarantee any seat change, does not collect payment for seat allocations, does not resell tickets, and is not an agent of Indian Railways or IRCTC. All physical swaps require passenger mutual consent and the discretion of the On-Duty Train Ticket Examiner (TTE).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-800">3. Accommodation Enquiries and Bookings</h2>
            <p>
              Enquiries and visit requests submitted through the platform represent informal coordination between property hosts and seekers. An accepted enquiry does not constitute a legally binding tenancy until a formal, compliant lease agreement is executed directly between the parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-800">4. Prohibited Activities</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Posting ticket resale advertisements or scalping tickets.</li>
              <li>Berth auctions or monetary demands for seat exchanges.</li>
              <li>Scraping unauthorized railway systems.</li>
              <li>Submitting fraudulent property listings or impersonating other individuals.</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
