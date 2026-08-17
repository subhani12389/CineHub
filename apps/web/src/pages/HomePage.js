import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState, useEffect } from 'react';
import { PostCard } from '../components/PostCard';
import { CreatePostModal } from '../components/CreatePostModal';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Film, Plus, Flame, UserCheck, Sparkles, Clapperboard, Users, ChevronRight } from 'lucide-react';
export const HomePage = () => {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('FOR_YOU');
    const [posts, setPosts] = useState([]);
    const [recommendedUsers, setRecommendedUsers] = useState([]);
    const [recommendedProjects, setRecommendedProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [createModalOpen, setCreateModalOpen] = useState(false);
    const fetchFeed = async () => {
        setLoading(true);
        try {
            const feedRes = await apiRequest(`/posts?feed=${activeTab.toLowerCase()}`);
            if (feedRes.success) {
                setPosts(feedRes.posts || []);
            }
            const userRes = await apiRequest('/users');
            if (userRes.success) {
                setRecommendedUsers((userRes.users || []).slice(0, 4));
            }
            const projRes = await apiRequest('/projects');
            if (projRes.success) {
                setRecommendedProjects((projRes.projects || []).slice(0, 3));
            }
        }
        catch (err) {
            console.error('Feed error:', err);
        }
        finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchFeed();
    }, [activeTab]);
    return (_jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8", children: [_jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-8", children: [_jsxs("main", { className: "lg:col-span-8", children: [_jsxs("div", { className: "glass-card p-4 rounded-2xl border border-cardBorder mb-6 shadow-lg flex items-center gap-3", children: [_jsx("img", { src: user?.profile?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100', alt: "Avatar", className: "w-10 h-10 rounded-full object-cover border border-gold-500/50" }), _jsxs("button", { onClick: () => setCreateModalOpen(true), className: "flex-1 bg-background hover:bg-cardHover border border-cardBorder text-left text-xs text-gray-400 px-4 py-3 rounded-xl transition-all flex items-center justify-between", children: [_jsx("span", { children: "Share behind-the-scenes footage, casting updates, or project milestones..." }), _jsx(Plus, { className: "w-4 h-4 text-gold-400" })] })] }), _jsxs("div", { className: "flex items-center gap-2 mb-6 border-b border-cardBorder pb-3", children: [_jsxs("button", { onClick: () => setActiveTab('FOR_YOU'), className: `flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'FOR_YOU'
                                            ? 'bg-gold-500/20 text-gold-400 border border-gold-500/40'
                                            : 'text-gray-400 hover:text-white'}`, children: [_jsx(Sparkles, { className: "w-4 h-4" }), _jsx("span", { children: "For You" })] }), _jsxs("button", { onClick: () => setActiveTab('FOLLOWING'), className: `flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'FOLLOWING'
                                            ? 'bg-gold-500/20 text-gold-400 border border-gold-500/40'
                                            : 'text-gray-400 hover:text-white'}`, children: [_jsx(UserCheck, { className: "w-4 h-4" }), _jsx("span", { children: "Following" })] }), _jsxs("button", { onClick: () => setActiveTab('TRENDING'), className: `flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'TRENDING'
                                            ? 'bg-gold-500/20 text-gold-400 border border-gold-500/40'
                                            : 'text-gray-400 hover:text-white'}`, children: [_jsx(Flame, { className: "w-4 h-4" }), _jsx("span", { children: "Trending Reel" })] })] }), loading ? (_jsx("div", { className: "text-center py-12 text-gold-400 text-xs font-semibold animate-pulse", children: "Loading CineHub Social Feed..." })) : posts.length > 0 ? (_jsx("div", { children: posts.map((post) => (_jsx(PostCard, { post: post }, post.id))) })) : (_jsxs("div", { className: "glass-card rounded-2xl p-8 text-center text-gray-400 text-xs border border-cardBorder", children: [_jsx(Film, { className: "w-8 h-8 text-gold-500 mx-auto mb-2 opacity-50" }), _jsx("p", { children: "No social updates in this feed yet." })] }))] }), _jsxs("aside", { className: "lg:col-span-4 space-y-6", children: [_jsxs("div", { className: "bg-gradient-to-br from-gold-500/20 via-card to-card border border-gold-500/30 rounded-2xl p-5 shadow-xl", children: [_jsxs("div", { className: "flex items-center gap-2 text-gold-400 text-xs font-bold mb-2", children: [_jsx(Sparkles, { className: "w-4 h-4" }), _jsx("span", { children: "CineHub AI Studio" })] }), _jsx("h3", { className: "text-sm font-bold text-white mb-1", children: "Estimate Production Budget" }), _jsx("p", { className: "text-xs text-gray-400 mb-4", children: "Run guided story, cast & location calculations grounded in historical city rates." }), _jsxs(Link, { to: "/ai-studio", className: "w-full py-2 bg-gradient-to-r from-gold-400 to-yellow-500 hover:from-yellow-400 hover:to-gold-500 text-black font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all shadow", children: [_jsx("span", { children: "Launch AI Studio" }), _jsx(ChevronRight, { className: "w-3.5 h-3.5" })] })] }), _jsxs("div", { className: "glass-card p-5 rounded-2xl border border-cardBorder", children: [_jsxs("h3", { className: "text-xs font-bold text-white uppercase tracking-wider mb-4 flex items-center justify-between", children: [_jsx("span", { children: "Featured Filmmakers" }), _jsx(Users, { className: "w-4 h-4 text-gold-400" })] }), _jsx("div", { className: "space-y-3", children: recommendedUsers.map((u) => (_jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx("img", { src: u.profile?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100', alt: u.profile?.fullName, className: "w-9 h-9 rounded-full object-cover border border-gold-500/40" }), _jsxs("div", { className: "min-w-0", children: [_jsx(Link, { to: `/profile/${u.profile?.username || u.id}`, className: "text-xs font-bold text-white hover:text-gold-400 transition-colors truncate block", children: u.profile?.fullName || u.email }), _jsx("p", { className: "text-[11px] text-gold-400/90", children: u.profile?.primaryRole || 'Professional' })] })] }), _jsx(Link, { to: `/profile/${u.profile?.username || u.id}`, className: "px-2.5 py-1 rounded-lg bg-cardHover border border-cardBorder hover:border-gold-500/40 text-[11px] font-semibold text-gray-300 hover:text-white", children: "View" })] }, u.id))) })] }), _jsxs("div", { className: "glass-card p-5 rounded-2xl border border-cardBorder", children: [_jsxs("h3", { className: "text-xs font-bold text-white uppercase tracking-wider mb-4 flex items-center justify-between", children: [_jsx("span", { children: "Film Playground Projects" }), _jsx(Clapperboard, { className: "w-4 h-4 text-gold-400" })] }), _jsx("div", { className: "space-y-3", children: recommendedProjects.map((p) => (_jsxs(Link, { to: `/playground?project=${p.id}`, className: "block p-3 rounded-xl bg-cardHover border border-cardBorder/60 hover:border-gold-500/40 transition-all", children: [_jsxs("div", { className: "flex justify-between items-start", children: [_jsx("h4", { className: "text-xs font-bold text-white", children: p.title }), _jsx("span", { className: "text-[10px] px-1.5 py-0.5 rounded bg-gold-500/20 text-gold-300 font-semibold", children: p.genre })] }), _jsx("p", { className: "text-[11px] text-gray-400 mt-1 line-clamp-1", children: p.logline })] }, p.id))) })] })] })] }), _jsx(CreatePostModal, { isOpen: createModalOpen, onClose: () => setCreateModalOpen(false), onCreated: fetchFeed })] }));
};
