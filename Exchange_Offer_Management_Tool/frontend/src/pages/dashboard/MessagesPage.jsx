import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MessageSquare, Send, Paperclip, User, Clock, CheckCheck, Compass, Ban } from 'lucide-react';
import api from '../../api/axios';
import { useSelector } from 'react-redux';
import { notify } from '../../utils/notify';

export default function MessagesPage() {
  const { user } = useSelector((state) => state.auth);
  const [searchParams] = useSearchParams();

  const [conversations, setConversations] = useState([]);
  const [activeConv, setActiveConv] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);

  const messagesEndRef = useRef(null);

  const fetchConversations = async () => {
    try {
      const res = await api.get('/conversations');
      const convList = res.data.data || [];
      setConversations(convList);

      const targetId = searchParams.get('c');
      if (targetId) {
        const found = convList.find(c => String(c.id) === String(targetId));
        if (found) selectConversation(found);
      } else if (convList.length > 0 && !activeConv) {
        selectConversation(convList[0]);
      }
    } catch (err) {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  const selectConversation = async (conv) => {
    setActiveConv(conv);
    try {
      const res = await api.get(`/conversations/${conv.id}/messages`);
      setMessages(res.data.messages || []);
      scrollToBottom();
    } catch (err) {
      // ignore
    }
  };

  useEffect(() => {
    fetchConversations();
  }, [searchParams]);

  useEffect(() => {
    if (!activeConv?.id) return undefined;
    const poll = setInterval(() => {
      api.get(`/conversations/${activeConv.id}/messages`)
        .then((res) => setMessages(res.data.messages || []))
        .catch(() => { });
    }, 10000);
    return () => clearInterval(poll);
  }, [activeConv?.id]);

  const scrollToBottom = () => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeConv) return;

    setSending(true);
    try {
      const res = await api.post(`/conversations/${activeConv.id}/messages`, {
        message_text: newMessage,
      });
      setMessages([...messages, res.data.data]);
      setNewMessage('');
      scrollToBottom();
    } catch (err) {
      notify.error('Failed to send message.');
    } finally {
      setSending(false);
    }
  };

  const getOtherParticipant = (conv) => {
    return conv.participants?.find(p => p.id !== user?.id) || { name: 'Member' };
  };

  const handleBlockUser = async () => {
    const other = getOtherParticipant(activeConv);
    if (!other?.id) return;
    if (!window.confirm(`Are you sure you want to block ${other.name}? They will no longer be able to message you.`)) return;
    try {
      await api.post(`/users/${other.id}/block`);
      notify.success(`${other.name} has been blocked.`);
    } catch (err) {
      notify.error('Failed to block user.');
    }
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col bg-white rounded-3xl border border-sky-100 card-shadow overflow-hidden">
      
      {/* Top Header */}
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
        <div className="flex items-center space-x-2.5">
          <MessageSquare className="w-5 h-5 text-sky-600" />
          <h1 className="text-base font-extrabold text-slate-800 tracking-tight">
            Private Messaging & Coordination
          </h1>
        </div>
        <span className="text-xs text-slate-400">
          End-to-End Secure
        </span>
      </div>

      <div className="flex-1 flex overflow-hidden">
        
        {/* Left Column: Conversation List */}
        <div className="w-full sm:w-80 border-r border-slate-100 flex flex-col bg-slate-50/30">
          <div className="p-3 border-b border-slate-100">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Active Conversations ({conversations.length})
            </span>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
            {conversations.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-400">
                No conversations yet. When an enquiry or berth swap is accepted, chats appear here.
              </div>
            ) : (
              conversations.map((conv) => {
                const other = getOtherParticipant(conv);
                const isSelected = activeConv?.id === conv.id;
                return (
                  <button
                    key={conv.id}
                    onClick={() => selectConversation(conv)}
                    className={`w-full text-left p-4 flex items-start space-x-3 transition-colors ${
                      isSelected ? 'bg-sky-50/80 border-l-4 border-blue-600' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-sky-500 to-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                      {other.name?.charAt(0) || 'U'}
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="font-extrabold text-xs text-slate-800 truncate">
                          {other.name}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {conv.last_message_at ? new Date(conv.last_message_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 truncate">
                        {conv.latest_message?.message_text || 'Start chatting...'}
                      </p>
                      {conv.listing && (
                        <span className="text-[9px] font-semibold text-sky-700 bg-sky-50 px-1.5 py-0.5 rounded block truncate mt-1">
                          Stay: {conv.listing.title}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Column: Chat Stream */}
        <div className="flex-1 flex flex-col bg-white">
          {activeConv ? (
            <>
              {/* Chat Header */}
              <div className="px-6 py-3 border-b border-slate-100 flex items-center justify-between bg-white">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center">
                    {getOtherParticipant(activeConv).name?.charAt(0) || 'U'}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm text-slate-800">
                      {getOtherParticipant(activeConv).name}
                    </h3>
                    <span className="text-[10px] text-emerald-600 font-semibold block">
                      Active Discussion
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  {activeConv.listing && (
                    <a
                      href={`/listings/${activeConv.listing.id}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-bold text-sky-600 hover:text-blue-700 truncate max-w-xs"
                    >
                      View Listing &rarr;
                    </a>
                  )}

                  <button
                    onClick={handleBlockUser}
                    className="text-xs font-bold text-slate-400 hover:text-rose-600 flex items-center space-x-1 px-2.5 py-1 rounded-lg border border-slate-200 hover:border-rose-200 hover:bg-rose-50 transition-colors"
                    title="Block this member"
                  >
                    <Ban className="w-3.5 h-3.5" />
                    <span>Block</span>
                  </button>
                </div>
              </div>

              {/* Messages Stream */}
              <div className="flex-1 p-6 overflow-y-auto space-y-3 bg-slate-50/20">
                {messages.map((m) => {
                  const isMe = m.sender_id === user?.id;
                  return (
                    <div
                      key={m.id}
                      className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-md px-4 py-2.5 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-sm ${
                          isMe
                            ? 'bg-blue-600 text-white rounded-br-xs'
                            : 'bg-white text-slate-800 border border-slate-100 rounded-bl-xs'
                        }`}
                      >
                        {m.message_text}
                      </div>
                      <span className="text-[10px] text-slate-400 mt-1 flex items-center space-x-1">
                        <span>{new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        {isMe && <CheckCheck className="w-3 h-3 text-sky-500" />}
                      </span>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              {/* Chat Input */}
              <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-100 flex items-center space-x-2 bg-white">
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 text-xs sm:text-sm outline-none"
                />
                <button
                  type="submit"
                  disabled={sending || !newMessage.trim()}
                  className="p-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 text-white shadow-md shadow-sky-500/20 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-slate-400 space-y-2">
              <MessageSquare className="w-12 h-12 text-slate-200" />
              <p className="text-sm font-semibold">Select a conversation to start chatting</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
