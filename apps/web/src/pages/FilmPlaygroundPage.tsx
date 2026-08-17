import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { apiRequest } from '../api/client';
import {
  Clapperboard,
  Plus,
  ShieldCheck,
  Users,
  Film,
  DollarSign,
  MapPin,
  Calendar,
  Layers,
  AlertTriangle,
  CheckCircle2,
  Lock,
  ChevronRight
} from 'lucide-react';

export const FilmPlaygroundPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialProjectId = searchParams.get('project');

  const [projects, setProjects] = useState<any[]>([]);
  const [activeProject, setActiveProject] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'STORY' | 'CAST' | 'CREW' | 'EQUIPMENT' | 'LOCATIONS' | 'BUDGET' | 'SCHEDULE'>('OVERVIEW');
  const [loading, setLoading] = useState(true);

  // New Project Form State
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [title, setTitle] = useState('');
  const [logline, setLogline] = useState('');
  const [synopsis, setSynopsis] = useState('');
  const [genre, setGenre] = useState('Thriller');
  const [language, setLanguage] = useState('Telugu');
  const [privacy, setPrivacy] = useState('PUBLIC');
  const [creating, setCreating] = useState(false);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const res = await apiRequest('/projects');
      if (res.success && res.projects) {
        setProjects(res.projects);
        if (initialProjectId) {
          const found = res.projects.find((p: any) => p.id === initialProjectId);
          setActiveProject(found || res.projects[0]);
        } else if (res.projects.length > 0) {
          setActiveProject(res.projects[0]);
        }
      }
    } catch (err) {
      console.error('Projects fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, [initialProjectId]);

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);

    try {
      const res = await apiRequest('/projects', {
        method: 'POST',
        body: JSON.stringify({
          title,
          logline,
          synopsis,
          genre,
          language,
          privacy
        })
      });

      if (res.success && res.project) {
        setShowCreateModal(false);
        setTitle('');
        setLogline('');
        setSynopsis('');
        fetchProjects();
      }
    } catch (err: any) {
      alert(err.message || 'Failed to create project');
    } finally {
      setCreating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gold-400 text-xs font-semibold animate-pulse">
        Loading Film Playground Workspaces...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Playground Workspace Header */}
      <div className="glass-card rounded-2xl p-6 border border-cardBorder mb-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-gold-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Clapperboard className="w-4 h-4" /> Production Command Center
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Film Playground Workspace</h1>
            <p className="text-xs text-gray-400 mt-1 max-w-xl">
              Turn your movie idea into a structured production blueprint.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Project Switcher */}
            <select
              value={activeProject?.id || ''}
              onChange={(e) => {
                const found = projects.find(p => p.id === e.target.value);
                if (found) setActiveProject(found);
              }}
              className="bg-background border border-cardBorder rounded-xl px-4 py-2.5 text-xs font-bold text-gold-400 focus:outline-none focus:border-gold-500/50"
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id} className="bg-card text-white">
                  🎬 {p.title}
                </option>
              ))}
            </select>

            <button
              onClick={() => setShowCreateModal(true)}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-gold-400 to-yellow-500 text-black font-bold text-xs flex items-center gap-1.5 shadow-md hover:from-yellow-400 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Create Project</span>
            </button>
          </div>
        </div>
      </div>

      {activeProject ? (
        <div>
          {/* Project Health & Completion Banner */}
          <div className="glass-card rounded-2xl p-6 border border-cardBorder mb-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <div className="flex items-center gap-3">
                  <h2 className="text-xl font-extrabold text-white">{activeProject.title}</h2>
                  {activeProject.privacy === 'PRIVATE' && (
                    <span className="flex items-center gap-1 text-[10px] px-2.5 py-0.5 rounded-full bg-red-500/20 text-red-400 border border-red-500/30 font-bold">
                      <Lock className="w-3 h-3" /> Confidential Script Mode
                    </span>
                  )}
                </div>
                <p className="text-xs text-gold-400 font-medium mt-1">{activeProject.genre} • {activeProject.format} • {activeProject.language}</p>
                <p className="text-xs text-gray-300 font-sans mt-2 max-w-2xl">{activeProject.logline}</p>
              </div>

              {/* Completion Metrics */}
              <div className="bg-background border border-cardBorder p-4 rounded-xl text-center min-w-[200px]">
                <span className="text-2xl font-extrabold text-gold-400">{activeProject.completionScore?.total || 75}%</span>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Blueprint Completion</p>

                {/* Health Indicators */}
                <div className="flex justify-center gap-2 mt-3 pt-3 border-t border-cardBorder text-[10px] font-bold">
                  <span className="flex items-center gap-1 text-emerald-400"><CheckCircle2 className="w-3 h-3" /> Story</span>
                  <span className="flex items-center gap-1 text-yellow-400"><AlertTriangle className="w-3 h-3" /> Cast</span>
                  <span className="flex items-center gap-1 text-red-400"><AlertTriangle className="w-3 h-3" /> Crew</span>
                </div>
              </div>
            </div>

            {/* Sub-Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pt-6 border-t border-cardBorder mt-6 scrollbar-none">
              {[
                { key: 'OVERVIEW', label: 'Blueprint Overview' },
                { key: 'STORY', label: 'Story & Screenplay' },
                { key: 'CAST', label: 'Cast Blueprint' },
                { key: 'CREW', label: 'Crew Blueprint' },
                { key: 'EQUIPMENT', label: 'Equipment Plan' },
                { key: 'LOCATIONS', label: 'Location Planning' },
                { key: 'BUDGET', label: 'Budget Planning' },
                { key: 'SCHEDULE', label: 'Production Schedule' },
              ].map((t) => (
                <button
                  key={t.key}
                  onClick={() => setActiveTab(t.key as any)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    activeTab === t.key
                      ? 'bg-gold-500/20 text-gold-400 border border-gold-500/40'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === 'OVERVIEW' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Progress Breakdown Bars */}
              <div className="glass-card p-6 rounded-2xl border border-cardBorder space-y-4">
                <h3 className="text-sm font-bold text-white mb-2">Blueprint Completion Progress</h3>
                {Object.entries(activeProject.completionScore || {}).map(([key, val]: any) => {
                  if (key === 'total') return null;
                  return (
                    <div key={key}>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span className="text-gray-300 capitalize">{key}</span>
                        <span className="text-gold-400">{val}%</span>
                      </div>
                      <div className="w-full h-2 bg-background rounded-full overflow-hidden border border-cardBorder">
                        <div
                          className="h-full bg-gradient-to-r from-gold-500 to-yellow-400 rounded-full"
                          style={{ width: `${val}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Direct Recruitment Shortcuts */}
              <div className="glass-card p-6 rounded-2xl border border-cardBorder flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white mb-2">Quick Talent Sourcing</h3>
                  <p className="text-xs text-gray-400 mb-6 font-sans">
                    Instantly query CineHub Recruitment matching system for open character roles and crew slots.
                  </p>
                </div>
                <div className="space-y-3">
                  <Link
                    to="/recruitment?view=talent"
                    className="w-full py-3 bg-gradient-to-r from-gold-400 to-yellow-500 text-black font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow"
                  >
                    <Users className="w-4 h-4" />
                    <span>Find Actors for Cast Blueprint</span>
                  </Link>

                  <Link
                    to="/recruitment?view=talent"
                    className="w-full py-3 bg-cardHover border border-cardBorder hover:border-gold-500/40 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2"
                  >
                    <Film className="w-4 h-4 text-gold-400" />
                    <span>Find Technical Crew</span>
                  </Link>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'STORY' && (
            <div className="glass-card p-6 rounded-2xl border border-cardBorder">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-cardBorder">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-gold-400" /> Screenplay & Story Analysis
                </h3>
                <span className="text-[10px] text-gray-400 font-mono">Confidential Audit Protected</span>
              </div>
              <p className="text-xs text-gray-300 font-sans leading-relaxed whitespace-pre-line bg-background p-4 rounded-xl border border-cardBorder font-mono">
                {activeProject.synopsis}
              </p>
            </div>
          )}

          {activeTab === 'CAST' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-sm font-bold text-white">Character Roles</h3>
                <Link to="/recruitment" className="text-xs font-bold text-gold-400 hover:underline flex items-center gap-1">
                  <span>Find Actors</span> <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
              {activeProject.castBlueprint && activeProject.castBlueprint.map((c: any) => (
                <div key={c.id} className="glass-card p-4 rounded-2xl border border-cardBorder flex justify-between items-center">
                  <div>
                    <h4 className="text-xs font-bold text-white">{c.characterName}</h4>
                    <p className="text-[11px] text-gold-400">{c.roleType} • Age {c.ageRange}</p>
                    <p className="text-xs text-gray-400 font-sans mt-1">{c.description}</p>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-xl font-bold uppercase ${
                    c.status === 'CONFIRMED' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-gold-500/20 text-gold-400'
                  }`}>
                    {c.status}
                  </span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'CREW' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-sm font-bold text-white">Department HODs & Crew</h3>
                <Link to="/recruitment" className="text-xs font-bold text-gold-400 hover:underline flex items-center gap-1">
                  <span>Find Crew</span> <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
              {activeProject.crewBlueprint && activeProject.crewBlueprint.map((cr: any) => (
                <div key={cr.id} className="glass-card p-4 rounded-2xl border border-cardBorder flex justify-between items-center">
                  <div>
                    <h4 className="text-xs font-bold text-white">{cr.role}</h4>
                    <p className="text-[11px] text-gold-400">{cr.crewName || 'Searching...'}</p>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-xl font-bold uppercase ${
                    cr.status === 'CONFIRMED' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                  }`}>
                    {cr.status}
                  </span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'BUDGET' && (
            <div className="glass-card p-6 rounded-2xl border border-cardBorder">
              <h3 className="text-sm font-bold text-white mb-4">Budget Breakdown & Variance</h3>
              <div className="space-y-3">
                {activeProject.budgetItems && activeProject.budgetItems.map((b: any) => (
                  <div key={b.id} className="flex items-center justify-between p-3 rounded-xl bg-cardHover border border-cardBorder/60 text-xs">
                    <div>
                      <h4 className="font-bold text-white">{b.category}</h4>
                      <p className="text-[11px] text-gray-400">{b.description}</p>
                    </div>
                    <div className="text-right font-mono">
                      <span className="text-gold-400 font-bold">Est: ₹{(b.estimatedCost / 100000).toFixed(1)}L</span>
                      <span className="text-emerald-400 font-bold ml-3">Act: ₹{(b.actualCost / 100000).toFixed(1)}L</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <p className="text-xs text-gray-500 text-center py-12">No active projects found. Click "Create Project" to get started.</p>
      )}

      {/* Create Project Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-xl bg-card border border-cardBorder rounded-2xl p-6 relative">
            <h3 className="text-base font-bold text-white mb-4">Create New Film Blueprint</h3>

            <form onSubmit={handleCreateProject} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1">Project Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Untitled Thriller"
                  className="w-full bg-background border border-cardBorder rounded-xl p-3 text-xs text-white focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1">Logline</label>
                <textarea
                  value={logline}
                  onChange={(e) => setLogline(e.target.value)}
                  rows={2}
                  placeholder="Core 1-sentence hook of your story..."
                  className="w-full bg-background border border-cardBorder rounded-xl p-3 text-xs text-white focus:outline-none font-sans"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1">Synopsis</label>
                <textarea
                  value={synopsis}
                  onChange={(e) => setSynopsis(e.target.value)}
                  rows={4}
                  placeholder="Detailed narrative summary..."
                  className="w-full bg-background border border-cardBorder rounded-xl p-3 text-xs text-white focus:outline-none font-sans"
                  required
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-cardBorder">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-xl text-xs text-gray-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="px-6 py-2 rounded-xl bg-gradient-to-r from-gold-400 to-yellow-500 text-black font-bold text-xs shadow-md"
                >
                  {creating ? 'Creating...' : 'Initialize Film Blueprint'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
