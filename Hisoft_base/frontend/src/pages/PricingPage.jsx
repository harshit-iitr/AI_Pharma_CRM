import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import SEO from '../components/common/SEO.jsx';
import PageTransition from '../components/common/PageTransition.jsx';
import '../styles/premium-internal.css'; // Utilizing existing glassmorphism utilities

export default function PricingPage() {
  const navigate = useNavigate();
  const [isAnnual, setIsAnnual] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const pricingTiers = [
    {
      name: 'Starter',
      description: 'Perfect for small teams starting their digital transformation.',
      monthlyPrice: '₹4,999',
      annualPrice: '₹3,999',
      features: [
        'Up to 5 Users',
        'Basic CRM & Inventory',
        'Standard Reports',
        'Email Support',
        '10GB Cloud Storage'
      ],
      notIncluded: [
        'Advanced API Access',
        'Custom Workflows',
        'Dedicated Account Manager'
      ],
      cta: 'Start Free Trial',
      highlight: false
    },
    {
      name: 'Professional',
      description: 'Advanced features for growing businesses that need more power.',
      monthlyPrice: '₹12,999',
      annualPrice: '₹9,999',
      features: [
        'Up to 25 Users',
        'Full ERP Suite (CRM, Inventory, HR)',
        'Advanced Analytics & Dashboards',
        '24/7 Priority Support',
        '100GB Cloud Storage',
        'Advanced API Access',
        'Custom Workflows'
      ],
      notIncluded: [
        'Dedicated Account Manager'
      ],
      cta: 'Get Started',
      highlight: true
    },
    {
      name: 'Enterprise',
      description: 'Fully customized, dedicated architecture for large organizations.',
      monthlyPrice: 'Custom',
      annualPrice: 'Custom',
      features: [
        'Unlimited Users',
        'Custom Modules & Integrations',
        'Dedicated Cloud Infrastructure',
        'On-Premise Deployment Option',
        'Dedicated Account Manager',
        '24/7 White-glove Support',
        'Custom SLA Guarantees'
      ],
      notIncluded: [],
      cta: 'Contact Sales',
      highlight: false
    }
  ];

  return (
    <PageTransition>
      <div style={{ background: '#0f172a', minHeight: '100vh', padding: '120px 24px', fontFamily: 'Inter, sans-serif' }}>
        <SEO 
          title="Transparent Enterprise Software Pricing | Hyper InfoSoft"
          description="Transparent, modular pricing for your enterprise software, ERP implementations, and cloud systems."
          keywords="Enterprise ERP Pricing, Custom Software Cost, HiSoft Pricing, Software License India"
          canonical="/pricing"
        />
        
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span style={{ color: '#38bdf8', fontSize: '0.9rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase' }}>
              Simple & Transparent
            </span>
            <h1 style={{ fontSize: '3.5rem', fontWeight: 800, color: '#ffffff', margin: '20px 0', letterSpacing: '-1px' }}>
              Pricing that scales with you
            </h1>
            <p style={{ fontSize: '1.2rem', color: '#94a3b8', maxWidth: '600px', margin: '0 auto 40px' }}>
              Whether you are a startup or a Fortune 500 company, we have a plan that fits your exact business requirements.
            </p>

            {/* Toggle Switch */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '60px' }}>
              <span style={{ color: !isAnnual ? '#ffffff' : '#94a3b8', fontWeight: 600, transition: 'color 0.3s' }}>Monthly</span>
              
              <div 
                onClick={() => setIsAnnual(!isAnnual)}
                style={{ 
                  width: '64px', height: '32px', background: isAnnual ? '#3b82f6' : '#334155', 
                  borderRadius: '32px', position: 'relative', cursor: 'pointer', transition: 'background 0.3s'
                }}
              >
                <motion.div 
                  layout
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  style={{ 
                    width: '26px', height: '26px', background: '#ffffff', borderRadius: '50%',
                    position: 'absolute', top: '3px', left: isAnnual ? '35px' : '3px'
                  }}
                />
              </div>
              
              <span style={{ color: isAnnual ? '#ffffff' : '#94a3b8', fontWeight: 600, transition: 'color 0.3s', display: 'flex', alignItems: 'center', gap: '8px' }}>
                Annually
                <span style={{ background: 'rgba(16, 185, 129, 0.2)', color: '#10b981', padding: '2px 8px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 700 }}>
                  Save 20%
                </span>
              </span>
            </div>
          </motion.div>

          {/* Pricing Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px', alignItems: 'center' }}>
            {pricingTiers.map((tier, index) => (
              <motion.div 
                key={tier.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + (index * 0.1) }}
                style={{
                  background: tier.highlight ? 'linear-gradient(145deg, #1e293b 0%, #0f172a 100%)' : 'rgba(30, 41, 59, 0.5)',
                  border: tier.highlight ? '1px solid #3b82f6' : '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '24px',
                  padding: '40px 32px',
                  position: 'relative',
                  overflow: 'hidden',
                  boxShadow: tier.highlight ? '0 20px 40px -10px rgba(59, 130, 246, 0.3)' : '0 10px 30px -10px rgba(0,0,0,0.5)',
                  transform: tier.highlight ? 'scale(1.05)' : 'scale(1)',
                  zIndex: tier.highlight ? 10 : 1,
                  textAlign: 'left'
                }}
              >
                {tier.highlight && (
                  <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', background: '#3b82f6', color: '#fff', fontSize: '0.75rem', fontWeight: 700, padding: '4px 16px', borderBottomLeftRadius: '8px', borderBottomRightRadius: '8px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    Most Popular
                  </div>
                )}
                
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#ffffff', marginBottom: '12px' }}>{tier.name}</h3>
                <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.5, marginBottom: '24px', minHeight: '44px' }}>
                  {tier.description}
                </p>
                
                <div style={{ marginBottom: '32px' }}>
                  <span style={{ fontSize: '2.5rem', fontWeight: 800, color: '#ffffff' }}>
                    {isAnnual ? tier.annualPrice : tier.monthlyPrice}
                  </span>
                  {tier.monthlyPrice !== 'Custom' && (
                    <span style={{ color: '#64748b', fontSize: '1rem', fontWeight: 500, marginLeft: '8px' }}>/mo</span>
                  )}
                </div>

                <button 
                  onClick={() => navigate('/contact')}
                  style={{ 
                    width: '100%', padding: '14px', borderRadius: '12px', fontWeight: 700, fontSize: '1rem', cursor: 'pointer', marginBottom: '40px', transition: 'all 0.3s',
                    background: tier.highlight ? '#3b82f6' : 'transparent',
                    color: tier.highlight ? '#ffffff' : '#ffffff',
                    border: tier.highlight ? 'none' : '1px solid rgba(255,255,255,0.2)'
                  }}
                  onMouseOver={e => {
                    if (!tier.highlight) {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                    } else {
                      e.currentTarget.style.background = '#2563eb';
                    }
                  }}
                  onMouseOut={e => {
                    if (!tier.highlight) {
                      e.currentTarget.style.background = 'transparent';
                    } else {
                      e.currentTarget.style.background = '#3b82f6';
                    }
                  }}
                >
                  {tier.cta}
                </button>

                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#ffffff', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px' }}>What's included</div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {tier.features.map((feature, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', color: '#cbd5e1', fontSize: '0.95rem' }}>
                        <Check size={18} color="#34d399" style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span>{feature}</span>
                      </li>
                    ))}
                    {tier.notIncluded.map((feature, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', color: '#64748b', fontSize: '0.95rem' }}>
                        <X size={18} color="#64748b" style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
          
        </div>
      </div>
    </PageTransition>
  );
}
