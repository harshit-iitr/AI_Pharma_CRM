import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BarChart2, 
  Users, 
  DollarSign, 
  ShoppingCart, 
  Handshake, 
  Settings,
  HeadphonesIcon,
  MessageSquare,
  FileText,
  Briefcase
} from 'lucide-react';

export default function GlobalRelatedProducts() {
  const navigate = useNavigate();

  const categories = [
    {
      title: 'Sales & Marketing',
      products: [
        { name: 'CRM', icon: Handshake, url: '/products/his-crm' },
        { name: 'Campaigns', icon: MessageSquare, url: '/products/his-marketing' },
        { name: 'SalesIQ', icon: BarChart2, url: '/products/his-salesiq' },
        { name: 'Social', icon: Users, url: '/products/his-social' }
      ]
    },
    {
      title: 'Customer Service',
      products: [
        { name: 'Desk', icon: HeadphonesIcon, url: '/products/his-desk' },
        { name: 'Assist', icon: Settings, url: '/products/his-assist' },
        { name: 'Lens', icon: BarChart2, url: '/products/his-lens' }
      ]
    },
    {
      title: 'Finance',
      products: [
        { name: 'Books', icon: DollarSign, url: '/products/his-finance' },
        { name: 'Invoice', icon: FileText, url: '/products/his-invoice' },
        { name: 'Expense', icon: DollarSign, url: '/products/his-expense' },
        { name: 'Inventory', icon: ShoppingCart, url: '/products/his-inventory' },
        { name: 'Checkout', icon: ShoppingCart, url: '/products/his-checkout' }
      ]
    },
    {
      title: 'Human Resources',
      products: [
        { name: 'People', icon: Users, url: '/products/his-hr' },
        { name: 'Recruit', icon: Briefcase, url: '/products/his-recruit' },
        { name: 'Workerly', icon: Users, url: '/products/his-workerly' }
      ]
    },
    {
      title: 'IT & Help Desk',
      products: [
        { name: 'Creator', icon: Settings, url: '/products/his-creator' },
        { name: 'Analytics', icon: BarChart2, url: '/products/his-analytics' },
        { name: 'Site24x7', icon: Settings, url: '/products/his-site24x7' },
        { name: 'MDM', icon: Settings, url: '/products/his-mdm' }
      ]
    }
  ];

  return (
    <section style={{
      backgroundColor: '#f8fafc',
      borderTop: '1px solid #e2e8f0',
      padding: '80px 24px',
      fontFamily: '"Inter", sans-serif'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        <div style={{ marginBottom: '48px', borderBottom: '1px solid #e2e8f0', paddingBottom: '24px' }}>
          <h2 style={{ fontSize: '1.75rem', fontWeight: '700', color: '#0f172a', marginBottom: '16px' }}>
            Explore More from HiSoft Enterprise
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#64748b' }}>
            A comprehensive suite of applications to run your entire business.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '40px'
        }}>
          {categories.map((category, idx) => (
            <div key={idx}>
              <h3 style={{ 
                fontSize: '1rem', 
                fontWeight: '700', 
                color: '#0f172a', 
                marginBottom: '20px',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>
                {category.title}
              </h3>
              
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {category.products.map((product, pIdx) => (
                  <li key={pIdx}>
                    <button 
                      onClick={() => navigate(product.url)}
                      style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '12px', 
                        background: 'transparent', 
                        border: 'none', 
                        cursor: 'pointer',
                        padding: 0,
                        textAlign: 'left'
                      }}
                      className="related-product-link"
                    >
                      <div style={{ 
                        width: '28px', 
                        height: '28px', 
                        borderRadius: '6px', 
                        background: '#ffffff', 
                        border: '1px solid #e2e8f0', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        color: '#0284c7'
                      }}>
                        <product.icon size={16} />
                      </div>
                      <span style={{ 
                        fontSize: '0.95rem', 
                        color: '#475569', 
                        fontWeight: '500',
                        transition: 'color 0.2s'
                      }}
                      onMouseOver={(e) => e.currentTarget.style.color = '#0284c7'}
                      onMouseOut={(e) => e.currentTarget.style.color = '#475569'}
                      >
                        {product.name}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '60px', textAlign: 'center' }}>
           <button 
             onClick={() => navigate('/products')}
             style={{
               padding: '12px 32px',
               backgroundColor: 'transparent',
               border: '2px solid #0284c7',
               color: '#0284c7',
               borderRadius: '8px',
               fontSize: '1rem',
               fontWeight: '700',
               cursor: 'pointer',
               transition: 'all 0.2s'
             }}
             onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#0284c7'; e.currentTarget.style.color = '#ffffff'; }}
             onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#0284c7'; }}
           >
             View All Products
           </button>
        </div>

      </div>
    </section>
  );
}
