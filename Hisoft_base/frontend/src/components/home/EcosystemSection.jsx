import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const apps = [
  {
    id: 'erp',
    name: 'ERP Solutions',
    shortName: 'ERP',
    desc: 'Unify business operations, manufacturing, inventory, accounts ledger, and company-wide workflows.',
    color: '#2563eb',
    icon: '⚙️',
    path: '/enterprise',
    features: ['Operations Management', 'Inventory & Stock Tracking', 'Finance & Accounts Ledger', 'Automated Workflows'],
    users: '150+ Deployments',
    throughput: '3.4k Tx / sec',
    latency: '< 8ms (Real-Time)'
  },
  {
    id: 'crm',
    name: 'CRM Solutions',
    shortName: 'CRM',
    desc: 'Manage customer relationships, leads, sales pipeline, and client communication in real time.',
    color: '#059669',
    icon: '🤝',
    path: '/services/crm-development',
    features: ['Lead Scoring & Nurturing', 'Opportunity Pipeline', 'Client Activity Feeds', 'Multi-Channel Sync'],
    users: '2.5k+ Leads Managed',
    throughput: '1.2k Events / min',
    latency: '< 10ms (Real-Time)'
  },
  {
    id: 'web',
    name: 'Web Applications',
    shortName: 'Web',
    desc: 'Build secure, scalable cloud portals and customer-facing web platforms engineered for heavy traffic.',
    color: '#7c3aed',
    icon: '🌐',
    path: '/services/web-development',
    features: ['Custom Web Portals', 'REST & GraphQL APIs', 'Role-Based Access', 'Zero-Downtime Clusters'],
    users: '99.9% Uptime',
    throughput: '45k Req / sec',
    latency: '< 5ms (Edge CDN)'
  },
  {
    id: 'mobile',
    name: 'Mobile Applications',
    shortName: 'Mobile',
    desc: 'Extend enterprise operations to Android and iOS devices for on-field teams with real-time sync.',
    color: '#ea580c',
    icon: '📱',
    path: '/services/mobile-app-development',
    features: ['Android & iOS Native/Hybrid', 'Field Staff Tracking', 'Offline-First Sync', 'Instant Push Alerts'],
    users: '50k+ Active Users',
    throughput: 'Live GPS & Dispatch',
    latency: '< 12ms (Real-Time)'
  },
  {
    id: 'cloud',
    name: 'Cloud Solutions',
    shortName: 'Cloud',
    desc: 'Scalable multi-region infrastructure, automated container failover, and automated backups.',
    color: '#0891b2',
    icon: '☁️',
    path: '/services/cloud-solutions',
    features: ['Auto-scaling Clusters', 'Automated Daily Backups', 'Zero-Trust Security', 'High Availability'],
    users: 'Multi-Region Scale',
    throughput: '10 Gbps Backbone',
    latency: '< 3ms (Intra-DC)'
  },
  {
    id: 'ai',
    name: 'AI Solutions',
    shortName: 'AI',
    desc: 'Predictive analytics, intelligent automation bots, and ML models embedded inside core workflows.',
    color: '#e11d48',
    icon: '🤖',
    path: '/services/ai-solutions',
    features: ['Predictive Forecasting', 'Intelligent Chatbots', 'Automated Document OCR', 'Anomaly Detection'],
    users: 'Automated Decisions',
    throughput: '850 Inferences / sec',
    latency: '< 15ms (GPU Accel)'
  },
  {
    id: 'hrms',
    name: 'HRMS Solutions',
    shortName: 'HRMS',
    desc: 'Centralize employee payroll, biometric attendance, tax compliance, and workforce records.',
    color: '#4f46e5',
    icon: '👥',
    path: '/services/hrms-solutions',
    features: ['Automated Payroll Engine', 'Biometric & Geo Attendance', 'Leave & Shift Rosters', 'Self-Service Portal'],
    users: '10k+ Employees',
    throughput: 'Batch Payroll Sync',
    latency: '< 6ms (Real-Time)'
  }
];

const CYCLE_TIME_MS = 4000; // 4 seconds per node in automatic loop

