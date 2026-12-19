import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Send, X, User, Sparkles, MessageCircle, ArrowRight, ExternalLink } from 'lucide-react';

const QUICK_CHIPS = [
  { label: '👗 Garment ERP', query: 'Tell me about Garment ERP features' },
  { label: '💊 Pharma ERP', query: 'How does Pharma batch & expiry work?' },
  { label: '🚚 Transport ERP', query: 'What features does Transport ERP have?' },
  { label: '💰 Pricing & Quote', query: 'How much does HiSoft ERP cost?' },
  { label: '⚡ Book Live Demo', query: 'I want to schedule a live demo' }
];

export default function CopilotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      sender: 'bot', 
      text: 'Namaste! 🙏 I am HiSoft AI Copilot. How can I help you explore our Garment, Pharma, Transport, or Custom ERP solutions today?' 
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const getSmartResponse = (query) => {
    const q = query.toLowerCase();

    if (q.includes('garment') || q.includes('fabric') || q.includes('textile') || q.includes('apparel')) {
      return "👗 **Hisoft Garment Simple ERP** is built for apparel manufacturers and fabric traders. Key highlights:\n\n• Order costing & cutting bundle tracking\n• Barcode labeling for rolls & garments\n• Multi-location stock & export invoices\n• Job work & contractor payment tracking\n\nWould you like a live demo or an official proposal?";
    }

    if (q.includes('pharma') || q.includes('medicine') || q.includes('batch') || q.includes('expiry') || q.includes('drug')) {
      return "💊 **Hisoft Pharma ERP** is engineered for pharmaceutical distributors and stockists:\n\n• Strict Batch & Expiry date management with automatic alerts\n• Near-expiry discount calculation & return notes\n• Drug license & GST compliant wholesale billing\n• Salt / Composition based medicine search\n\nTrusted by 28+ distributors!";
    }

    if (q.includes('transport') || q.includes('fleet') || q.includes('truck') || q.includes('bilty') || q.includes('lr') || q.includes('logistics')) {
      return "🚚 **Hisoft Transport ERP** manages complete logistics operations:\n\n• Instant LR / Bilty generation & print\n• Freight billing, diesel expense & driver advance tracking\n• Trip sheet & memo management\n• Fleet maintenance & tyre lifecycle tracking\n\nActive in 18+ fleet hubs across India!";
    }

    if (q.includes('price') || q.includes('cost') || q.includes('quote') || q.includes('quotation') || q.includes('rate')) {
      return "💰 **Flexible Pricing Models**:\n\n• **Standard Multi-User (Desktop):** Starts at ₹35,000 - ₹55,000 one-time depending on the industry.\n• **Cloud SaaS / Multi-Branch:** Annual plans available with automated backups.\n• Includes 1 full year free remote support & updates.\n\nYou can also generate a custom GST proposal in our Dashboard!";
    }

    if (q.includes('demo') || q.includes('trial') || q.includes('call') || q.includes('contact') || q.includes('schedule')) {
      return "⚡ **Let's set up your Live Demo!**\n\nOur ERP engineers can show you a 20-minute tailored walkthrough over AnyDesk/Google Meet.\n\n📱 Call/WhatsApp us directly at **+91 94240-72730** or tap the WhatsApp button below to connect instantly!";
    }

    if (q.includes('retail') || q.includes('pos') || q.includes('shop') || q.includes('restaurant')) {
      return "🖥️ **Hisoft POS & Retail Suite** offers:\n\n• Ultra-fast thermal printer billing & barcode scanner support\n• Table management & KOT (Kitchen Order Ticket) for restaurants\n• Daily cash drawer reconciliation & multi-counter sync.";
    }

    return "Thank you for asking! HyperInfoSoft specializes in custom-built ERPs for manufacturing, logistics, pharma, and trade. For exact specifications or custom requirements, you can chat with our senior consultant on WhatsApp (+91 94240-72730).";
  };

  const handleSend = (textToSend) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    const userMsg = { id: Date.now(), sender: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const reply = getSmartResponse(text);
      setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'bot', text: reply }]);
    }, 700);
  };

  return (
    <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 99999, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '16px', fontFamily: 'Inter, sans-serif' }}>
      
      {/* CHAT WINDOW */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            style={{
              width: '380px',
              height: '540px',
              backgroundColor: '#ffffff',
              borderRadius: '20px',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(0,0,0,0.08)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden'
            }}
          >
            {/* Header */}
            <div style={{ background: 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)', padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '10px', backgroundColor: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                  <Sparkles size={20} />
                </div>
                <div>
                  <h4 style={{ margin: 0, color: 'white', fontSize: '1.05rem', fontWeight: '800', letterSpacing: '-0.01em' }}>
                    HiSoft AI Copilot
                  </h4>
                  <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <span style={{ width: '7px', height: '7px', background: '#4ade80', borderRadius: '50%', display: 'inline-block' }}></span>
                    Enterprise Solution Advisor
                  </span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', cursor: 'pointer', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Quick WhatsApp Bar */}
            <div style={{ background: '#f0fdf4', padding: '8px 16px', borderBottom: '1px solid #dcfce7', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.78rem', color: '#166534', fontWeight: 600 }}>
                Need urgent assistance?
              </span>
              <a 
                href="https://wa.me/919424072730?text=Hi%20HyperInfoSoft,%20I%20would%20like%20to%20know%20more%20about%20your%20ERP%20solutions."
                target="_blank"
                rel="noreferrer"
                style={{ fontSize: '0.78rem', color: '#15803d', fontWeight: 700, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                <MessageCircle size={14} /> WhatsApp Us
              </a>
            </div>
            
            {/* Body */}
            <div style={{ flex: 1, padding: '16px', overflowY: 'auto', backgroundColor: '#f8fafc', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {messages.map((msg) => (
                <div key={msg.id} style={{ display: 'flex', gap: '10px', alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start', flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row', maxWidth: '88%' }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: msg.sender === 'user' ? '#0284c7' : '#1e293b', color: '#fff', fontSize: '0.75rem', fontWeight: 700 }}>
                    {msg.sender === 'user' ? <User size={14} /> : <Bot size={14} />}
                  </div>
                  <div style={{ 
                    backgroundColor: msg.sender === 'user' ? '#0284c7' : '#ffffff', 
                    color: msg.sender === 'user' ? '#ffffff' : '#1e293b',
                    border: msg.sender === 'user' ? 'none' : '1px solid #e2e8f0', 
                    padding: '12px 14px', 
                    borderRadius: '14px',
                    borderTopLeftRadius: msg.sender === 'bot' ? 0 : '14px',
                    borderTopRightRadius: msg.sender === 'user' ? 0 : '14px',
                    fontSize: '0.86rem',
                    lineHeight: 1.5,
                    whiteSpace: 'pre-line',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
                  }}>
                    {msg.text}
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div style={{ display: 'flex', gap: '8px', alignSelf: 'flex-start', alignItems: 'center', padding: '8px 12px', background: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                  <div style={{ width: '6px', height: '6px', background: '#94a3b8', borderRadius: '50%' }} />
                  <div style={{ width: '6px', height: '6px', background: '#94a3b8', borderRadius: '50%' }} />
                  <div style={{ width: '6px', height: '6px', background: '#94a3b8', borderRadius: '50%' }} />
                  <span style={{ fontSize: '0.75rem', color: '#64748b', marginLeft: '4px' }}>HiSoft AI is typing...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Chips Carousel */}
            <div style={{ padding: '8px 12px', background: '#ffffff', borderTop: '1px solid #f1f5f9', display: 'flex', gap: '6px', overflowX: 'auto', whiteSpace: 'nowrap' }}>
              {QUICK_CHIPS.map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(chip.query)}
                  style={{
                    padding: '5px 10px',
                    background: '#f1f5f9',
                    border: '1px solid #e2e8f0',
                    borderRadius: '20px',
                    fontSize: '0.74rem',
                    color: '#334155',
                    cursor: 'pointer',
                    fontWeight: 600,
                    flexShrink: 0
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = '#e2e8f0'}
                  onMouseLeave={e => e.currentTarget.style.background = '#f1f5f9'}
                >
                  {chip.label}
                </button>
              ))}
            </div>

            {/* Input area */}
            <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} style={{ padding: '12px 16px', borderTop: '1px solid #e2e8f0', backgroundColor: '#ffffff', display: 'flex', gap: '10px', alignItems: 'center' }}>
              <input 
                type="text" 
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Ask about Garment, Pharma, Transport..." 
                style={{ flex: 1, padding: '10px 14px', borderRadius: '99px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '0.88rem', backgroundColor: '#f8fafc', color: '#0f172a' }}
              />
              <button 
                type="submit" 
                style={{ width: '38px', height: '38px', borderRadius: '50%', background: '#0284c7', color: 'white', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FLOATING TRIGGER BUTTON */}
      {!isOpen && (
        <motion.button
          onClick={() => setIsOpen(true)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            background: 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '99px',
            padding: '12px 20px',
            boxShadow: '0 8px 25px rgba(2, 132, 199, 0.4)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontWeight: 700,
            fontSize: '0.92rem'
          }}
        >
          <Sparkles size={18} />
          <span>Ask HiSoft AI</span>
        </motion.button>
      )}

    </div>
  );
}
