import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function BentoGrid() {
  const navigate = useNavigate();

  return (
    <section className="modular-arch-section">
      <div className="modular-arch-container">
        {/* Section Header */}
        <motion.div
          className="modular-arch-header"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <span className="modular-arch-kicker">MODULAR ARCHITECTURE</span>
          <h2 className="modular-arch-title">One Platform. Infinite Possibilities.</h2>
          <p className="modular-arch-subtitle">
            20+ specialized modules to run your entire enterprise from the cloud.
          </p>
        </motion.div>

        {/* Top Grid: Large CRM Card (Left) + 2 Stacked Cards (Right) */}
        <div className="modular-top-grid">
          {/* Large Left Card: CRM Ready Tools */}
          <motion.div
            className="modular-card-crm"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            whileHover={{ y: -4, transition: { duration: 0.25 } }}
            onClick={() => navigate('/utilities')}
          >
            <div>
              <div className="modular-badge-popular">MOST POPULAR</div>
              <h3 className="modular-crm-title">CRM Ready Tools</h3>
              <p className="modular-crm-desc">
                Manage customer relationships, track sales pipelines and drive revenue.
              </p>
            </div>
            <motion.button
              type="button"
              className="modular-crm-btn"
              onClick={(e) => {
                e.stopPropagation();
                navigate('/utilities');
              }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>Explore CRM</span>
              <ArrowRight size={16} />
            </motion.button>
          </motion.div>

          {/* Right Column: 2 Stacked Cards */}
          <div className="modular-right-col">
            {/* Card 1: Transport System */}
            <motion.div
              className="modular-card-transport"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
              onClick={() => navigate('/utilities')}
            >
              <div className="modular-tag-transport">LOGISTICS</div>
              <h3 className="modular-card-title-dark">Transport System</h3>
              <p className="modular-card-desc-dark">Fleet and shipment tracking in real time.</p>
            </motion.div>

            {/* Card 2: GST & Accounting */}
            <motion.div
              className="modular-card-finance"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
              onClick={() => navigate('/utilities')}
            >
              <div className="modular-tag-finance">FINANCE &amp; TAX</div>
              <h3 className="modular-card-title-light">GST &amp; Accounting</h3>
              <p className="modular-card-desc-light">Automated accounting, tax filing and ledgers.</p>
            </motion.div>
          </div>
        </div>

        {/* Bottom Row: 4 Symmetrical Clean Cards */}
        <div className="modular-bottom-row">
          {[
            { title: 'Enterprise ERP', subtitle: 'Core Workflows', delay: 0.24 },
            { title: 'Inventory & POS', subtitle: 'Barcode Stock', delay: 0.28 },
            { title: 'HRMS & Payroll', subtitle: 'Staff & Shifts', delay: 0.32 },
            { title: 'AI & Analytics', subtitle: 'Smart Insights', delay: 0.36 },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              className="modular-mini-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: item.delay }}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
              onClick={() => navigate('/utilities')}
            >
              <h4 className="modular-mini-title">{item.title}</h4>
              <p className="modular-mini-subtitle">{item.subtitle}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
