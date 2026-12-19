import React, { useState, useEffect, useRef } from 'react';
import Modal from './Modal';
import { 
  Send, 
  ShieldCheck, 
  Train, 
  MessageSquare, 
  Lock, 
  CheckCheck, 
  Sparkles,
  User,
  Info
} from 'lucide-react';

export default function SeatChatModal({
  isOpen,
  onClose,
  offer,
  currentUser = { name: 'You (Passenger)' }
}) {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const partnerName = offer?.user?.name || 'Verified Co-Passenger';
  const partnerBerth = offer?.current_berth || 'Upper';
  const partnerCoach = offer?.coach || 'B2';
  const wantedBerth = offer?.desired_berth || 'Lower';

  // Quick reply canned chips for fast mobile typing on train
  const quickChips = [
    '👋 Hi, I have confirmed Lower Berth!',
    '📍 I am in Coach B2, near Gate 1',
    '👮 TTE is checking tickets in Coach B1 right now',
    '✅ Ready to exchange seats at next stop',
    '🙏 Thank you! Have a safe journey'
  ];

  // Initialize conversation
  useEffect(() => {
    if (!isOpen || !offer) return;

    const initialMessages = [
      {
        id: 1,
        sender: 'system',
        text: `🔒 Anonymous In-Train Chat active. Mobile numbers and identity are 100% masked for privacy. Coordination strictly under Railways Act 1989 Section 53.`,
        time: 'Just now'
      },
      {
        id: 2,
        sender: 'partner',
        senderName: partnerName,
        text: `Namaste! I am on Train ${offer.train_number}, Coach ${partnerCoach} (Berth ${partnerBerth}). I am looking for a ${wantedBerth} Berth. Are you on the same coach?`,
        time: '1 min ago'
      }
    ];

    setMessages(initialMessages);
  }, [isOpen, offer?.id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  if (!isOpen || !offer) return null;

  const handleSend = (textToSend = inputText) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      senderName: currentUser.name || 'You',
      text: trimmed,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');

    // Simulate smart co-passenger reply after 1 second
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      let replyText = `Great! I am at my berth now. Please generate the TTE Swap Pass so we can show it when the TTE inspects our coach.`;
      
      if (trimmed.toLowerCase().includes('gate') || trimmed.toLowerCase().includes('reach')) {
        replyText = `Understood! I will meet you near the coach gate in 2 minutes.`;
      } else if (trimmed.toLowerCase().includes('tte')) {
        replyText = `Thanks for the heads-up about TTE. My digital swap pass is ready on my phone screen.`;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'partner',
          senderName: partnerName,
          text: replyText,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, 1200);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="In-Train Passenger Chat" maxWidth="max-w-md">
      <div className="flex flex-col h-[520px] -mx-4 -my-4 sm:-mx-6 sm:-my-6 bg-slate-50">
        
        {/* Top Header Card */}
        <div className="p-3.5 bg-gradient-to-r from-sky-600 to-blue-700 text-white flex items-center justify-between shadow-sm shrink-0">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center font-bold text-sm">
              <User className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-xs tracking-tight">{partnerName}</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              </div>
              <span className="text-[10px] text-sky-100 flex items-center space-x-1">
                <Train className="w-3 h-3 inline" />
                <span>Train {offer.train_number} • Coach {partnerCoach} ({partnerBerth} Berth)</span>
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-1 text-[10px] bg-white/10 px-2 py-1 rounded-lg">
            <Lock className="w-3 h-3 text-sky-200" />
            <span className="font-semibold text-sky-100">Masked P2P</span>
          </div>
        </div>

        {/* Message Thread Body */}
        <div className="flex-1 p-3.5 overflow-y-auto space-y-3">
          {messages.map((m) => {
            if (m.sender === 'system') {
              return (
                <div key={m.id} className="p-2 rounded-xl bg-amber-50 border border-amber-200/80 text-[10px] text-amber-900 flex items-start space-x-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                  <span>{m.text}</span>
                </div>
              );
            }

            const isMe = m.sender === 'user';

            return (
              <div key={m.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                <span className="text-[9px] font-bold text-slate-400 mb-0.5 px-1">
                  {isMe ? 'You' : m.senderName} • {m.time}
                </span>
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs font-medium shadow-2xs leading-relaxed ${
                    isMe
                      ? 'bg-[#0284c7] text-white rounded-br-xs'
                      : 'bg-white text-slate-800 border border-slate-200/80 rounded-bl-xs'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="flex items-center space-x-1 text-slate-400 text-xs px-2 py-1 italic">
              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
              <span className="text-[10px] ml-1">{partnerName} is typing...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Response Chips (Indian Railways Co-Travel Presets) */}
        <div className="px-3 py-2 bg-white border-t border-slate-100 flex items-center space-x-1.5 overflow-x-auto no-scrollbar shrink-0">
          {quickChips.map((chip, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSend(chip)}
              className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-sky-50 hover:text-sky-700 text-slate-600 text-[10px] font-semibold whitespace-nowrap transition border border-slate-200/60 cursor-pointer shrink-0"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Chat Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-3 bg-white border-t border-slate-200/80 flex items-center space-x-2 shrink-0"
        >
          <input
            type="text"
            placeholder="Type message to co-passenger..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-xs outline-none focus:border-sky-500 font-medium transition"
          />
          <button
            type="submit"
            disabled={!inputText.trim()}
            className="p-2.5 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white disabled:opacity-40 transition shadow-xs cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>
    </Modal>
  );
}
