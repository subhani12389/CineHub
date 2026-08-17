import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import { MessageSquare, Send, Paperclip, CheckCheck, Users } from 'lucide-react';

export const MessagingPage: React.FC = () => {
  const { user } = useAuth();
  const { socket } = useSocket();
  const [searchParams] = useSearchParams();
  const targetUserId = searchParams.get('user');

  const [conversations, setConversations] = useState<any[]>([]);
  const [activeConv, setActiveConv] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchConversations = async () => {
    try {
      const res = await apiRequest('/messaging/conversations');
      if (res.success && res.conversations) {
        setConversations(res.conversations);
        if (res.conversations.length > 0 && !activeConv) {
          setActiveConv(res.conversations[0]);
        }
      }
    } catch (err) {
      console.error('Conversations error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConversations();
  }, []);

  useEffect(() => {
    if (!activeConv) return;
    const fetchMessages = async () => {
      try {
        const res = await apiRequest(`/messaging/conversations/${activeConv.id}/messages`);
        if (res.success && res.messages) {
          setMessages(res.messages);
        }
      } catch (err) {
        console.error('Messages error:', err);
      }
    };

    fetchMessages();

    if (socket) {
      socket.emit('join_room', activeConv.id);
      socket.on('new_message', (msg: any) => {
        if (msg.conversationId === activeConv.id) {
          setMessages(prev => [...prev, msg]);
        }
      });
    }

    return () => {
      if (socket) socket.off('new_message');
    };
  }, [activeConv, socket]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    try {
      const res = await apiRequest('/messaging/messages', {
        method: 'POST',
        body: JSON.stringify({
          conversationId: activeConv?.id,
          receiverId: targetUserId,
          content: inputText
        })
      });

      if (res.success && res.message) {
        setMessages(prev => [...prev, res.message]);
        if (socket) {
          socket.emit('send_message', res.message);
        }
        setInputText('');
      }
    } catch (err) {
      console.error('Send error:', err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="glass-card rounded-2xl border border-cardBorder h-[75vh] flex overflow-hidden shadow-2xl">
        {/* Sidebar Conversations List */}
        <div className="w-80 border-r border-cardBorder flex flex-col bg-card/60">
          <div className="p-4 border-b border-cardBorder flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-gold-400" /> Messages
            </h3>
          </div>

          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {conversations.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveConv(c)}
                className={`w-full text-left p-3 rounded-xl transition-all ${
                  activeConv?.id === c.id
                    ? 'bg-gold-500/20 border border-gold-500/40 text-white'
                    : 'hover:bg-cardHover text-gray-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gold-500/20 flex items-center justify-center text-gold-400 font-bold text-xs">
                    {c.title ? c.title[0] : 'C'}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs font-bold truncate text-white">{c.title || c.members?.[0]?.fullName || 'Conversation'}</h4>
                    <p className="text-[11px] text-gray-400 truncate">{c.lastMessage?.content || 'No messages'}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-background/50">
          {activeConv ? (
            <>
              <div className="p-4 border-b border-cardBorder flex items-center justify-between bg-card/80">
                <h3 className="text-sm font-bold text-white">{activeConv.title || activeConv.members?.[0]?.fullName || 'Direct Chat'}</h3>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.map((m) => {
                  const isMine = m.senderId === user?.id;
                  return (
                    <div key={m.id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-xs sm:max-w-md p-3 rounded-2xl text-xs font-sans ${
                        isMine ? 'bg-gold-500 text-black font-semibold rounded-br-none' : 'bg-cardHover border border-cardBorder text-gray-100 rounded-bl-none'
                      }`}>
                        <p>{m.content}</p>
                        <span className={`text-[9px] block text-right mt-1 ${isMine ? 'text-black/70' : 'text-gray-400'}`}>
                          {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <form onSubmit={handleSend} className="p-3 border-t border-cardBorder flex gap-2 bg-card">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 bg-background border border-cardBorder rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-black font-bold text-xs flex items-center justify-center transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-xs text-gray-500">
              Select a conversation to start messaging.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
