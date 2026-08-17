import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { PostCard } from '../components/PostCard';
import { MapPin, CheckCircle2, UserPlus, MessageSquare, Award } from 'lucide-react';
export const ProfilePage = () => {
    const { username } = useParams();
    const { user: currentUser } = useAuth();
    const [profile, setProfile] = useState(null);
    const [userPosts, setUserPosts] = useState([]);
    const [activeTab, setActiveTab] = useState('POSTS');
    const [loading, setLoading] = useState(true);
    const [isFollowing, setIsFollowing] = useState(false);
    useEffect(() => {
        const fetchProfile = async () => {
            setLoading(true);
            try {
                const targetUsername = username || currentUser?.profile?.username;
                if (!targetUsername)
                    return;
                const res = await apiRequest(`/users/profile/${targetUsername}`);
                if (res.success && res.profile) {
                    setProfile(res.profile);
                    setIsFollowing(res.isFollowing || false);
                }
                const postsRes = await apiRequest(`/posts?authorId=${res.profile?.userId}`);
                if (postsRes.success) {
                    setUserPosts(postsRes.posts || []);
                }
            }
            catch (err) {
                console.error('Profile fetch error:', err);
            }
            finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, [username, currentUser]);
    const handleFollow = async () => {
        if (!profile)
            return;
        try {
            const res = await apiRequest(`/users/${profile.userId}/follow`, { method: 'POST' });
            if (res.success) {
                setIsFollowing(res.following);
                setProfile((prev) => ({
                    ...prev,
                    followersCount: res.following ? prev.followersCount + 1 : prev.followersCount - 1
                }));
            }
        }
        catch (err) {
            console.error('Follow error:', err);
        }
    };
    if (loading) {
        return (_jsx("div", { className: "min-h-screen flex items-center justify-center text-gold-400 text-xs font-semibold animate-pulse", children: "Loading Cinema Profile..." }));
    }
    if (!profile) {
        return (_jsx("div", { className: "max-w-4xl mx-auto px-4 py-16 text-center text-gray-400 text-xs", children: "Profile not found." }));
    }
    const isSelf = currentUser?.id === profile.userId;
    return (_jsxs("div", { className: "min-h-screen bg-background text-white", children: [_jsxs("div", { className: "relative h-64 sm:h-80 w-full overflow-hidden bg-card border-b border-cardBorder", children: [_jsx("img", { src: profile.coverUrl || 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1600', alt: "Cover", className: "w-full h-full object-cover opacity-60" }), _jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" })] }), _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative -mt-20 z-10 pb-12", children: [_jsxs("div", { className: "glass-card rounded-2xl p-6 border border-cardBorder shadow-2xl mb-8", children: [_jsxs("div", { className: "flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4", children: [_jsxs("div", { className: "flex flex-col sm:flex-row items-center sm:items-end gap-5", children: [_jsx("img", { src: profile.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200', alt: profile.fullName, className: "w-28 h-28 sm:w-32 sm:h-32 rounded-2xl object-cover border-4 border-card shadow-2xl -mt-14" }), _jsxs("div", { className: "text-center sm:text-left", children: [_jsxs("div", { className: "flex items-center justify-center sm:justify-start gap-2", children: [_jsx("h1", { className: "text-2xl sm:text-3xl font-extrabold text-white", children: profile.fullName }), profile.isVerified && (_jsx(CheckCircle2, { className: "w-5 h-5 text-gold-400 fill-gold-400/20" }))] }), _jsx("p", { className: "text-xs text-gold-400 font-bold mt-0.5", children: profile.primaryRole }), _jsxs("div", { className: "flex items-center justify-center sm:justify-start gap-3 text-xs text-gray-400 mt-2", children: [_jsxs("span", { className: "flex items-center gap-1", children: [_jsx(MapPin, { className: "w-3.5 h-3.5 text-gold-400" }), " ", profile.city, ", ", profile.country] }), _jsx("span", { children: "\u2022" }), _jsxs("span", { children: [profile.yearsOfExperience, " Yrs Exp"] })] })] })] }), !isSelf && (_jsxs("div", { className: "flex items-center gap-3 w-full sm:w-auto", children: [_jsxs("button", { onClick: handleFollow, className: `flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${isFollowing
                                                    ? 'bg-cardHover border border-cardBorder text-gray-300'
                                                    : 'bg-gradient-to-r from-gold-400 to-yellow-500 text-black shadow-md'}`, children: [_jsx(UserPlus, { className: "w-4 h-4" }), _jsx("span", { children: isFollowing ? 'Following' : 'Follow' })] }), _jsxs(Link, { to: `/messages?user=${profile.userId}`, className: "flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-xs font-bold bg-cardHover border border-cardBorder hover:border-gold-500/40 text-white flex items-center justify-center gap-1.5 transition-colors", children: [_jsx(MessageSquare, { className: "w-4 h-4 text-gold-400" }), _jsx("span", { children: "Message" })] })] }))] }), _jsxs("div", { className: "flex items-center gap-8 mt-6 pt-6 border-t border-cardBorder text-xs text-gray-300", children: [_jsxs("div", { children: [_jsx("span", { className: "font-extrabold text-white text-base mr-1", children: profile.followersCount || 0 }), _jsx("span", { className: "text-gray-400", children: "Followers" })] }), _jsxs("div", { children: [_jsx("span", { className: "font-extrabold text-white text-base mr-1", children: profile.followingCount || 0 }), _jsx("span", { className: "text-gray-400", children: "Following" })] }), _jsxs("div", { children: [_jsx("span", { className: "font-extrabold text-white text-base mr-1", children: profile.connectionsCount || 0 }), _jsx("span", { className: "text-gray-400", children: "Connections" })] })] })] }), _jsx("div", { className: "flex items-center gap-2 overflow-x-auto pb-2 border-b border-cardBorder mb-6 scrollbar-none", children: [
                            { key: 'POSTS', label: 'Social Posts' },
                            { key: 'PORTFOLIO', label: 'Portfolio Works' },
                            { key: 'CREDITS', label: 'Cinema Credits' },
                            { key: 'EXPERIENCE', label: 'Experience' },
                            { key: 'SKILLS', label: 'Skills & Endorsements' },
                            { key: 'ABOUT', label: 'About' },
                        ].map((t) => (_jsx("button", { onClick: () => setActiveTab(t.key), className: `px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${activeTab === t.key
                                ? 'bg-gold-500/20 text-gold-400 border border-gold-500/40'
                                : 'text-gray-400 hover:text-white'}`, children: t.label }, t.key))) }), activeTab === 'POSTS' && (_jsx("div", { className: "max-w-3xl", children: userPosts.length > 0 ? (userPosts.map((post) => _jsx(PostCard, { post: post }, post.id))) : (_jsx("p", { className: "text-xs text-gray-500 py-8", children: "No social posts published yet." })) })), activeTab === 'PORTFOLIO' && (_jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: profile.portfolioItems && profile.portfolioItems.length > 0 ? (profile.portfolioItems.map((item) => (_jsxs("div", { className: "glass-card rounded-2xl p-5 border border-cardBorder", children: [item.thumbnail && (_jsx("img", { src: item.thumbnail, alt: item.title, className: "w-full h-48 object-cover rounded-xl mb-4" })), _jsxs("h3", { className: "text-base font-bold text-white", children: [item.title, " (", item.year, ")"] }), _jsxs("p", { className: "text-xs text-gold-400 font-medium mb-2", children: [item.userRole, " \u2022 ", item.genre] }), _jsx("p", { className: "text-xs text-gray-300 font-sans mb-4", children: item.description }), item.awards && JSON.parse(item.awards || '[]').length > 0 && (_jsxs("div", { className: "flex items-center gap-1.5 text-xs text-yellow-300 font-semibold bg-gold-500/10 p-2 rounded-lg", children: [_jsx(Award, { className: "w-4 h-4 text-gold-400" }), _jsx("span", { children: JSON.parse(item.awards)[0] })] }))] }, item.id)))) : (_jsx("p", { className: "text-xs text-gray-500 py-8", children: "No portfolio items added yet." })) })), activeTab === 'CREDITS' && (_jsxs("div", { className: "glass-card rounded-2xl p-6 border border-cardBorder space-y-4", children: [_jsx("h3", { className: "text-sm font-bold text-white mb-4", children: "Interconnected Cinema Credits Graph" }), profile.credits && profile.credits.length > 0 ? (profile.credits.map((c) => (_jsxs("div", { className: "flex items-center justify-between p-3 rounded-xl bg-cardHover border border-cardBorder/60", children: [_jsxs("div", { children: [_jsxs("h4", { className: "text-xs font-bold text-white", children: [c.projectTitle, " (", c.year, ")"] }), _jsxs("p", { className: "text-[11px] text-gold-400 font-medium", children: [c.role, " \u2022 ", c.format] })] }), c.verified && (_jsx("span", { className: "text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold", children: "Verified Credit" }))] }, c.id)))) : (_jsx("p", { className: "text-xs text-gray-500 py-4", children: "No verified cinema credits listed." }))] })), activeTab === 'EXPERIENCE' && (_jsx("div", { className: "glass-card rounded-2xl p-6 border border-cardBorder space-y-4", children: profile.experiences && profile.experiences.length > 0 ? (profile.experiences.map((exp) => (_jsxs("div", { className: "p-4 rounded-xl bg-cardHover border border-cardBorder/60", children: [_jsx("h4", { className: "text-xs font-bold text-white", children: exp.role }), _jsxs("p", { className: "text-[11px] text-gold-400 font-medium", children: [exp.company, " \u2022 ", exp.startDate, " - ", exp.endDate || 'Present'] }), _jsx("p", { className: "text-xs text-gray-300 font-sans mt-2", children: exp.description })] }, exp.id)))) : (_jsx("p", { className: "text-xs text-gray-500 py-4", children: "No formal experience records added." })) })), activeTab === 'SKILLS' && (_jsxs("div", { className: "glass-card rounded-2xl p-6 border border-cardBorder", children: [_jsx("h3", { className: "text-sm font-bold text-white mb-4", children: "Verified Technical Skills" }), _jsx("div", { className: "flex flex-wrap gap-2", children: JSON.parse(profile.skills || '[]').map((sk) => (_jsx("span", { className: "px-3 py-1.5 rounded-xl bg-gold-500/15 border border-gold-500/30 text-gold-300 text-xs font-semibold", children: sk }, sk))) })] })), activeTab === 'ABOUT' && (_jsxs("div", { className: "glass-card rounded-2xl p-6 border border-cardBorder space-y-4 text-xs font-sans", children: [_jsxs("div", { children: [_jsx("h4", { className: "font-bold text-white mb-1", children: "Biography" }), _jsx("p", { className: "text-gray-300 leading-relaxed", children: profile.bio || 'No bio provided.' })] }), _jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-cardBorder", children: [_jsxs("div", { children: [_jsx("span", { className: "text-gray-400 block font-semibold", children: "Based In:" }), _jsxs("span", { className: "text-white font-bold", children: [profile.city, ", ", profile.country] })] }), _jsxs("div", { children: [_jsx("span", { className: "text-gray-400 block font-semibold", children: "Availability:" }), _jsx("span", { className: "text-gold-400 font-bold", children: profile.availability })] })] })] }))] })] }));
};
