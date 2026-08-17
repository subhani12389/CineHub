import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState, useEffect } from 'react';
import { apiRequest } from '../api/client';
import { Shield } from 'lucide-react';
export const AdminDashboardPage = () => {
    const [stats, setStats] = useState(null);
    const [reports, setReports] = useState([]);
    const [verifications, setVerifications] = useState([]);
    const [auditLogs, setAuditLogs] = useState([]);
    const [locationCosts, setLocationCosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeSubTab, setActiveSubTab] = useState('REPORTS');
    const fetchAdminData = async () => {
        setLoading(true);
        try {
            const statsRes = await apiRequest('/admin/stats');
            if (statsRes.success)
                setStats(statsRes.stats);
            const repRes = await apiRequest('/admin/reports');
            if (repRes.success)
                setReports(repRes.reports || []);
            const verRes = await apiRequest('/admin/verifications');
            if (verRes.success)
                setVerifications(verRes.verifications || []);
            const auditRes = await apiRequest('/admin/audit-logs');
            if (auditRes.success)
                setAuditLogs(auditRes.logs || []);
            const costRes = await apiRequest('/admin/location-costs');
            if (costRes.success)
                setLocationCosts(costRes.costs || []);
        }
        catch (err) {
            console.error('Admin fetch error:', err);
        }
        finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchAdminData();
    }, []);
    return (_jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8", children: [_jsxs("div", { className: "glass-card rounded-2xl p-6 border border-cardBorder mb-8", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx("div", { className: "w-10 h-10 rounded-xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center", children: _jsx(Shield, { className: "w-6 h-6 text-gold-400" }) }), _jsxs("div", { children: [_jsx("h1", { className: "text-2xl font-extrabold text-white", children: "Admin Control & Moderation Center" }), _jsx("p", { className: "text-xs text-gold-400 font-medium", children: "Platform Operations, Content Safety & Verified Cost Data" })] })] }), stats && (_jsxs("div", { className: "grid grid-cols-2 md:grid-cols-6 gap-4 mt-6 pt-6 border-t border-cardBorder text-center", children: [_jsxs("div", { className: "bg-background p-3 rounded-xl border border-cardBorder", children: [_jsx("span", { className: "text-xl font-extrabold text-white", children: stats.usersCount }), _jsx("p", { className: "text-[10px] text-gray-400 uppercase font-bold", children: "Users" })] }), _jsxs("div", { className: "bg-background p-3 rounded-xl border border-cardBorder", children: [_jsx("span", { className: "text-xl font-extrabold text-white", children: stats.postsCount }), _jsx("p", { className: "text-[10px] text-gray-400 uppercase font-bold", children: "Posts" })] }), _jsxs("div", { className: "bg-background p-3 rounded-xl border border-cardBorder", children: [_jsx("span", { className: "text-xl font-extrabold text-white", children: stats.projectsCount }), _jsx("p", { className: "text-[10px] text-gray-400 uppercase font-bold", children: "Projects" })] }), _jsxs("div", { className: "bg-background p-3 rounded-xl border border-cardBorder", children: [_jsx("span", { className: "text-xl font-extrabold text-white", children: stats.opportunitiesCount }), _jsx("p", { className: "text-[10px] text-gray-400 uppercase font-bold", children: "Open Jobs" })] }), _jsxs("div", { className: "bg-background p-3 rounded-xl border border-cardBorder", children: [_jsx("span", { className: "text-xl font-extrabold text-gold-400", children: stats.pendingReports }), _jsx("p", { className: "text-[10px] text-gray-400 uppercase font-bold", children: "Reports" })] }), _jsxs("div", { className: "bg-background p-3 rounded-xl border border-cardBorder", children: [_jsx("span", { className: "text-xl font-extrabold text-gold-400", children: stats.pendingVerifications }), _jsx("p", { className: "text-[10px] text-gray-400 uppercase font-bold", children: "Verifications" })] })] }))] }), _jsxs("div", { className: "flex items-center gap-2 mb-6 border-b border-cardBorder pb-3", children: [_jsxs("button", { onClick: () => setActiveSubTab('REPORTS'), className: `px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeSubTab === 'REPORTS' ? 'bg-gold-500 text-black shadow' : 'text-gray-400 hover:text-white'}`, children: ["Reports Queue (", reports.length, ")"] }), _jsxs("button", { onClick: () => setActiveSubTab('VERIFICATIONS'), className: `px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeSubTab === 'VERIFICATIONS' ? 'bg-gold-500 text-black shadow' : 'text-gray-400 hover:text-white'}`, children: ["Verifications (", verifications.length, ")"] }), _jsx("button", { onClick: () => setActiveSubTab('COSTS'), className: `px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeSubTab === 'COSTS' ? 'bg-gold-500 text-black shadow' : 'text-gray-400 hover:text-white'}`, children: "Historical Location Cost Data" }), _jsx("button", { onClick: () => setActiveSubTab('AUDIT'), className: `px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeSubTab === 'AUDIT' ? 'bg-gold-500 text-black shadow' : 'text-gray-400 hover:text-white'}`, children: "Screenplay Audit Logs" })] }), activeSubTab === 'REPORTS' && (_jsx("div", { className: "space-y-3", children: reports.map((r) => (_jsxs("div", { className: "glass-card p-4 rounded-xl border border-cardBorder flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("span", { className: "text-[10px] px-2 py-0.5 rounded bg-red-500/20 text-red-400 font-bold uppercase", children: r.targetType }), _jsxs("h4", { className: "text-xs font-bold text-white mt-1", children: ["Reason: ", r.reason] }), _jsx("p", { className: "text-xs text-gray-400 font-sans", children: r.details || 'No additional details' })] }), _jsx("span", { className: "text-xs font-bold text-gold-400 uppercase", children: r.status })] }, r.id))) })), activeSubTab === 'COSTS' && (_jsxs("div", { className: "glass-card p-6 rounded-2xl border border-cardBorder space-y-4", children: [_jsx("h3", { className: "text-sm font-bold text-white mb-4", children: "Verified City Location Rates" }), _jsx("div", { className: "space-y-2", children: locationCosts.map((c) => (_jsxs("div", { className: "flex justify-between items-center p-3 rounded-xl bg-cardHover border border-cardBorder/60 text-xs", children: [_jsxs("div", { children: [_jsxs("h4", { className: "font-bold text-white", children: [c.itemName, " (", c.city, ")"] }), _jsx("p", { className: "text-[11px] text-gold-400", children: c.category })] }), _jsxs("span", { className: "font-mono text-gold-400 font-bold", children: ["\u20B9", c.averageDailyCost, "/day"] })] }, c.id))) })] })), activeSubTab === 'AUDIT' && (_jsxs("div", { className: "glass-card p-6 rounded-2xl border border-cardBorder", children: [_jsx("h3", { className: "text-sm font-bold text-white mb-4", children: "Confidential Screenplay & Data Access Logs" }), _jsx("div", { className: "space-y-2", children: auditLogs.map((log) => (_jsxs("div", { className: "flex justify-between items-center p-3 rounded-xl bg-cardHover border border-cardBorder/60 text-xs font-mono", children: [_jsxs("div", { children: [_jsxs("span", { className: "text-gold-400 font-bold mr-2", children: ["[", log.action, "]"] }), _jsx("span", { className: "text-gray-300", children: log.details })] }), _jsx("span", { className: "text-[10px] text-gray-500", children: new Date(log.createdAt).toLocaleString() })] }, log.id))) })] }))] }));
};
