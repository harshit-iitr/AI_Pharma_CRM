import React from 'react';
import { useNavigate } from 'react-router-dom';

const SidebarLinks = () => {
  const navigate = useNavigate();

  const menuData = [
    {
      title: "HiSoft Simple ERP for Industries",
      links: [
        "Garment", "Pharmaceutical", "Fast & Consumerables (F&C)", 
        "Transportation", "Logistics", "Restaurant", "Bus Services", 
        "Cabs/Taxi Booking", "Tent Houses/Event", "Fabric/Cloth", 
        "Tailoring Shop", "Courier", "Doctor's Clinic"
      ]
    },
    {
      title: "Business Management Tools",
      links: [
        "Accounting", "Inventory", "Contacts Management", "BARCODE System", 
        "Projects Time & Costing", "Envelope Printing", "Address Labels Printing", 
        "Cheques Printing", "Inward & Outward Documents", "Documents Tracking"
      ]
    },
    {
      title: "Open Source & Apps",
      links: [
        "Supplier/Buyer Management", "Realestate Brokers", "Matrimonial", 
        "e-Business", "GPS and GPRS"
      ]
    }
  ];

  return (
    <div style={{ 
      background: '#ffffff', 
      borderRadius: '12px', 
      border: '1px solid #e2e8f0', 
      padding: '24px 0', 
      position: 'sticky', 
      top: '100px',
      maxHeight: 'calc(100vh - 120px)',
      overflowY: 'auto',
      boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)'
    }}>
      {menuData.map((section, index) => (
        <div key={index} style={{ marginBottom: index === menuData.length - 1 ? 0 : '24px' }}>
          <h4 style={{ 
            fontSize: '13px', 
            fontWeight: '700', 
            color: '#0f172a', 
            textTransform: 'uppercase', 
            letterSpacing: '0.5px', 
            padding: '0 24px',
            marginBottom: '12px'
          }}>
            {section.title}
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {section.links.map((link, i) => (
              <li key={i}>
                <a 
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    // Navigate to a generic products page or do something
                    navigate('/products');
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '8px 24px',
                    color: '#475569',
                    textDecoration: 'none',
                    fontSize: '14px',
                    fontWeight: '500',
                    transition: 'all 0.2s ease',
                    borderLeft: '3px solid transparent'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.color = '#2563eb';
                    e.currentTarget.style.background = '#f8fafc';
                    e.currentTarget.style.borderLeft = '3px solid #2563eb';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.color = '#475569';
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.borderLeft = '3px solid transparent';
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px', opacity: 0.5 }}>
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default SidebarLinks;
