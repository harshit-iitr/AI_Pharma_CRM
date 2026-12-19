import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Share2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { blogPosts } from '../data/blog.js';
import SEO from '../components/common/SEO.jsx';
import PageTransition from '../components/common/PageTransition.jsx';
import '../styles/blog-post.css';

export default function BlogPostPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const foundPost = blogPosts.find(p => p.id === id);
    if (foundPost) setPost(foundPost);
    else navigate('/blog'); // redirect if not found
  }, [id, navigate]);

  if (!post) return <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading...</div>;

  return (
    <PageTransition>
      <div className="ms-blog-post-wrapper">
        <SEO 
          title={`${post.title} | Hyper InfoSoft Blog`}
          description={post.excerpt}
          type="article"
          canonical={`/blog/${id}`}
          schema={{
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            'headline': post.title,
            'description': post.excerpt,
            'author': {
              '@type': 'Organization',
              'name': 'Hyper InfoSoft'
            },
            'publisher': {
              '@type': 'Organization',
              'name': 'Hyper InfoSoft',
              'logo': {
                '@type': 'ImageObject',
                'url': 'https://hyperinfosoft.com/logo.png'
              }
            }
          }}
        />
        
        {/* Navigation Bar */}
        <div style={{ position: 'sticky', top: 0, background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(8px)', zIndex: 10, borderBottom: '1px solid #f1f5f9' }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <button 
              onClick={() => navigate('/blog')}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'transparent', border: 'none', color: '#64748b', fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem' }}
            >
              <ArrowLeft size={18} /> Back to Blog
            </button>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button className="ms-share-btn">T</button>
              <button className="ms-share-btn">In</button>
              <button className="ms-share-btn"><Share2 size={16} /></button>
            </div>
          </div>
        </div>

        {/* Post Header */}
        <header style={{ maxWidth: '800px', margin: '0 auto', padding: '60px 24px 40px' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span style={{ color: '#3b82f6', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.85rem' }}>
              {post.category}
            </span>
            <h1 style={{ fontSize: '3rem', fontWeight: 800, color: '#0f172a', margin: '20px 0', lineHeight: 1.15, letterSpacing: '-1px' }}>
              {post.title}
            </h1>
            <p style={{ fontSize: '1.25rem', color: '#64748b', lineHeight: 1.6, marginBottom: '32px' }}>
              {post.excerpt}
            </p>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', borderTop: '1px solid #e2e8f0', paddingTop: '24px' }}>
              <img src={post.author.avatar} alt={post.author.name} style={{ width: '56px', height: '56px', borderRadius: '50%' }} />
              <div>
                <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '1.1rem' }}>{post.author.name}</div>
                <div style={{ color: '#64748b', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {post.author.role} <span style={{ color: '#cbd5e1' }}>•</span> {post.date} <span style={{ color: '#cbd5e1' }}>•</span> <Clock size={14} /> {post.readTime}
                </div>
              </div>
            </div>
          </motion.div>
        </header>

        {/* Cover Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} 
          animate={{ opacity: 1, scale: 1 }} 
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 24px 40px' }}
        >
          <img 
            src={post.coverImage} 
            alt={post.title} 
            style={{ width: '100%', height: 'auto', maxHeight: '500px', objectFit: 'cover', borderRadius: '24px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }} 
          />
        </motion.div>

        {/* Article Body */}
        <article className="ms-blog-content" style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px 80px' }}>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.4 }}>
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </motion.div>
        </article>
      </div>
    </PageTransition>
  );
}
