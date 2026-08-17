import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { Search, X, Users, Film, Clapperboard, Briefcase } from 'lucide-react';

export const GlobalSearchModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<{ users: any[]; posts: any[]; projects: any[]; opportunities: any[] }>({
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
      } catch (err) {
        console.error('Search error:', err);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-start justify-center pt-16 px-4 animate-in fade-in">
      <div className="w-full max-w-3xl bg-card border border-cardBorder rounded-2xl shadow-2xl overflow-hidden">
        {/* Search Input Header */}
        <div className="flex items-center px-4 py-3 border-b border-cardBorder gap-3">
          <Search className="w-5 h-5 text-gold-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search directors, DOPs, scripts, casting calls, hashtags..."
            className="flex-1 bg-transparent text-white text-sm focus:outline-none placeholder-gray-500 font-sans"
            autoFocus
          />
          <button onClick={onClose} className="p-1 text-gray-400 hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Stream */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-6">
          {loading && <p className="text-center text-xs text-gold-400 py-4">Searching CineHub network...</p>}

          {!loading && !query && (
            <div className="text-center py-8 text-gray-500 text-xs">
              Type keywords to search across professionals, projects, casting calls, and posts.
            </div>
          )}

          {!loading && query && (
            <>
              {/* Users / Professionals */}
              {results.users.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-gold-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Users className="w-4 h-4" /> Cinema Professionals ({results.users.length})
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {results.users.map((u: any) => (
                      <Link
                        key={u.id}
                        to={`/profile/${u.profile?.username || u.id}`}
                        onClick={onClose}
                        className="flex items-center gap-3 p-2.5 rounded-xl bg-cardHover border border-cardBorder/50 hover:border-gold-500/40 transition-all"
                      >
                        <img
                          src={u.profile?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                          alt={u.profile?.fullName}
                          className="w-10 h-10 rounded-full object-cover border border-gold-500/40"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-white truncate">{u.profile?.fullName || u.email}</p>
                          <p className="text-[11px] text-gold-400/90">{u.profile?.primaryRole || 'Professional'}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Projects */}
              {results.projects.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-gold-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Clapperboard className="w-4 h-4" /> Film Projects ({results.projects.length})
                  </h4>
                  <div className="space-y-2">
                    {results.projects.map((p: any) => (
                      <Link
                        key={p.id}
                        to={`/playground?project=${p.id}`}
                        onClick={onClose}
                        className="block p-3 rounded-xl bg-cardHover border border-cardBorder/50 hover:border-gold-500/40 transition-all"
                      >
                        <div className="flex justify-between items-start">
                          <h5 className="text-xs font-bold text-white">{p.title}</h5>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-gold-500/20 text-gold-300 font-semibold">{p.genre}</span>
                        </div>
                        <p className="text-[11px] text-gray-400 mt-1 line-clamp-1">{p.logline}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Opportunities */}
              {results.opportunities.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-gold-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Briefcase className="w-4 h-4" /> Open Opportunities ({results.opportunities.length})
                  </h4>
                  <div className="space-y-2">
                    {results.opportunities.map((o: any) => (
                      <Link
                        key={o.id}
                        to="/recruitment"
                        onClick={onClose}
                        className="block p-3 rounded-xl bg-cardHover border border-cardBorder/50 hover:border-gold-500/40 transition-all"
                      >
                        <h5 className="text-xs font-bold text-white">{o.title}</h5>
                        <p className="text-[11px] text-gold-400 mt-0.5 font-medium">{o.roleRequired} • {o.location}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
