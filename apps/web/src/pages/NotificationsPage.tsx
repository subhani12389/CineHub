import React, { useState, useEffect } from 'react';
import { apiRequest } from '../api/client';
import { Bell, Check, Heart, MessageSquare, UserPlus, Briefcase } from 'lucide-react';

export const NotificationsPage: React.FC = () => {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = async () => {
    try {
      const res = await apiRequest('/notifications');
      if (res.success && res.notifications) {
        setNotifications(res.notifications);
      }
    } catch (err) {
      console.error('Notifications fetch error:', err);
    } finally {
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
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
          <Bell className="w-6 h-6 text-gold-400" /> Notifications Stream
        </h1>
        <button
          onClick={handleMarkAllRead}
          className="text-xs font-semibold text-gold-400 hover:underline flex items-center gap-1"
        >
          <Check className="w-4 h-4" /> Mark all read
        </button>
      </div>

      {loading ? (
        <div className="text-center py-12 text-gold-400 text-xs font-semibold animate-pulse">
          Loading notifications...
        </div>
      ) : notifications.length > 0 ? (
        <div className="space-y-3">
          {notifications.map((n) => (
            <div key={n.id} className={`glass-card p-4 rounded-xl border border-cardBorder flex items-center justify-between ${!n.isRead ? 'border-gold-500/40 bg-gold-500/5' : ''}`}>
              <div>
                <h4 className="text-xs font-bold text-white">{n.title}</h4>
                <p className="text-xs text-gray-300 font-sans mt-0.5">{n.message}</p>
                <span className="text-[10px] text-gray-500 mt-1 block">{new Date(n.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-card p-12 rounded-2xl border border-cardBorder text-center text-gray-500 text-xs">
          No notifications yet.
        </div>
      )}
    </div>
  );
};
