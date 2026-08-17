import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState, useEffect } from 'react';
import { apiRequest } from '../api/client';
import { Bell, Check } from 'lucide-react';
export const NotificationsPage = () => {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const fetchNotifications = async () => {
        try {
            const res = await apiRequest('/notifications');
            if (res.success && res.notifications) {
                setNotifications(res.notifications);
            }
        }
        catch (err) {
            console.error('Notifications fetch error:', err);
        }
        finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchNotifications();
    }, []);
    const handleMarkAllRead = async () => {
        try {
            await apiRequest('/notifications/all/read', { method: 'PATCH' });
            fetchNotifications();
        }
        catch (err) {
            console.error(err);
        }
    };
    return (_jsxs("div", { className: "max-w-4xl mx-auto px-4 py-8", children: [_jsxs("div", { className: "flex justify-between items-center mb-6", children: [_jsxs("h1", { className: "text-2xl font-extrabold text-white flex items-center gap-2", children: [_jsx(Bell, { className: "w-6 h-6 text-gold-400" }), " Notifications Stream"] }), _jsxs("button", { onClick: handleMarkAllRead, className: "text-xs font-semibold text-gold-400 hover:underline flex items-center gap-1", children: [_jsx(Check, { className: "w-4 h-4" }), " Mark all read"] })] }), loading ? (_jsx("div", { className: "text-center py-12 text-gold-400 text-xs font-semibold animate-pulse", children: "Loading notifications..." })) : notifications.length > 0 ? (_jsx("div", { className: "space-y-3", children: notifications.map((n) => (_jsx("div", { className: `glass-card p-4 rounded-xl border border-cardBorder flex items-center justify-between ${!n.isRead ? 'border-gold-500/40 bg-gold-500/5' : ''}`, children: _jsxs("div", { children: [_jsx("h4", { className: "text-xs font-bold text-white", children: n.title }), _jsx("p", { className: "text-xs text-gray-300 font-sans mt-0.5", children: n.message }), _jsx("span", { className: "text-[10px] text-gray-500 mt-1 block", children: new Date(n.createdAt).toLocaleDateString() })] }) }, n.id))) })) : (_jsx("div", { className: "glass-card p-12 rounded-2xl border border-cardBorder text-center text-gray-500 text-xs", children: "No notifications yet." }))] }));
};
