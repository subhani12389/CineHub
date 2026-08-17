import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { Search, X, Users, Clapperboard, Briefcase } from 'lucide-react';
export const GlobalSearchModal = ({ isOpen, onClose }) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState({
        users: [],
        posts: [],
        projects: [],
        opportunities: []
    });
    const [loading, setLoading] = useState(false);
    useEffect(() => {
        if (!query.trim()) {
            setResults({ users: [], posts: [], projects: [], opportunities: [] });
            return;
        }
        const timer = setTimeout(async () => {
            setLoading(true);
            try {
                const res = await apiRequest(`/search?q=${encodeURIComponent(query)}`);
                if (res.success && res.results) {
                    setResults(res.results);
                }
            }
            catch (err) {
                console.error('Search error:', err);
            }
            finally {
                setLoading(false);
            }
        }, 300);
        return () => clearTimeout(timer);
    }, [query]);
    if (!isOpen)
        return null;
    return (_jsx("div", { className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-start justify-center pt-16 px-4 animate-in fade-in", children: _jsxs("div", { className: "w-full max-w-3xl bg-card border border-cardBorder rounded-2xl shadow-2xl overflow-hidden", children: [_jsxs("div", { className: "flex items-center px-4 py-3 border-b border-cardBorder gap-3", children: [_jsx(Search, { className: "w-5 h-5 text-gold-400" }), _jsx("input", { type: "text", value: query, onChange: (e) => setQuery(e.target.value), placeholder: "Search directors, DOPs, scripts, casting calls, hashtags...", className: "flex-1 bg-transparent text-white text-sm focus:outline-none placeholder-gray-500 font-sans", autoFocus: true }), _jsx("button", { onClick: onClose, className: "p-1 text-gray-400 hover:text-white rounded-lg", children: _jsx(X, { className: "w-5 h-5" }) })] }), _jsxs("div", { className: "max-h-[60vh] overflow-y-auto p-4 space-y-6", children: [loading && _jsx("p", { className: "text-center text-xs text-gold-400 py-4", children: "Searching CineHub network..." }), !loading && !query && (_jsx("div", { className: "text-center py-8 text-gray-500 text-xs", children: "Type keywords to search across professionals, projects, casting calls, and posts." })), !loading && query && (_jsxs(_Fragment, { children: [results.users.length > 0 && (_jsxs("div", { children: [_jsxs("h4", { className: "text-xs font-bold text-gold-400 uppercase tracking-wider mb-3 flex items-center gap-2", children: [_jsx(Users, { className: "w-4 h-4" }), " Cinema Professionals (", results.users.length, ")"] }), _jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2", children: results.users.map((u) => (_jsxs(Link, { to: `/profile/${u.profile?.username || u.id}`, onClick: onClose, className: "flex items-center gap-3 p-2.5 rounded-xl bg-cardHover border border-cardBorder/50 hover:border-gold-500/40 transition-all", children: [_jsx("img", { src: u.profile?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100', alt: u.profile?.fullName, className: "w-10 h-10 rounded-full object-cover border border-gold-500/40" }), _jsxs("div", { className: "min-w-0 flex-1", children: [_jsx("p", { className: "text-xs font-bold text-white truncate", children: u.profile?.fullName || u.email }), _jsx("p", { className: "text-[11px] text-gold-400/90", children: u.profile?.primaryRole || 'Professional' })] })] }, u.id))) })] })), results.projects.length > 0 && (_jsxs("div", { children: [_jsxs("h4", { className: "text-xs font-bold text-gold-400 uppercase tracking-wider mb-3 flex items-center gap-2", children: [_jsx(Clapperboard, { className: "w-4 h-4" }), " Film Projects (", results.projects.length, ")"] }), _jsx("div", { className: "space-y-2", children: results.projects.map((p) => (_jsxs(Link, { to: `/playground?project=${p.id}`, onClick: onClose, className: "block p-3 rounded-xl bg-cardHover border border-cardBorder/50 hover:border-gold-500/40 transition-all", children: [_jsxs("div", { className: "flex justify-between items-start", children: [_jsx("h5", { className: "text-xs font-bold text-white", children: p.title }), _jsx("span", { className: "text-[10px] px-2 py-0.5 rounded bg-gold-500/20 text-gold-300 font-semibold", children: p.genre })] }), _jsx("p", { className: "text-[11px] text-gray-400 mt-1 line-clamp-1", children: p.logline })] }, p.id))) })] })), results.opportunities.length > 0 && (_jsxs("div", { children: [_jsxs("h4", { className: "text-xs font-bold text-gold-400 uppercase tracking-wider mb-3 flex items-center gap-2", children: [_jsx(Briefcase, { className: "w-4 h-4" }), " Open Opportunities (", results.opportunities.length, ")"] }), _jsx("div", { className: "space-y-2", children: results.opportunities.map((o) => (_jsxs(Link, { to: "/recruitment", onClick: onClose, className: "block p-3 rounded-xl bg-cardHover border border-cardBorder/50 hover:border-gold-500/40 transition-all", children: [_jsx("h5", { className: "text-xs font-bold text-white", children: o.title }), _jsxs("p", { className: "text-[11px] text-gold-400 mt-0.5 font-medium", children: [o.roleRequired, " \u2022 ", o.location] })] }, o.id))) })] }))] }))] })] }) }));
};
