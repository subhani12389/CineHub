import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { PostCard } from '../components/PostCard';
import {
  Film,
  MapPin,
  CheckCircle2,
  UserPlus,
  MessageSquare,
  Award,
  Briefcase,
  Layers,
  Star,
  Globe,
  Calendar,
  ExternalLink
} from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { username } = useParams<{ username: string }>();
  const { user: currentUser } = useAuth();

  const [profile, setProfile] = useState<any>(null);
  const [userPosts, setUserPosts] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'POSTS' | 'PORTFOLIO' | 'PROJECTS' | 'CREDITS' | 'EXPERIENCE' | 'SKILLS' | 'ABOUT'>('POSTS');
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      try {
        const targetUsername = username || currentUser?.profile?.username;
        if (!targetUsername) return;

        const res = await apiRequest(`/users/profile/${targetUsername}`);
        if (res.success && res.profile) {
          setProfile(res.profile);
          setIsFollowing(res.isFollowing || false);
        }

        const postsRes = await apiRequest(`/posts?authorId=${res.profile?.userId}`);
        if (postsRes.success) {
          setUserPosts(postsRes.posts || []);
        }
      } catch (err) {
        console.error('Profile fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [username, currentUser]);

  const handleFollow = async () => {
    if (!profile) return;
    try {
      const res = await apiRequest(`/users/${profile.userId}/follow`, { method: 'POST' });
      if (res.success) {
        setIsFollowing(res.following);
        setProfile((prev: any) => ({
          ...prev,
          followersCount: res.following ? prev.followersCount + 1 : prev.followersCount - 1
        }));
      }
    } catch (err) {
      console.error('Follow error:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gold-400 text-xs font-semibold animate-pulse">
        Loading Cinema Profile...
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center text-gray-400 text-xs">
        Profile not found.
      </div>
    );
  }

  const isSelf = currentUser?.id === profile.userId;

  return (
    <div className="min-h-screen bg-background text-white">
      {/* Cover & Profile Banner */}
      <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-card border-b border-cardBorder">
        <img
          src={profile.coverUrl || 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1600'}
          alt="Cover"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative -mt-20 z-10 pb-12">
        {/* Header Info Box */}
        <div className="glass-card rounded-2xl p-6 border border-cardBorder shadow-2xl mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <div className="flex flex-col sm:flex-row items-center sm:items-end gap-5">
              <img
                src={profile.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200'}
                alt={profile.fullName}
                className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl object-cover border-4 border-card shadow-2xl -mt-14"
              />
              <div className="text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-white">{profile.fullName}</h1>
                  {profile.isVerified && (
                    <CheckCircle2 className="w-5 h-5 text-gold-400 fill-gold-400/20" />
                  )}
                </div>
                <p className="text-xs text-gold-400 font-bold mt-0.5">{profile.primaryRole}</p>
                <div className="flex items-center justify-center sm:justify-start gap-3 text-xs text-gray-400 mt-2">
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-gold-400" /> {profile.city}, {profile.country}</span>
                  <span>•</span>
                  <span>{profile.yearsOfExperience} Yrs Exp</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            {!isSelf && (
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={handleFollow}
                  className={`flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                    isFollowing
                      ? 'bg-cardHover border border-cardBorder text-gray-300'
                      : 'bg-gradient-to-r from-gold-400 to-yellow-500 text-black shadow-md'
                  }`}
                >
                  <UserPlus className="w-4 h-4" />
                  <span>{isFollowing ? 'Following' : 'Follow'}</span>
                </button>

                <Link
                  to={`/messages?user=${profile.userId}`}
                  className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-xs font-bold bg-cardHover border border-cardBorder hover:border-gold-500/40 text-white flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-gold-400" />
                  <span>Message</span>
                </Link>
              </div>
            )}
          </div>

          {/* Stats Ribbon */}
          <div className="flex items-center gap-8 mt-6 pt-6 border-t border-cardBorder text-xs text-gray-300">
            <div>
              <span className="font-extrabold text-white text-base mr-1">{profile.followersCount || 0}</span>
              <span className="text-gray-400">Followers</span>
            </div>
            <div>
              <span className="font-extrabold text-white text-base mr-1">{profile.followingCount || 0}</span>
              <span className="text-gray-400">Following</span>
            </div>
            <div>
              <span className="font-extrabold text-white text-base mr-1">{profile.connectionsCount || 0}</span>
              <span className="text-gray-400">Connections</span>
            </div>
          </div>
        </div>

        {/* Profile Tabs Navigation */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-cardBorder mb-6 scrollbar-none">
          {[
            { key: 'POSTS', label: 'Social Posts' },
            { key: 'PORTFOLIO', label: 'Portfolio Works' },
            { key: 'CREDITS', label: 'Cinema Credits' },
            { key: 'EXPERIENCE', label: 'Experience' },
            { key: 'SKILLS', label: 'Skills & Endorsements' },
            { key: 'ABOUT', label: 'About' },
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

        {/* Tab Content */}
        {activeTab === 'POSTS' && (
          <div className="max-w-3xl">
            {userPosts.length > 0 ? (
              userPosts.map((post) => <PostCard key={post.id} post={post} />)
            ) : (
              <p className="text-xs text-gray-500 py-8">No social posts published yet.</p>
            )}
          </div>
        )}

        {activeTab === 'PORTFOLIO' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {profile.portfolioItems && profile.portfolioItems.length > 0 ? (
              profile.portfolioItems.map((item: any) => (
                <div key={item.id} className="glass-card rounded-2xl p-5 border border-cardBorder">
                  {item.thumbnail && (
                    <img src={item.thumbnail} alt={item.title} className="w-full h-48 object-cover rounded-xl mb-4" />
                  )}
                  <h3 className="text-base font-bold text-white">{item.title} ({item.year})</h3>
                  <p className="text-xs text-gold-400 font-medium mb-2">{item.userRole} • {item.genre}</p>
                  <p className="text-xs text-gray-300 font-sans mb-4">{item.description}</p>
                  {item.awards && JSON.parse(item.awards || '[]').length > 0 && (
                    <div className="flex items-center gap-1.5 text-xs text-yellow-300 font-semibold bg-gold-500/10 p-2 rounded-lg">
                      <Award className="w-4 h-4 text-gold-400" />
                      <span>{JSON.parse(item.awards)[0]}</span>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <p className="text-xs text-gray-500 py-8">No portfolio items added yet.</p>
            )}
          </div>
        )}

        {activeTab === 'CREDITS' && (
          <div className="glass-card rounded-2xl p-6 border border-cardBorder space-y-4">
            <h3 className="text-sm font-bold text-white mb-4">Interconnected Cinema Credits Graph</h3>
            {profile.credits && profile.credits.length > 0 ? (
              profile.credits.map((c: any) => (
                <div key={c.id} className="flex items-center justify-between p-3 rounded-xl bg-cardHover border border-cardBorder/60">
                  <div>
                    <h4 className="text-xs font-bold text-white">{c.projectTitle} ({c.year})</h4>
                    <p className="text-[11px] text-gold-400 font-medium">{c.role} • {c.format}</p>
                  </div>
                  {c.verified && (
                    <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold">
                      Verified Credit
                    </span>
                  )}
                </div>
              ))
            ) : (
              <p className="text-xs text-gray-500 py-4">No verified cinema credits listed.</p>
            )}
          </div>
        )}

        {activeTab === 'EXPERIENCE' && (
          <div className="glass-card rounded-2xl p-6 border border-cardBorder space-y-4">
            {profile.experiences && profile.experiences.length > 0 ? (
              profile.experiences.map((exp: any) => (
                <div key={exp.id} className="p-4 rounded-xl bg-cardHover border border-cardBorder/60">
                  <h4 className="text-xs font-bold text-white">{exp.role}</h4>
                  <p className="text-[11px] text-gold-400 font-medium">{exp.company} • {exp.startDate} - {exp.endDate || 'Present'}</p>
                  <p className="text-xs text-gray-300 font-sans mt-2">{exp.description}</p>
                </div>
              ))
            ) : (
              <p className="text-xs text-gray-500 py-4">No formal experience records added.</p>
            )}
          </div>
        )}

        {activeTab === 'SKILLS' && (
          <div className="glass-card rounded-2xl p-6 border border-cardBorder">
            <h3 className="text-sm font-bold text-white mb-4">Verified Technical Skills</h3>
            <div className="flex flex-wrap gap-2">
              {JSON.parse(profile.skills || '[]').map((sk: string) => (
                <span key={sk} className="px-3 py-1.5 rounded-xl bg-gold-500/15 border border-gold-500/30 text-gold-300 text-xs font-semibold">
                  {sk}
                </span>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'ABOUT' && (
          <div className="glass-card rounded-2xl p-6 border border-cardBorder space-y-4 text-xs font-sans">
            <div>
              <h4 className="font-bold text-white mb-1">Biography</h4>
              <p className="text-gray-300 leading-relaxed">{profile.bio || 'No bio provided.'}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-cardBorder">
              <div>
                <span className="text-gray-400 block font-semibold">Based In:</span>
                <span className="text-white font-bold">{profile.city}, {profile.country}</span>
              </div>
              <div>
                <span className="text-gray-400 block font-semibold">Availability:</span>
                <span className="text-gold-400 font-bold">{profile.availability}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
