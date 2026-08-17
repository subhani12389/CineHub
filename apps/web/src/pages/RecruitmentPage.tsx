import React, { useState, useEffect } from 'react';
import { apiRequest } from '../api/client';
import { ALL_ROLES, GENRES, LANGUAGES, EXPERIENCE_LEVELS } from '@cinehub/shared';
import {
  Users,
  Search,
  Filter,
  Briefcase,
  MapPin,
  CheckCircle2,
  Sparkles,
  ChevronRight,
  Send,
  SlidersHorizontal,
  X
} from 'lucide-react';

export const RecruitmentPage: React.FC = () => {
  const [activeView, setActiveView] = useState<'TALENT' | 'OPPORTUNITIES' | 'MY_APPLICATIONS'>('TALENT');

  // Filters
  const [roleFilter, setRoleFilter] = useState('');
  const [locationFilter, setLocationFilter] = useState('Hyderabad');
  const [experienceFilter, setExperienceFilter] = useState('');
  const [genreFilter, setGenreFilter] = useState('');
  const [languageFilter, setLanguageFilter] = useState('');

  const [talent, setTalent] = useState<any[]>([]);
  const [opportunities, setOpportunities] = useState<any[]>([]);
  const [myApplications, setMyApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Apply Modal state
  const [selectedOpp, setSelectedOpp] = useState<any>(null);
  const [coverMessage, setCoverMessage] = useState('');
  const [expectedRemuneration, setExpectedRemuneration] = useState('');
  const [submittingApp, setSubmittingApp] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeView === 'TALENT') {
        const query = new URLSearchParams();
        if (roleFilter) query.append('role', roleFilter);
        if (locationFilter) query.append('city', locationFilter);
        if (experienceFilter) query.append('experience', experienceFilter);
        if (genreFilter) query.append('genre', genreFilter);
        if (languageFilter) query.append('language', languageFilter);

        const res = await apiRequest(`/recruitment/talent?${query.toString()}`);
        if (res.success) {
          setTalent(res.talent || []);
        }
      } else if (activeView === 'OPPORTUNITIES') {
        const query = new URLSearchParams();
        if (roleFilter) query.append('role', roleFilter);
        if (locationFilter) query.append('location', locationFilter);

        const res = await apiRequest(`/recruitment/opportunities?${query.toString()}`);
        if (res.success) {
          setOpportunities(res.opportunities || []);
        }
      } else {
        const res = await apiRequest('/recruitment/my-applications');
        if (res.success) {
          setMyApplications(res.applications || []);
        }
      }
    } catch (err) {
      console.error('Recruitment fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [activeView, roleFilter, locationFilter, experienceFilter, genreFilter, languageFilter]);

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOpp) return;
    setSubmittingApp(true);

    try {
      const res = await apiRequest(`/recruitment/opportunities/${selectedOpp.id}/apply`, {
        method: 'POST',
        body: JSON.stringify({
          coverMessage,
          expectedRemuneration
        })
      });

      if (res.success) {
        setSelectedOpp(null);
        setCoverMessage('');
        setExpectedRemuneration('');
        alert('Application submitted successfully!');
      }
    } catch (err: any) {
      alert(err.message || 'Failed to submit application');
    } finally {
      setSubmittingApp(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Banner */}
      <div className="glass-card rounded-2xl p-6 border border-cardBorder mb-8 relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-gold-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Users className="w-4 h-4" /> Professional Cinema Marketplace
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Recruitment & Casting Marketplace</h1>
            <p className="text-xs text-gray-400 mt-1 max-w-xl">
              Discover directors, DOPs, editors, actors, and production crew ranked by CineHub Match Score.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-background p-1.5 rounded-xl border border-cardBorder">
            <button
              onClick={() => setActiveView('TALENT')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeView === 'TALENT'
                  ? 'bg-gold-500 text-black shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Talent Discovery
            </button>
            <button
              onClick={() => setActiveView('OPPORTUNITIES')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeView === 'OPPORTUNITIES'
                  ? 'bg-gold-500 text-black shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Open Opportunities
            </button>
            <button
              onClick={() => setActiveView('MY_APPLICATIONS')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeView === 'MY_APPLICATIONS'
                  ? 'bg-gold-500 text-black shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              My Applications
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Advanced Filters Sidebar */}
        <aside className="lg:col-span-3 space-y-6">
          <div className="glass-card p-5 rounded-2xl border border-cardBorder">
            <div className="flex items-center justify-between pb-3 border-b border-cardBorder mb-4">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-gold-400" /> Advanced Filters
              </h3>
              <button
                onClick={() => {
                  setRoleFilter('');
                  setLocationFilter('');
                  setExperienceFilter('');
                  setGenreFilter('');
                  setLanguageFilter('');
                }}
                className="text-[10px] text-gold-400 hover:underline font-semibold"
              >
                Reset All
              </button>
            </div>

            <div className="space-y-4">
              {/* Role Dropdown */}
              <div>
                <label className="block text-[11px] font-semibold text-gray-400 mb-1">Cinema Role</label>
                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  className="w-full bg-background border border-cardBorder rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500/50"
                >
                  <option value="">All 28+ Cinema Roles</option>
                  {ALL_ROLES.map((r) => (
                    <option key={r} value={r} className="bg-card text-white">{r}</option>
                  ))}
                </select>
              </div>

              {/* Location Input */}
              <div>
                <label className="block text-[11px] font-semibold text-gray-400 mb-1">Location / City</label>
                <input
                  type="text"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  placeholder="Hyderabad, Mumbai, Chennai"
                  className="w-full bg-background border border-cardBorder rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500/50"
                />
              </div>

              {/* Experience Level */}
              <div>
                <label className="block text-[11px] font-semibold text-gray-400 mb-1">Experience Level</label>
                <select
                  value={experienceFilter}
                  onChange={(e) => setExperienceFilter(e.target.value)}
                  className="w-full bg-background border border-cardBorder rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500/50"
                >
                  <option value="">Any Experience</option>
                  {EXPERIENCE_LEVELS.map((exp) => (
                    <option key={exp} value={exp} className="bg-card text-white">{exp}</option>
                  ))}
                </select>
              </div>

              {/* Language */}
              <div>
                <label className="block text-[11px] font-semibold text-gray-400 mb-1">Language</label>
                <select
                  value={languageFilter}
                  onChange={(e) => setLanguageFilter(e.target.value)}
                  className="w-full bg-background border border-cardBorder rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500/50"
                >
                  <option value="">All Languages</option>
                  {LANGUAGES.map((l) => (
                    <option key={l} value={l} className="bg-card text-white">{l}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </aside>

        {/* Content Results */}
        <main className="lg:col-span-9">
          {loading ? (
            <div className="text-center py-12 text-gold-400 text-xs font-semibold animate-pulse">
              Querying CineHub Recruitment Database...
            </div>
          ) : activeView === 'TALENT' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {talent.map((t: any) => (
                <div key={t.id} className="glass-card p-5 rounded-2xl border border-cardBorder glass-card-hover flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={t.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                          alt={t.fullName}
                          className="w-12 h-12 rounded-full object-cover border-2 border-gold-500/50"
                        />
                        <div>
                          <div className="flex items-center gap-1">
                            <h3 className="text-sm font-bold text-white">{t.fullName}</h3>
                            {t.isVerified && <CheckCircle2 className="w-3.5 h-3.5 text-gold-400 fill-gold-400/20" />}
                          </div>
                          <p className="text-xs text-gold-400 font-semibold">{t.primaryRole}</p>
                          <p className="text-[11px] text-gray-400">{t.city}, {t.country} • {t.yearsOfExperience} Yrs Exp</p>
                        </div>
                      </div>

                      {/* CineHub Match Score Badge */}
                      <div className="text-right bg-gold-500/10 border border-gold-500/30 px-2.5 py-1 rounded-xl">
                        <span className="text-xs font-extrabold text-gold-400">{t.matchScore}%</span>
                        <p className="text-[9px] text-gold-400/80 font-bold uppercase tracking-wider">Match Score</p>
                      </div>
                    </div>

                    <p className="text-xs text-gray-300 line-clamp-2 font-sans mb-3">{t.bio || 'Professional filmmaker ready for collaborative projects.'}</p>

                    {/* Skills pills */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {JSON.parse(t.skills || '[]').slice(0, 3).map((sk: string) => (
                        <span key={sk} className="text-[10px] px-2 py-0.5 rounded-md bg-cardHover border border-cardBorder text-gray-300">
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-cardBorder flex gap-2">
                    <a
                      href={`/profile/${t.username || t.id}`}
                      className="flex-1 py-2 rounded-xl bg-cardHover border border-cardBorder hover:border-gold-500/40 text-center text-xs font-semibold text-gray-200 hover:text-white"
                    >
                      View Profile
                    </a>
                    <a
                      href={`/messages?user=${t.userId}`}
                      className="flex-1 py-2 rounded-xl bg-gradient-to-r from-gold-400 to-yellow-500 text-black font-bold text-xs text-center shadow"
                    >
                      Invite / Message
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : activeView === 'OPPORTUNITIES' ? (
            <div className="space-y-4">
              {opportunities.map((opp: any) => (
                <div key={opp.id} className="glass-card p-6 rounded-2xl border border-cardBorder flex flex-col md:flex-row justify-between gap-4">
                  <div className="space-y-2 max-w-xl">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-gold-500/20 text-gold-300 font-bold uppercase tracking-wider">
                        {opp.roleRequired}
                      </span>
                      <span className="text-xs text-gray-400">• {opp.location}</span>
                    </div>

                    <h3 className="text-base font-bold text-white">{opp.title}</h3>
                    <p className="text-xs text-gray-300 font-sans line-clamp-2">{opp.description}</p>
                    <p className="text-xs text-gold-400 font-medium">
                      Budget: ₹{(opp.budgetMin / 100000).toFixed(1)}L - ₹{(opp.budgetMax / 100000).toFixed(1)}L INR
                    </p>
                  </div>

                  <div className="flex md:flex-col items-center justify-between md:justify-center gap-3 border-t md:border-t-0 md:border-l border-cardBorder pt-3 md:pt-0 md:pl-6">
                    <button
                      onClick={() => setSelectedOpp(opp)}
                      className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-gold-400 to-yellow-500 text-black font-bold text-xs shadow-md hover:from-yellow-400 hover:to-gold-500 transition-all"
                    >
                      Apply Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* My Applications Pipeline */
            <div className="space-y-4">
              {myApplications.map((app: any) => (
                <div key={app.id} className="glass-card p-5 rounded-2xl border border-cardBorder flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white">{app.opportunityTitle || 'Film Opportunity'}</h4>
                    <p className="text-xs text-gray-400 mt-0.5">Applied on {new Date(app.createdAt).toLocaleDateString()}</p>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-xl font-bold uppercase tracking-wider ${
                    app.status === 'SHORTLISTED' ? 'bg-gold-500/20 text-gold-400 border border-gold-500/40' : 'bg-cardHover text-gray-400'
                  }`}>
                    Pipeline Stage: {app.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Application Modal */}
      {selectedOpp && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-card border border-cardBorder rounded-2xl p-6 relative">
            <div className="flex justify-between items-center pb-4 border-b border-cardBorder mb-4">
              <div>
                <h3 className="text-base font-bold text-white">Apply for Role</h3>
                <p className="text-xs text-gold-400 font-semibold">{selectedOpp.title}</p>
              </div>
              <button onClick={() => setSelectedOpp(null)} className="p-1 text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleApplySubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1">Expected Remuneration</label>
                <input
                  type="text"
                  value={expectedRemuneration}
                  onChange={(e) => setExpectedRemuneration(e.target.value)}
                  placeholder="e.g. ₹6.5 Lakhs for 30 shooting days"
                  className="w-full bg-background border border-cardBorder rounded-xl p-3 text-xs text-white focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1">Cover Message / Pitch</label>
                <textarea
                  value={coverMessage}
                  onChange={(e) => setCoverMessage(e.target.value)}
                  rows={4}
                  placeholder="Introduce yourself, your relevant past works, and why you are the ideal fit for this film project..."
                  className="w-full bg-background border border-cardBorder rounded-xl p-3 text-xs text-white focus:outline-none font-sans"
                  required
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-cardBorder">
                <button
                  type="button"
                  onClick={() => setSelectedOpp(null)}
                  className="px-4 py-2 rounded-xl text-xs text-gray-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingApp}
                  className="px-6 py-2 rounded-xl bg-gradient-to-r from-gold-400 to-yellow-500 text-black font-bold text-xs shadow-md"
                >
                  {submittingApp ? 'Submitting...' : 'Submit Application'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
