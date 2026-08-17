import React, { useState, useEffect } from 'react';
import { apiRequest } from '../api/client';
import { Shield, Users, Flag, Award, MapPin, Eye, CheckCircle, XCircle } from 'lucide-react';

export const AdminDashboardPage: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [reports, setReports] = useState<any[]>([]);
  const [verifications, setVerifications] = useState<any[]>([]);
  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  const [locationCosts, setLocationCosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeSubTab, setActiveSubTab] = useState<'REPORTS' | 'VERIFICATIONS' | 'COSTS' | 'AUDIT'>('REPORTS');

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const statsRes = await apiRequest('/admin/stats');
      if (statsRes.success) setStats(statsRes.stats);

      const repRes = await apiRequest('/admin/reports');
      if (repRes.success) setReports(repRes.reports || []);

      const verRes = await apiRequest('/admin/verifications');
      if (verRes.success) setVerifications(verRes.verifications || []);

      const auditRes = await apiRequest('/admin/audit-logs');
      if (auditRes.success) setAuditLogs(auditRes.logs || []);

      const costRes = await apiRequest('/admin/location-costs');
      if (costRes.success) setLocationCosts(costRes.costs || []);
    } catch (err) {
      console.error('Admin fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="glass-card rounded-2xl p-6 border border-cardBorder mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center">
            <Shield className="w-6 h-6 text-gold-400" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white">Admin Control & Moderation Center</h1>
            <p className="text-xs text-gold-400 font-medium">Platform Operations, Content Safety & Verified Cost Data</p>
          </div>
        </div>

        {/* Stats Grid */}
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mt-6 pt-6 border-t border-cardBorder text-center">
            <div className="bg-background p-3 rounded-xl border border-cardBorder">
              <span className="text-xl font-extrabold text-white">{stats.usersCount}</span>
              <p className="text-[10px] text-gray-400 uppercase font-bold">Users</p>
            </div>
            <div className="bg-background p-3 rounded-xl border border-cardBorder">
              <span className="text-xl font-extrabold text-white">{stats.postsCount}</span>
              <p className="text-[10px] text-gray-400 uppercase font-bold">Posts</p>
            </div>
            <div className="bg-background p-3 rounded-xl border border-cardBorder">
              <span className="text-xl font-extrabold text-white">{stats.projectsCount}</span>
              <p className="text-[10px] text-gray-400 uppercase font-bold">Projects</p>
            </div>
            <div className="bg-background p-3 rounded-xl border border-cardBorder">
              <span className="text-xl font-extrabold text-white">{stats.opportunitiesCount}</span>
              <p className="text-[10px] text-gray-400 uppercase font-bold">Open Jobs</p>
            </div>
            <div className="bg-background p-3 rounded-xl border border-cardBorder">
              <span className="text-xl font-extrabold text-gold-400">{stats.pendingReports}</span>
              <p className="text-[10px] text-gray-400 uppercase font-bold">Reports</p>
            </div>
            <div className="bg-background p-3 rounded-xl border border-cardBorder">
              <span className="text-xl font-extrabold text-gold-400">{stats.pendingVerifications}</span>
              <p className="text-[10px] text-gray-400 uppercase font-bold">Verifications</p>
            </div>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 mb-6 border-b border-cardBorder pb-3">
        <button
          onClick={() => setActiveSubTab('REPORTS')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeSubTab === 'REPORTS' ? 'bg-gold-500 text-black shadow' : 'text-gray-400 hover:text-white'
          }`}
        >
          Reports Queue ({reports.length})
        </button>

        <button
          onClick={() => setActiveSubTab('VERIFICATIONS')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeSubTab === 'VERIFICATIONS' ? 'bg-gold-500 text-black shadow' : 'text-gray-400 hover:text-white'
          }`}
        >
          Verifications ({verifications.length})
        </button>

        <button
          onClick={() => setActiveSubTab('COSTS')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeSubTab === 'COSTS' ? 'bg-gold-500 text-black shadow' : 'text-gray-400 hover:text-white'
          }`}
        >
          Historical Location Cost Data
        </button>

        <button
          onClick={() => setActiveSubTab('AUDIT')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeSubTab === 'AUDIT' ? 'bg-gold-500 text-black shadow' : 'text-gray-400 hover:text-white'
          }`}
        >
          Screenplay Audit Logs
        </button>
      </div>

      {/* Content Stream */}
      {activeSubTab === 'REPORTS' && (
        <div className="space-y-3">
          {reports.map((r) => (
            <div key={r.id} className="glass-card p-4 rounded-xl border border-cardBorder flex items-center justify-between">
              <div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-red-500/20 text-red-400 font-bold uppercase">{r.targetType}</span>
                <h4 className="text-xs font-bold text-white mt-1">Reason: {r.reason}</h4>
                <p className="text-xs text-gray-400 font-sans">{r.details || 'No additional details'}</p>
              </div>
              <span className="text-xs font-bold text-gold-400 uppercase">{r.status}</span>
            </div>
          ))}
        </div>
      )}

      {activeSubTab === 'COSTS' && (
        <div className="glass-card p-6 rounded-2xl border border-cardBorder space-y-4">
          <h3 className="text-sm font-bold text-white mb-4">Verified City Location Rates</h3>
          <div className="space-y-2">
            {locationCosts.map((c) => (
              <div key={c.id} className="flex justify-between items-center p-3 rounded-xl bg-cardHover border border-cardBorder/60 text-xs">
                <div>
                  <h4 className="font-bold text-white">{c.itemName} ({c.city})</h4>
                  <p className="text-[11px] text-gold-400">{c.category}</p>
                </div>
                <span className="font-mono text-gold-400 font-bold">₹{c.averageDailyCost}/day</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSubTab === 'AUDIT' && (
        <div className="glass-card p-6 rounded-2xl border border-cardBorder">
          <h3 className="text-sm font-bold text-white mb-4">Confidential Screenplay & Data Access Logs</h3>
          <div className="space-y-2">
            {auditLogs.map((log) => (
              <div key={log.id} className="flex justify-between items-center p-3 rounded-xl bg-cardHover border border-cardBorder/60 text-xs font-mono">
                <div>
                  <span className="text-gold-400 font-bold mr-2">[{log.action}]</span>
                  <span className="text-gray-300">{log.details}</span>
                </div>
                <span className="text-[10px] text-gray-500">{new Date(log.createdAt).toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