export default function EcosystemSection({ navigate }) {
  const [activeId, setActiveId] = useState('erp');
  const [progress, setProgress] = useState(0);

  const activeIndex = apps.findIndex(a => a.id === activeId);
  const activeApp = apps[activeIndex >= 0 ? activeIndex : 0];

  // Infinite, non-blocking cycle with live progress bar
  useEffect(() => {
    let start = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min((elapsed / CYCLE_TIME_MS) * 100, 100);
      setProgress(pct);

      if (elapsed >= CYCLE_TIME_MS) {
        start = Date.now();
        setProgress(0);
        setActiveId(curr => {
          const idx = apps.findIndex(a => a.id === curr);
          const next = (idx + 1) % apps.length;
          return apps[next].id;
        });
      }
    }, 40);

    return () => clearInterval(timer);
  }, [activeId]);

  const handleSelectNode = (id) => {
    setActiveId(id);
    setProgress(0); // restarts fresh 4s timer for clicked node, then keeps cycling!
  };

  return (
    <section className="eco-tech-section" style={{ position: 'relative', overflow: 'hidden', padding: '42px 0 46px' }}>
      {/* Dynamic Keyframes for Pipeline Motion */}
      <style>{`
        @keyframes pipelineDashFlowForward {
          0% {
            stroke-dashoffset: 24;
          }
          100% {
            stroke-dashoffset: 0;
          }
        }
        @keyframes pipelineDashFlowDown {
          0% {
            stroke-dashoffset: 20;
          }
          100% {
            stroke-dashoffset: 0;
          }
        }
        .eco-pipeline-moving-dash {
          animation: pipelineDashFlowForward 1s linear infinite;
        }
        .eco-pipeline-moving-active {
          animation: pipelineDashFlowForward 0.6s linear infinite;
        }
        .eco-pipeline-moving-down {
          animation: pipelineDashFlowDown 0.8s linear infinite;
        }
        .eco-pipeline-moving-branch {
          animation: pipelineDashFlowDown 1s linear infinite;
        }
      `}</style>

      {/* Tech Dot Matrix Background */}
      <div className="eco-dot-matrix-bg" />

      <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 20px', position: 'relative', zIndex: 2 }}>
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.74rem',
            fontWeight: 800,
            letterSpacing: '1px',
            textTransform: 'uppercase',
            color: '#2563eb',
            marginBottom: '8px'
          }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#2563eb' }} />
            Connected Business Operations
          </div>
          <h2 style={{
            fontSize: '2rem',
            fontWeight: 800,
            letterSpacing: '-0.5px',
            color: '#0f172a',
            margin: '0 0 8px 0'
          }}>
            One Connected Business. Fewer Silos.
          </h2>
          <p style={{
            fontSize: '0.94rem',
            color: '#64748b',
            maxWidth: '680px',
            margin: '0 auto',
            lineHeight: 1.5
          }}>
            Seamless bi-directional data flow connecting departments, enterprise modules, and automated workflows.
          </p>
        </div>

        {/* Top Connected Node Rail with Seamless Cycling Pipeline */}
        <div style={{ maxWidth: '1060px', margin: '0 auto 28px', padding: '0 10px' }}>
          <div
            className="eco-node-rail"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              zIndex: 2,
              padding: '6px 0',
              overflowX: 'auto'
            }}
          >
            {/* Leading dashed pipeline */}
            <div style={{ flex: '1 1 30px', minWidth: '20px', maxWidth: '60px', height: '4px', position: 'relative' }}>
              <svg width="100%" height="4" style={{ overflow: 'visible', display: 'block' }}>
                <line
                  x1="0"
                  y1="2"
                  x2="100%"
                  y2="2"
                  stroke={activeIndex === 0 ? apps[0].color : '#94a3b8'}
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  className={activeIndex === 0 ? 'eco-pipeline-moving-active' : 'eco-pipeline-moving-dash'}
                />
              </svg>
            </div>

            {apps.map((app, index) => {
              const isActive = activeId === app.id;
              // Outgoing pipeline to the next node is actively transmitting
              const isOutgoingActive = activeIndex === index;
              const isIncomingActive = activeIndex === index - 1;

              return (
                <React.Fragment key={app.id}>
                  <button
                    onClick={() => handleSelectNode(app.id)}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '5px',
                      padding: '8px 14px 7px',
                      borderRadius: '12px',
                      background: '#ffffff',
                      border: isActive ? `1.5px solid ${app.color}` : '1.5px solid #e2e8f0',
                      boxShadow: isActive ? `0 6px 20px ${app.color}25` : '0 2px 6px rgba(0,0,0,0.03)',
                      cursor: 'pointer',
                      transition: 'all 0.25s ease',
                      transform: isActive ? 'translateY(-2px)' : 'none',
                      minWidth: '84px',
                      flexShrink: 0,
                      position: 'relative',
                      zIndex: 3,
                      overflow: 'hidden'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span
                        style={{
                          width: '7px',
                          height: '7px',
                          borderRadius: '50%',
                          background: isActive ? app.color : '#cbd5e1',
                          boxShadow: isActive ? `0 0 10px ${app.color}` : 'none',
                          transition: 'all 0.3s ease'
                        }}
                      />
                      <span style={{ fontSize: '1rem', lineHeight: 1 }}>{app.icon}</span>
                    </div>
                    <span
                      style={{
                        fontSize: '0.76rem',
                        fontWeight: isActive ? 700 : 600,
                        color: isActive ? app.color : '#475569',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {app.shortName}
                    </span>

                    {/* Active Node Countdown Cycling Progress Bar */}
                    {isActive && (
                      <div
                        style={{
                          position: 'absolute',
                          bottom: 0,
                          left: 0,
                          height: '2.5px',
                          width: `${progress}%`,
                          background: app.color,
                          borderRadius: '0 2px 2px 0',
                          transition: 'width 0.05s linear'
                        }}
                      />
                    )}
                  </button>

                  {/* Flowing Pipeline Chain between each node */}
                  {index < apps.length - 1 && (
                    <div style={{ flex: '1 1 35px', minWidth: '22px', maxWidth: '75px', height: '4px', position: 'relative' }}>
                      <svg width="100%" height="4" style={{ overflow: 'visible', display: 'block' }}>
                        <line
                          x1="0"
                          y1="2"
                          x2="100%"
                          y2="2"
                          stroke={isOutgoingActive ? app.color : isIncomingActive ? apps[index + 1]?.color : '#94a3b8'}
                          strokeWidth={isOutgoingActive ? '3' : '2.5'}
                          strokeDasharray="6 6"
                          className={isOutgoingActive ? 'eco-pipeline-moving-active' : 'eco-pipeline-moving-dash'}
                        />
                      </svg>
                    </div>
                  )}
                </React.Fragment>
              );
            })}

            {/* Trailing dashed pipeline (Cycles seamlessly into loop) */}
            <div style={{ flex: '1 1 30px', minWidth: '20px', maxWidth: '60px', height: '4px', position: 'relative' }}>
              <svg width="100%" height="4" style={{ overflow: 'visible', display: 'block' }}>
                <line
                  x1="0"
                  y1="2"
                  x2="100%"
                  y2="2"
                  stroke={activeIndex === apps.length - 1 ? apps[apps.length - 1].color : '#94a3b8'}
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  className={activeIndex === apps.length - 1 ? 'eco-pipeline-moving-active' : 'eco-pipeline-moving-dash'}
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Main Stage Card with Clear Dashed Border */}
        <div
          className="eco-stage-card"
          style={{
            background: '#ffffff',
            border: '2px dashed #94a3b8',
            borderRadius: '20px',
            padding: '28px 32px',
            display: 'grid',
            gridTemplateColumns: '1.1fr 0.9fr',
            gap: '32px',
            alignItems: 'center',
            boxShadow: '0 10px 30px -10px rgba(0,0,0,0.04)'
          }}
        >
          {/* Left Column: Details with Smooth Crossfade */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeApp.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
            >
              {/* Pipeline Tag */}
              <div>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '4px 12px',
                    borderRadius: '20px',
                    background: `${activeApp.color}12`,
                    color: activeApp.color,
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    letterSpacing: '0.5px',
                    textTransform: 'uppercase'
                  }}
                >
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: activeApp.color }} />
                  {activeApp.name.toUpperCase()} PIPELINE
                </span>
              </div>

              {/* Title & Icon */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '1.6rem' }}>{activeApp.icon}</span>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                  {activeApp.name}
                </h3>
              </div>

              {/* Description */}
              <p style={{ fontSize: '0.9rem', color: '#64748b', lineHeight: 1.55, margin: 0 }}>
                {activeApp.desc}
              </p>

              {/* 4 Feature Badges Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '10px',
                  marginTop: '4px'
                }}
              >
                {activeApp.features.map((feature, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: '#f8fafc',
                      border: '1px solid #f1f5f9',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: activeApp.color }} />
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#334155' }}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              {/* Bottom Footer Actions */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '14px',
                  marginTop: '8px',
                  paddingTop: '14px',
                  borderTop: '1px dashed #cbd5e1'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span
                    style={{
                      background: activeApp.color,
                      color: '#ffffff',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      padding: '5px 10px',
                      borderRadius: '6px',
                      boxShadow: `0 2px 8px ${activeApp.color}35`
                    }}
                  >
                    Enterprise Ready
                  </span>
                  <span style={{ fontSize: '0.86rem', fontWeight: 700, color: '#0f172a' }}>
                    {activeApp.users}
                  </span>
                </div>

                <button
                  onClick={() => navigate ? navigate(activeApp.path) : (window.location.href = activeApp.path)}
                  style={{
                    background: activeApp.color,
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '8px 16px',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    boxShadow: `0 4px 12px ${activeApp.color}30`,
                    transition: 'transform 0.2s ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'translateX(2px)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'none'}
                >
                  Explore Details →
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Right Column: Live Connected Architecture Terminal */}
          <div
            style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '16px',
              padding: '18px 20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}
          >
            {/* Top Node: Selected App */}
            <div
              style={{
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '10px',
                padding: '10px 14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxShadow: '0 2px 5px rgba(0,0,0,0.02)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '1.3rem' }}>{activeApp.icon}</span>
                <div>
                  <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#0f172a' }}>
                    {activeApp.name}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: '#64748b' }}>
                    Data Source & Endpoints
                  </div>
                </div>
              </div>
              <span
                style={{
                  background: `${activeApp.color}15`,
                  color: activeApp.color,
                  fontSize: '0.68rem',
                  fontWeight: 800,
                  padding: '3px 8px',
                  borderRadius: '12px'
                }}
              >
                Active
              </span>
            </div>

            {/* Vertical Flowing Pipeline Dashed Connector Line */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '24px',
                position: 'relative'
              }}
            >
              <svg width="4" height="24" style={{ position: 'absolute', top: 0, bottom: 0, overflow: 'visible' }}>
                <line
                  x1="2"
                  y1="0"
                  x2="2"
                  y2="24"
                  stroke={activeApp.color}
                  strokeWidth="2.5"
                  strokeDasharray="5 4"
                  className="eco-pipeline-moving-down"
                />
              </svg>
              <span
                style={{
                  width: '9px',
                  height: '9px',
                  borderRadius: '50%',
                  background: activeApp.color,
                  boxShadow: `0 0 10px ${activeApp.color}`,
                  position: 'relative',
                  zIndex: 2
                }}
              />
            </div>

            {/* Middle Node: HiSoft Unified Sync Bus */}
            <div
              style={{
                background: '#ffffff',
                border: `1.5px solid ${activeApp.color}60`,
                borderRadius: '10px',
                padding: '10px 14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxShadow: `0 4px 14px ${activeApp.color}15`
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '1.2rem', color: activeApp.color }}>⚡</span>
                <div>
                  <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#0f172a' }}>
                    HiSoft Unified Sync Bus
                  </div>
                  <div style={{ fontSize: '0.7rem', color: '#64748b' }}>
                    Automated Enterprise Event Stream
                  </div>
                </div>
              </div>
              <span
                style={{
                  color: '#16a34a',
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#16a34a' }} />
                Synced
              </span>
            </div>

            {/* Continuously Flowing Branching Pipeline Lines */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '20px',
                position: 'relative',
                width: '100%'
              }}
            >
              <svg width="100%" height="20" viewBox="0 0 260 20" preserveAspectRatio="none" style={{ overflow: 'visible' }}>
                <path
                  d="M 130 0 L 130 9 M 65 9 L 195 9 M 65 9 L 65 20 M 195 9 L 195 20"
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                  className="eco-pipeline-moving-branch"
                />
              </svg>
            </div>

            {/* 2 Child Destination Nodes */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div
                style={{
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  padding: '8px 10px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <span style={{ fontSize: '1rem' }}>🔒</span>
                <div>
                  <div style={{ fontSize: '0.76rem', fontWeight: 700, color: '#0f172a' }}>
                    Encrypted DB
                  </div>
                  <div style={{ fontSize: '0.66rem', color: '#64748b' }}>
                    AES-256 Vault
                  </div>
                </div>
              </div>

              <div
                style={{
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  padding: '8px 10px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <span style={{ fontSize: '1rem' }}>🚀</span>
                <div>
                  <div style={{ fontSize: '0.76rem', fontWeight: 700, color: '#0f172a' }}>
                    Live Webhooks
                  </div>
                  <div style={{ fontSize: '0.66rem', color: '#64748b' }}>
                    Instant Dispatch
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Live Telemetry Row */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '8px',
                marginTop: '4px',
                paddingTop: '10px',
                borderTop: '1px dashed #cbd5e1'
              }}
            >
              <div
                style={{
                  background: '#ffffff',
                  border: '1px solid #f1f5f9',
                  borderRadius: '8px',
                  padding: '6px 10px'
                }}
              >
                <div style={{ fontSize: '0.62rem', fontWeight: 700, color: '#94a3b8', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                  THROUGHPUT
                </div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#0f172a' }}>
                  {activeApp.throughput}
                </div>
              </div>

              <div
                style={{
                  background: '#ffffff',
                  border: '1px solid #f1f5f9',
                  borderRadius: '8px',
                  padding: '6px 10px'
                }}
              >
                <div style={{ fontSize: '0.62rem', fontWeight: 700, color: '#94a3b8', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                  SYNC LATENCY
                </div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#16a34a' }}>
                  {activeApp.latency}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
