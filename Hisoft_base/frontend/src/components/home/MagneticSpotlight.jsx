import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Zap, ShieldCheck, Globe, TrendingUp, Plug } from 'lucide-react';

const features = [
  {
    num: '01',
    title: 'Intelligent Routing',
    desc: 'AI-driven pathways for maximum efficiency and operational speed.',
    icon: Compass,
    bgGradient: 'linear-gradient(135deg, #cbe5fc 0%, #b2daf7 100%)',
    bubble1: 'rgba(255, 255, 255, 0.6)',
    bubble2: 'rgba(168, 216, 250, 0.65)',
    bubble3: 'rgba(255, 255, 255, 0.4)'
  },
  {
    num: '02',
    title: 'Real-time Analytics',
    desc: 'Monitor your entire ecosystem with millisecond latency and deep insights.',
    icon: Zap,
    bgGradient: 'linear-gradient(135deg, #fef0cd 0%, #fde49a 100%)',
    bubble1: 'rgba(255, 255, 255, 0.6)',
    bubble2: 'rgba(253, 224, 130, 0.65)',
    bubble3: 'rgba(255, 255, 255, 0.4)'
  },
  {
    num: '03',
    title: 'Enterprise Security',
    desc: 'End-to-end encryption with advanced threat detection protocols.',
    icon: ShieldCheck,
    bgGradient: 'linear-gradient(135deg, #daf4dc 0%, #bfeec4 100%)',
    bubble1: 'rgba(255, 255, 255, 0.6)',
    bubble2: 'rgba(180, 235, 188, 0.65)',
    bubble3: 'rgba(255, 255, 255, 0.4)'
  },
  {
    num: '04',
    title: 'Global Architecture',
    desc: 'Deliver content and data instantly anywhere on the planet.',
    icon: Globe,
    bgGradient: 'linear-gradient(135deg, #d2f0fe 0%, #b3e5fc 100%)',
    bubble1: 'rgba(255, 255, 255, 0.6)',
    bubble2: 'rgba(165, 225, 253, 0.65)',
    bubble3: 'rgba(255, 255, 255, 0.4)'
  },
  {
    num: '05',
    title: 'Infinite Scalability',
    desc: 'Auto-scaling cloud infrastructure that grows flawlessly with you.',
    icon: TrendingUp,
    bgGradient: 'linear-gradient(135deg, #ede3fa 0%, #ddcdfa 100%)',
    bubble1: 'rgba(255, 255, 255, 0.6)',
    bubble2: 'rgba(215, 196, 250, 0.65)',
    bubble3: 'rgba(255, 255, 255, 0.4)'
  },
  {
    num: '06',
    title: 'API First Design',
    desc: 'Connect seamlessly with our robust REST and GraphQL endpoints.',
    icon: Plug,
    bgGradient: 'linear-gradient(135deg, #fedfe3 0%, #fec8d1 100%)',
    bubble1: 'rgba(255, 255, 255, 0.6)',
    bubble2: 'rgba(254, 190, 201, 0.65)',
    bubble3: 'rgba(255, 255, 255, 0.4)'
  },
];

export default function MagneticSpotlight() {
  return (
    <section 
      style={{ 
        background: '#e8f4fc', 
        padding: '68px 0 54px',
        position: 'relative'
      }}
    >
      <div 
        className="container" 
        style={{ 
          maxWidth: '1180px', 
          margin: '0 auto', 
          padding: '0 24px' 
        }}
      >
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 52px' }}>
          <p 
            style={{ 
              color: '#0284c7', 
              letterSpacing: '0.12em', 
              textTransform: 'uppercase', 
              fontSize: '0.82rem', 
              fontWeight: 800, 
              marginBottom: '10px' 
            }}
          >
            ENTERPRISE CAPABILITIES
          </p>
          <h2 
            style={{ 
              fontSize: 'clamp(2rem, 3.2vw, 2.65rem)', 
              color: '#0b2341', 
              fontWeight: 900, 
              letterSpacing: '-0.025em', 
              lineHeight: 1.2, 
              margin: '0 0 14px' 
            }}
          >
            Core Platform Benefits
          </h2>
          <p 
            style={{ 
              fontSize: '1.02rem', 
              color: '#47627d', 
              lineHeight: 1.55, 
              margin: 0 
            }}
          >
            Engineered for modern enterprises demanding speed, security, and effortless scalability.
          </p>
        </div>

        {/* 3x2 Cards Grid Matching Image 2 */}
        <div 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
            gap: '24px'
          }}
        >
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div 
                key={feature.num} 
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                whileHover={{ y: -6, transition: { duration: 0.22 } }}
                style={{
                  background: '#ffffff',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  boxShadow: '0 10px 28px -6px rgba(11, 35, 65, 0.07), 0 2px 6px rgba(0, 0, 0, 0.02)',
                  border: '1px solid rgba(215, 230, 245, 0.85)',
                  display: 'flex',
                  flexDirection: 'column',
                  cursor: 'pointer',
                  transition: 'box-shadow 0.25s ease'
                }}
              >
                {/* Top Pastel Canvas with Bokeh Circles & Floating Icon Badge */}
                <div
                  style={{
                    height: '108px',
                    background: feature.bgGradient,
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  {/* Bokeh Bubbles */}
                  <div
                    style={{
                      position: 'absolute',
                      width: '95px',
                      height: '95px',
                      borderRadius: '50%',
                      background: feature.bubble1,
                      top: '-35px',
                      left: '-25px',
                      pointerEvents: 'none'
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      width: '110px',
                      height: '110px',
                      borderRadius: '50%',
                      background: feature.bubble2,
                      bottom: '-50px',
                      right: '-25px',
                      pointerEvents: 'none'
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      width: '65px',
                      height: '65px',
                      borderRadius: '50%',
                      background: feature.bubble3,
                      top: '10px',
                      right: '70px',
                      pointerEvents: 'none'
                    }}
                  />

                  {/* Top-Right Number (01, 02, 03, ...) */}
                  <span
                    style={{
                      position: 'absolute',
                      top: '14px',
                      right: '18px',
                      fontSize: '0.84rem',
                      fontWeight: 800,
                      color: '#0b2341',
                      opacity: 0.55,
                      letterSpacing: '0.04em'
                    }}
                  >
                    {feature.num}
                  </span>

                  {/* Floating Pure White Icon Badge */}
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '13px',
                      background: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 6px 16px -2px rgba(15, 23, 42, 0.08), 0 2px 5px rgba(0, 0, 0, 0.03)',
                      position: 'relative',
                      zIndex: 2
                    }}
                  >
                    <Icon size={22} color="#0284c7" strokeWidth={2.2} />
                  </div>
                </div>

                {/* Bottom Content Area */}
                <div 
                  style={{ 
                    padding: '16px 22px 18px', 
                    flex: 1, 
                    display: 'flex', 
                    flexDirection: 'column',
                    justifyContent: 'center',
                    background: '#ffffff'
                  }}
                >
                  <h3
                    style={{
                      fontSize: '1.18rem',
                      fontWeight: 800,
                      color: '#0b2341',
                      letterSpacing: '-0.015em',
                      margin: '0 0 5px',
                      lineHeight: 1.25
                    }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.9rem',
                      color: '#556980',
                      lineHeight: 1.55,
                      margin: 0
                    }}
                  >
                    {feature.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
