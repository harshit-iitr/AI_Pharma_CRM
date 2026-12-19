import React from 'react';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#F5F8FC] py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-sky-100 card-shadow space-y-6 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <h1 className="text-2xl font-black text-slate-900 tracking-tight pb-3 border-b border-slate-100">
            Privacy Policy & Data Protection
          </h1>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-800">1. Data Minimization & Privacy by Design</h2>
            <p>
              Unified Sharing Marketplace collects only the minimum personal information required to safely coordinate sharing opportunities. We separate declared gender identity, roommate gender preferences, and property occupancy policies. Sensitive personal attributes are never used to unfairly rank users.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-800">2. Voluntary Gender Identity Handling</h2>
            <p>
              Users may voluntarily provide gender identity from options including Male, Female, Non-binary, Prefer not to say, or Self-described. This information is kept private by default and is never inferred from names or photographs.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-800">3. Non-Exposure of Sensitive Travel Data</h2>
            <p>
              Train PNR numbers, complete government identity document images, and private mobile phone numbers are never publicly broadcasted on listing pages.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-800">4. Right to Deletion & Data Control</h2>
            <p>
              You have the right to request deactivation or permanent deletion of your account and associated listings at any time through your User Dashboard settings.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
