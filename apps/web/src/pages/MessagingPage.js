import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import { MessageSquare, Send } from 'lucide-react';
export const MessagingPage = () => {
    const { user } = useAuth();
    const { socket } = useSocket();
    const [searchParams] = useSearchParams();
    const targetUserId = searchParams.get('user');
    const [conversations, setConversations] = useState([]);
    const [activeConv, setActiveConv] = useState(null);
    const [messages, setMessages] = useState([]);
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
        }
        catch (err) {
            console.error('Conversations error:', err);
        }
        finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchConversations();
    }, []);
    useEffect(() => {
        if (!activeConv)
            return;
        const fetchMessages = async () => {
            try {
                const res = await apiRequest(`/messaging/conversations/${activeConv.id}/messages`);
                if (res.success && res.messages) {
                    setMessages(res.messages);
                }
            }
            catch (err) {
                console.error('Messages error:', err);
            }
        };
        fetchMessages();
        if (socket) {
            socket.emit('join_room', activeConv.id);
            socket.on('new_message', (msg) => {
                if (msg.conversationId === activeConv.id) {
                    setMessages(prev => [...prev, msg]);
                }
            });
        }
        return () => {
            if (socket)
                socket.off('new_message');
        };
    }, [activeConv, socket]);
    const handleSend = async (e) => {
        e.preventDefault();
        if (!inputText.trim())
            return;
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
        }
        catch (err) {
            console.error('Send error:', err);
        }
    };
    return (_jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8", children: _jsxs("div", { className: "glass-card rounded-2xl border border-cardBorder h-[75vh] flex overflow-hidden shadow-2xl", children: [_jsxs("div", { className: "w-80 border-r border-cardBorder flex flex-col bg-card/60", children: [_jsx("div", { className: "p-4 border-b border-cardBorder flex items-center justify-between", children: _jsxs("h3", { className: "text-sm font-bold text-white flex items-center gap-2", children: [_jsx(MessageSquare, { className: "w-4 h-4 text-gold-400" }), " Messages"] }) }), _jsx("div", { className: "flex-1 overflow-y-auto p-2 space-y-1", children: conversations.map((c) => (_jsx("button", { onClick: () => setActiveConv(c), className: `w-full text-left p-3 rounded-xl transition-all ${activeConv?.id === c.id
                                    ? 'bg-gold-500/20 border border-gold-500/40 text-white'
                                    : 'hover:bg-cardHover text-gray-300'}`, children: _jsxs("div", { className: "flex items-center gap-3", children: [_jsx("div", { className: "w-9 h-9 rounded-full bg-gold-500/20 flex items-center justify-center text-gold-400 font-bold text-xs", children: c.title ? c.title[0] : 'C' }), _jsxs("div", { className: "min-w-0 flex-1", children: [_jsx("h4", { className: "text-xs font-bold truncate text-white", children: c.title || c.members?.[0]?.fullName || 'Conversation' }), _jsx("p", { className: "text-[11px] text-gray-400 truncate", children: c.lastMessage?.content || 'No messages' })] })] }) }, c.id))) })] }), _jsx("div", { className: "flex-1 flex flex-col bg-background/50", children: activeConv ? (_jsxs(_Fragment, { children: [_jsx("div", { className: "p-4 border-b border-cardBorder flex items-center justify-between bg-card/80", children: _jsx("h3", { className: "text-sm font-bold text-white", children: activeConv.title || activeConv.members?.[0]?.fullName || 'Direct Chat' }) }), _jsx("div", { className: "flex-1 overflow-y-auto p-4 space-y-3", children: messages.map((m) => {
                                    const isMine = m.senderId === user?.id;
                                    return (_jsx("div", { className: `flex ${isMine ? 'justify-end' : 'justify-start'}`, children: _jsxs("div", { className: `max-w-xs sm:max-w-md p-3 rounded-2xl text-xs font-sans ${isMine ? 'bg-gold-500 text-black font-semibold rounded-br-none' : 'bg-cardHover border border-cardBorder text-gray-100 rounded-bl-none'}`, children: [_jsx("p", { children: m.content }), _jsx("span", { className: `text-[9px] block text-right mt-1 ${isMine ? 'text-black/70' : 'text-gray-400'}`, children: new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) })] }) }, m.id));
                                }) }), _jsxs("form", { onSubmit: handleSend, className: "p-3 border-t border-cardBorder flex gap-2 bg-card", children: [_jsx("input", { type: "text", value: inputText, onChange: (e) => setInputText(e.target.value), placeholder: "Type a message...", className: "flex-1 bg-background border border-cardBorder rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none" }), _jsx("button", { type: "submit", className: "px-4 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-black font-bold text-xs flex items-center justify-center transition-colors", children: _jsx(Send, { className: "w-4 h-4" }) })] })] })) : (_jsx("div", { className: "flex-1 flex items-center justify-center text-xs text-gray-500", children: "Select a conversation to start messaging." })) })] }) }));
};
