import React, { useState } from 'react';
import { HelpCircle, ChevronDown } from 'lucide-react';

export default function FaqPage() {
  const [openIdx, setOpenIdx] = useState(null);

  const faqs = [
    {
      q: 'Is Train Seat Exchange permitted under Indian Railways rules?',
      a: 'Yes, mutual passenger berth adjustments made voluntarily with mutual agreement and onboard acknowledgment by the travelling Ticket Examiner (TTE) are permitted. Our platform only facilitates voluntary communication between confirmed ticket holders on the same train. We strictly prohibit commercial ticket reselling, berth auctions, or monetary transactions.',
    },
    {
      q: 'Do I have to share my phone number or PNR publicly?',
      a: 'No! PNR numbers are never publicly stored or displayed. Your contact phone number is kept private by default and is only shared when you explicitly permit it in your privacy settings.',
    },
    {
      q: 'How does the Roommate Compatibility score work?',
      a: 'Our smart matching algorithm evaluates lifestyle compatibility across budget overlap, target localities, sleep schedule (early bird vs night owl), cleanliness expectation, smoking tolerance, food preference, and pet friendliness. You can see the full breakdown under "Why you match".',
    },
    {
      q: 'How do property visits work?',
      a: 'Once you find an interesting room, hostel, or PG listing, you can request an in-person property visit with your preferred date and time slot. The owner receives your request, confirms or reschedules, and you can coordinate further in private chat.',
    },
    {
      q: 'Can I manage multiple accommodation listings from one account?',
      a: 'Yes. Property owners and hosts can publish and manage multiple listings (rooms, PG facilities, or hostel accommodations), receive multiple enquiries per listing, compare applicants, and shortlist candidates from the User Dashboard.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F8FC] py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold mb-3">
            <HelpCircle className="w-4 h-4 text-sky-600" />
            <span>Support & Guidance</span>
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">
            Frequently Asked Questions
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Everything you need to know about navigating the Unified Sharing Marketplace.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="bg-white rounded-2xl border border-sky-100/80 card-shadow overflow-hidden">
              <button
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full px-6 py-4 text-left font-bold text-sm text-slate-800 flex items-center justify-between hover:bg-slate-50 transition-colors"
              >
                <span>{f.q}</span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${openIdx === i ? 'rotate-180 text-sky-600' : ''}`} />
              </button>
              {openIdx === i && (
                <div className="px-6 pb-4 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                  {f.a}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
