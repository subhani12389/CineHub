import React, { useState, useEffect } from 'react';
import { PostCard } from '../components/PostCard';
import { CreatePostModal } from '../components/CreatePostModal';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import {
  Film,
  Plus,
  Flame,
  UserCheck,
  Sparkles,
  Clapperboard,
  Users,
  ChevronRight,
  TrendingUp
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'FOR_YOU' | 'FOLLOWING' | 'TRENDING'>('FOR_YOU');
  const [posts, setPosts] = useState<any[]>([]);
  const [recommendedUsers, setRecommendedUsers] = useState<any[]>([]);
  const [recommendedProjects, setRecommendedProjects] = useState<any[]>([]);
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
    } catch (err) {
      console.error('Feed error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeed();
  }, [activeTab]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left / Main Social Feed */}
        <main className="lg:col-span-8">
          {/* Post Creator Bar */}
          <div className="glass-card p-4 rounded-2xl border border-cardBorder mb-6 shadow-lg flex items-center gap-3">
            <img
              src={user?.profile?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
              alt="Avatar"
              className="w-10 h-10 rounded-full object-cover border border-gold-500/50"
            />
            <button
              onClick={() => setCreateModalOpen(true)}
              className="flex-1 bg-background hover:bg-cardHover border border-cardBorder text-left text-xs text-gray-400 px-4 py-3 rounded-xl transition-all flex items-center justify-between"
            >
              <span>Share behind-the-scenes footage, casting updates, or project milestones...</span>
              <Plus className="w-4 h-4 text-gold-400" />
            </button>
          </div>

          {/* Feed Filter Tabs */}
          <div className="flex items-center gap-2 mb-6 border-b border-cardBorder pb-3">
            <button
              onClick={() => setActiveTab('FOR_YOU')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'FOR_YOU'
                  ? 'bg-gold-500/20 text-gold-400 border border-gold-500/40'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>For You</span>
            </button>

            <button
              onClick={() => setActiveTab('FOLLOWING')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'FOLLOWING'
                  ? 'bg-gold-500/20 text-gold-400 border border-gold-500/40'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>Following</span>
            </button>

            <button
              onClick={() => setActiveTab('TRENDING')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'TRENDING'
                  ? 'bg-gold-500/20 text-gold-400 border border-gold-500/40'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Flame className="w-4 h-4" />
              <span>Trending Reel</span>
            </button>
          </div>

          {/* Feed Stream */}
          {loading ? (
            <div className="text-center py-12 text-gold-400 text-xs font-semibold animate-pulse">
              Loading CineHub Social Feed...
            </div>
          ) : posts.length > 0 ? (
            <div>
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="glass-card rounded-2xl p-8 text-center text-gray-400 text-xs border border-cardBorder">
              <Film className="w-8 h-8 text-gold-500 mx-auto mb-2 opacity-50" />
              <p>No social updates in this feed yet.</p>
            </div>
          )}
        </main>

        {/* Right Sidebar Widgets */}
        <aside className="lg:col-span-4 space-y-6">
          {/* AI Studio Banner */}
          <div className="bg-gradient-to-br from-gold-500/20 via-card to-card border border-gold-500/30 rounded-2xl p-5 shadow-xl">
            <div className="flex items-center gap-2 text-gold-400 text-xs font-bold mb-2">
              <Sparkles className="w-4 h-4" />
              <span>CineHub AI Studio</span>
            </div>
            <h3 className="text-sm font-bold text-white mb-1">Estimate Production Budget</h3>
            <p className="text-xs text-gray-400 mb-4">Run guided story, cast & location calculations grounded in historical city rates.</p>
            <Link
              to="/ai-studio"
              className="w-full py-2 bg-gradient-to-r from-gold-400 to-yellow-500 hover:from-yellow-400 hover:to-gold-500 text-black font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all shadow"
            >
              <span>Launch AI Studio</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Recommended People */}
          <div className="glass-card p-5 rounded-2xl border border-cardBorder">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4 flex items-center justify-between">
              <span>Featured Filmmakers</span>
              <Users className="w-4 h-4 text-gold-400" />
            </h3>
            <div className="space-y-3">
              {recommendedUsers.map((u: any) => (
                <div key={u.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={u.profile?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                      alt={u.profile?.fullName}
                      className="w-9 h-9 rounded-full object-cover border border-gold-500/40"
                    />
                    <div className="min-w-0">
                      <Link
                        to={`/profile/${u.profile?.username || u.id}`}
                        className="text-xs font-bold text-white hover:text-gold-400 transition-colors truncate block"
                      >
                        {u.profile?.fullName || u.email}
                      </Link>
                      <p className="text-[11px] text-gold-400/90">{u.profile?.primaryRole || 'Professional'}</p>
                    </div>
                  </div>
                  <Link
                    to={`/profile/${u.profile?.username || u.id}`}
                    className="px-2.5 py-1 rounded-lg bg-cardHover border border-cardBorder hover:border-gold-500/40 text-[11px] font-semibold text-gray-300 hover:text-white"
                  >
                    View
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Active Film Projects */}
          <div className="glass-card p-5 rounded-2xl border border-cardBorder">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4 flex items-center justify-between">
              <span>Film Playground Projects</span>
              <Clapperboard className="w-4 h-4 text-gold-400" />
            </h3>
            <div className="space-y-3">
              {recommendedProjects.map((p: any) => (
                <Link
                  key={p.id}
                  to={`/playground?project=${p.id}`}
                  className="block p-3 rounded-xl bg-cardHover border border-cardBorder/60 hover:border-gold-500/40 transition-all"
                >
                  <div className="flex justify-between items-start">
                    <h4 className="text-xs font-bold text-white">{p.title}</h4>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-gold-500/20 text-gold-300 font-semibold">{p.genre}</span>
                  </div>
                  <p className="text-[11px] text-gray-400 mt-1 line-clamp-1">{p.logline}</p>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Modal */}
      <CreatePostModal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onCreated={fetchFeed}
      />
    </div>
  );
};
