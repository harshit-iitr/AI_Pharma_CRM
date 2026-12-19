import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, User } from 'lucide-react';
import { blogPosts } from '../data/blog.js';
import SEO from '../components/common/SEO.jsx';
import PageTransition from '../components/common/PageTransition.jsx';

export default function BlogPage() {
  const navigate = useNavigate();
  const featuredPost = blogPosts[0];
  const otherPosts = blogPosts.slice(1);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <PageTransition>
      <div style={{ background: '#f8fafc', minHeight: '100vh', paddingBottom: '80px' }}>
        <SEO 
          title="Insights & Engineering Blog | Hyper InfoSoft"
          description="Read our latest insights on Enterprise ERP Architecture, Cloud Systems, AI Microservices, and Industrial Technology."
          keywords="HiSoft Tech Blog, ERP Architecture, Software Engineering, Cloud Systems, Tech Insights"
          canonical="/blog"
        />
        
        {/* Header Section */}
        <div style={{ background: '#0f172a', padding: '120px 24px 80px', textAlign: 'center', color: '#fff' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '16px', letterSpacing: '-1px' }}>
              Insights & <span style={{ color: '#3b82f6' }}>Resources</span>
            </h1>
            <p style={{ fontSize: '1.2rem', color: '#94a3b8', maxWidth: '600px', margin: '0 auto' }}>
              Discover the latest strategies, updates, and deep-dives into enterprise software architecture.
            </p>
          </motion.div>
        </div>

        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', marginTop: '-40px' }}>
          
          {/* Featured Post */}
          {featuredPost && (
            <motion.div 
              initial={{ opacity: 0, y: 30 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.6, delay: 0.2 }}
              onClick={() => navigate(`/blog/${featuredPost.id}`)}
              style={{ 
                background: '#fff', 
                borderRadius: '24px', 
                overflow: 'hidden', 
                display: 'flex',
                flexDirection: window.innerWidth > 768 ? 'row' : 'column',
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
                cursor: 'pointer',
                marginBottom: '60px',
                transition: 'transform 0.3s ease'
              }}
              onMouseOver={e => e.currentTarget.style.transform = 'translateY(-5px)'}
              onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ flex: '1 1 50%', height: window.innerWidth > 768 ? 'auto' : '250px', position: 'relative' }}>
                <img 
                  src={featuredPost.coverImage} 
                  alt={featuredPost.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }} 
                />
              </div>
              <div style={{ flex: '1 1 50%', padding: '48px' }}>
                <span style={{ background: '#eff6ff', color: '#2563eb', padding: '6px 14px', borderRadius: '99px', fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase' }}>
                  {featuredPost.category}
                </span>
                <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#0f172a', margin: '20px 0', lineHeight: 1.2 }}>
                  {featuredPost.title}
                </h2>
                <p style={{ color: '#64748b', fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '24px' }}>
                  {featuredPost.excerpt}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <img src={featuredPost.author.avatar} alt={featuredPost.author.name} style={{ width: '40px', height: '40px', borderRadius: '50%' }} />
                    <div>
                      <div style={{ fontWeight: 600, color: '#0f172a', fontSize: '0.9rem' }}>{featuredPost.author.name}</div>
                      <div style={{ color: '#94a3b8', fontSize: '0.8rem' }}>{featuredPost.date}</div>
                    </div>
                  </div>
                  <span style={{ display: 'flex', alignItems: 'center', color: '#2563eb', fontWeight: 600, fontSize: '0.95rem' }}>
                    Read Post <ArrowRight size={16} style={{ marginLeft: '4px' }} />
                  </span>
                </div>
              </div>
            </motion.div>
          )}

          {/* Grid of other posts */}
          <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', marginBottom: '32px' }}>Latest Articles</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '32px' }}>
            {otherPosts.map((post, i) => (
              <motion.div 
                key={post.id}
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.5, delay: 0.3 + (i * 0.1) }}
                onClick={() => navigate(`/blog/${post.id}`)}
                style={{
                  background: '#fff',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all 0.3s ease',
                  border: '1px solid #f1f5f9'
                }}
                onMouseOver={e => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
                }}
                onMouseOut={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.05)';
                }}
              >
                <div style={{ height: '200px', position: 'relative', overflow: 'hidden' }}>
                  <img src={post.coverImage} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} />
                </div>
                <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ color: '#3b82f6', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '12px' }}>
                    {post.category}
                  </div>
                  <h4 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', marginBottom: '12px', lineHeight: 1.3 }}>
                    {post.title}
                  </h4>
                  <p style={{ color: '#64748b', fontSize: '0.95rem', lineHeight: 1.5, marginBottom: '24px', flex: 1 }}>
                    {post.excerpt}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #f1f5f9', paddingTop: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b', fontSize: '0.85rem' }}>
                      <User size={14} /> {post.author.name}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b', fontSize: '0.85rem' }}>
                      <Clock size={14} /> {post.readTime}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </PageTransition>
  );
}
