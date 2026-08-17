import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState, useEffect } from 'react';
import { apiRequest } from '../api/client';
import { ALL_ROLES, LANGUAGES, EXPERIENCE_LEVELS } from '@cinehub/shared';
import { Users, CheckCircle2, SlidersHorizontal, X } from 'lucide-react';
export const RecruitmentPage = () => {
    const [activeView, setActiveView] = useState('TALENT');
    // Filters
    const [roleFilter, setRoleFilter] = useState('');
    const [locationFilter, setLocationFilter] = useState('Hyderabad');
    const [experienceFilter, setExperienceFilter] = useState('');
    const [genreFilter, setGenreFilter] = useState('');
    const [languageFilter, setLanguageFilter] = useState('');
    const [talent, setTalent] = useState([]);
    const [opportunities, setOpportunities] = useState([]);
    const [myApplications, setMyApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    // Apply Modal state
    const [selectedOpp, setSelectedOpp] = useState(null);
    const [coverMessage, setCoverMessage] = useState('');
    const [expectedRemuneration, setExpectedRemuneration] = useState('');
    const [submittingApp, setSubmittingApp] = useState(false);
    const fetchData = async () => {
        setLoading(true);
        try {
            if (activeView === 'TALENT') {
                const query = new URLSearchParams();
                if (roleFilter)
                    query.append('role', roleFilter);
                if (locationFilter)
                    query.append('city', locationFilter);
                if (experienceFilter)
                    query.append('experience', experienceFilter);
                if (genreFilter)
                    query.append('genre', genreFilter);
                if (languageFilter)
                    query.append('language', languageFilter);
                const res = await apiRequest(`/recruitment/talent?${query.toString()}`);
                if (res.success) {
                    setTalent(res.talent || []);
                }
            }
            else if (activeView === 'OPPORTUNITIES') {
                const query = new URLSearchParams();
                if (roleFilter)
                    query.append('role', roleFilter);
                if (locationFilter)
                    query.append('location', locationFilter);
                const res = await apiRequest(`/recruitment/opportunities?${query.toString()}`);
                if (res.success) {
                    setOpportunities(res.opportunities || []);
                }
            }
            else {
                const res = await apiRequest('/recruitment/my-applications');
                if (res.success) {
                    setMyApplications(res.applications || []);
                }
            }
        }
        catch (err) {
            console.error('Recruitment fetch error:', err);
        }
        finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchData();
    }, [activeView, roleFilter, locationFilter, experienceFilter, genreFilter, languageFilter]);
    const handleApplySubmit = async (e) => {
        e.preventDefault();
        if (!selectedOpp)
            return;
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
        }
        catch (err) {
            alert(err.message || 'Failed to submit application');
        }
        finally {
            setSubmittingApp(false);
        }
    };
    return (_jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8", children: [_jsx("div", { className: "glass-card rounded-2xl p-6 border border-cardBorder mb-8 relative overflow-hidden", children: _jsxs("div", { className: "flex flex-col md:flex-row items-start md:items-center justify-between gap-4", children: [_jsxs("div", { children: [_jsxs("div", { className: "flex items-center gap-2 text-gold-400 text-xs font-bold uppercase tracking-wider mb-1", children: [_jsx(Users, { className: "w-4 h-4" }), " Professional Cinema Marketplace"] }), _jsx("h1", { className: "text-2xl sm:text-3xl font-extrabold text-white", children: "Recruitment & Casting Marketplace" }), _jsx("p", { className: "text-xs text-gray-400 mt-1 max-w-xl", children: "Discover directors, DOPs, editors, actors, and production crew ranked by CineHub Match Score." })] }), _jsxs("div", { className: "flex items-center gap-2 bg-background p-1.5 rounded-xl border border-cardBorder", children: [_jsx("button", { onClick: () => setActiveView('TALENT'), className: `px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeView === 'TALENT'
                                        ? 'bg-gold-500 text-black shadow-md'
                                        : 'text-gray-400 hover:text-white'}`, children: "Talent Discovery" }), _jsx("button", { onClick: () => setActiveView('OPPORTUNITIES'), className: `px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeView === 'OPPORTUNITIES'
                                        ? 'bg-gold-500 text-black shadow-md'
                                        : 'text-gray-400 hover:text-white'}`, children: "Open Opportunities" }), _jsx("button", { onClick: () => setActiveView('MY_APPLICATIONS'), className: `px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeView === 'MY_APPLICATIONS'
                                        ? 'bg-gold-500 text-black shadow-md'
                                        : 'text-gray-400 hover:text-white'}`, children: "My Applications" })] })] }) }), _jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-8", children: [_jsx("aside", { className: "lg:col-span-3 space-y-6", children: _jsxs("div", { className: "glass-card p-5 rounded-2xl border border-cardBorder", children: [_jsxs("div", { className: "flex items-center justify-between pb-3 border-b border-cardBorder mb-4", children: [_jsxs("h3", { className: "text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2", children: [_jsx(SlidersHorizontal, { className: "w-4 h-4 text-gold-400" }), " Advanced Filters"] }), _jsx("button", { onClick: () => {
                                                setRoleFilter('');
                                                setLocationFilter('');
                                                setExperienceFilter('');
                                                setGenreFilter('');
                                                setLanguageFilter('');
                                            }, className: "text-[10px] text-gold-400 hover:underline font-semibold", children: "Reset All" })] }), _jsxs("div", { className: "space-y-4", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-[11px] font-semibold text-gray-400 mb-1", children: "Cinema Role" }), _jsxs("select", { value: roleFilter, onChange: (e) => setRoleFilter(e.target.value), className: "w-full bg-background border border-cardBorder rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500/50", children: [_jsx("option", { value: "", children: "All 28+ Cinema Roles" }), ALL_ROLES.map((r) => (_jsx("option", { value: r, className: "bg-card text-white", children: r }, r)))] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-[11px] font-semibold text-gray-400 mb-1", children: "Location / City" }), _jsx("input", { type: "text", value: locationFilter, onChange: (e) => setLocationFilter(e.target.value), placeholder: "Hyderabad, Mumbai, Chennai", className: "w-full bg-background border border-cardBorder rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500/50" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-[11px] font-semibold text-gray-400 mb-1", children: "Experience Level" }), _jsxs("select", { value: experienceFilter, onChange: (e) => setExperienceFilter(e.target.value), className: "w-full bg-background border border-cardBorder rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500/50", children: [_jsx("option", { value: "", children: "Any Experience" }), EXPERIENCE_LEVELS.map((exp) => (_jsx("option", { value: exp, className: "bg-card text-white", children: exp }, exp)))] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-[11px] font-semibold text-gray-400 mb-1", children: "Language" }), _jsxs("select", { value: languageFilter, onChange: (e) => setLanguageFilter(e.target.value), className: "w-full bg-background border border-cardBorder rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500/50", children: [_jsx("option", { value: "", children: "All Languages" }), LANGUAGES.map((l) => (_jsx("option", { value: l, className: "bg-card text-white", children: l }, l)))] })] })] })] }) }), _jsx("main", { className: "lg:col-span-9", children: loading ? (_jsx("div", { className: "text-center py-12 text-gold-400 text-xs font-semibold animate-pulse", children: "Querying CineHub Recruitment Database..." })) : activeView === 'TALENT' ? (_jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: talent.map((t) => (_jsxs("div", { className: "glass-card p-5 rounded-2xl border border-cardBorder glass-card-hover flex flex-col justify-between", children: [_jsxs("div", { children: [_jsxs("div", { className: "flex items-start justify-between mb-3", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx("img", { src: t.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100', alt: t.fullName, className: "w-12 h-12 rounded-full object-cover border-2 border-gold-500/50" }), _jsxs("div", { children: [_jsxs("div", { className: "flex items-center gap-1", children: [_jsx("h3", { className: "text-sm font-bold text-white", children: t.fullName }), t.isVerified && _jsx(CheckCircle2, { className: "w-3.5 h-3.5 text-gold-400 fill-gold-400/20" })] }), _jsx("p", { className: "text-xs text-gold-400 font-semibold", children: t.primaryRole }), _jsxs("p", { className: "text-[11px] text-gray-400", children: [t.city, ", ", t.country, " \u2022 ", t.yearsOfExperience, " Yrs Exp"] })] })] }), _jsxs("div", { className: "text-right bg-gold-500/10 border border-gold-500/30 px-2.5 py-1 rounded-xl", children: [_jsxs("span", { className: "text-xs font-extrabold text-gold-400", children: [t.matchScore, "%"] }), _jsx("p", { className: "text-[9px] text-gold-400/80 font-bold uppercase tracking-wider", children: "Match Score" })] })] }), _jsx("p", { className: "text-xs text-gray-300 line-clamp-2 font-sans mb-3", children: t.bio || 'Professional filmmaker ready for collaborative projects.' }), _jsx("div", { className: "flex flex-wrap gap-1.5 mb-4", children: JSON.parse(t.skills || '[]').slice(0, 3).map((sk) => (_jsx("span", { className: "text-[10px] px-2 py-0.5 rounded-md bg-cardHover border border-cardBorder text-gray-300", children: sk }, sk))) })] }), _jsxs("div", { className: "pt-3 border-t border-cardBorder flex gap-2", children: [_jsx("a", { href: `/profile/${t.username || t.id}`, className: "flex-1 py-2 rounded-xl bg-cardHover border border-cardBorder hover:border-gold-500/40 text-center text-xs font-semibold text-gray-200 hover:text-white", children: "View Profile" }), _jsx("a", { href: `/messages?user=${t.userId}`, className: "flex-1 py-2 rounded-xl bg-gradient-to-r from-gold-400 to-yellow-500 text-black font-bold text-xs text-center shadow", children: "Invite / Message" })] })] }, t.id))) })) : activeView === 'OPPORTUNITIES' ? (_jsx("div", { className: "space-y-4", children: opportunities.map((opp) => (_jsxs("div", { className: "glass-card p-6 rounded-2xl border border-cardBorder flex flex-col md:flex-row justify-between gap-4", children: [_jsxs("div", { className: "space-y-2 max-w-xl", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx("span", { className: "text-[10px] px-2.5 py-0.5 rounded-full bg-gold-500/20 text-gold-300 font-bold uppercase tracking-wider", children: opp.roleRequired }), _jsxs("span", { className: "text-xs text-gray-400", children: ["\u2022 ", opp.location] })] }), _jsx("h3", { className: "text-base font-bold text-white", children: opp.title }), _jsx("p", { className: "text-xs text-gray-300 font-sans line-clamp-2", children: opp.description }), _jsxs("p", { className: "text-xs text-gold-400 font-medium", children: ["Budget: \u20B9", (opp.budgetMin / 100000).toFixed(1), "L - \u20B9", (opp.budgetMax / 100000).toFixed(1), "L INR"] })] }), _jsx("div", { className: "flex md:flex-col items-center justify-between md:justify-center gap-3 border-t md:border-t-0 md:border-l border-cardBorder pt-3 md:pt-0 md:pl-6", children: _jsx("button", { onClick: () => setSelectedOpp(opp), className: "px-6 py-2.5 rounded-xl bg-gradient-to-r from-gold-400 to-yellow-500 text-black font-bold text-xs shadow-md hover:from-yellow-400 hover:to-gold-500 transition-all", children: "Apply Now" }) })] }, opp.id))) })) : (
                        /* My Applications Pipeline */
                        _jsx("div", { className: "space-y-4", children: myApplications.map((app) => (_jsxs("div", { className: "glass-card p-5 rounded-2xl border border-cardBorder flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("h4", { className: "text-sm font-bold text-white", children: app.opportunityTitle || 'Film Opportunity' }), _jsxs("p", { className: "text-xs text-gray-400 mt-0.5", children: ["Applied on ", new Date(app.createdAt).toLocaleDateString()] })] }), _jsxs("span", { className: `text-xs px-3 py-1 rounded-xl font-bold uppercase tracking-wider ${app.status === 'SHORTLISTED' ? 'bg-gold-500/20 text-gold-400 border border-gold-500/40' : 'bg-cardHover text-gray-400'}`, children: ["Pipeline Stage: ", app.status] })] }, app.id))) })) })] }), selectedOpp && (_jsx("div", { className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4", children: _jsxs("div", { className: "w-full max-w-lg bg-card border border-cardBorder rounded-2xl p-6 relative", children: [_jsxs("div", { className: "flex justify-between items-center pb-4 border-b border-cardBorder mb-4", children: [_jsxs("div", { children: [_jsx("h3", { className: "text-base font-bold text-white", children: "Apply for Role" }), _jsx("p", { className: "text-xs text-gold-400 font-semibold", children: selectedOpp.title })] }), _jsx("button", { onClick: () => setSelectedOpp(null), className: "p-1 text-gray-400 hover:text-white", children: _jsx(X, { className: "w-5 h-5" }) })] }), _jsxs("form", { onSubmit: handleApplySubmit, className: "space-y-4", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-xs font-semibold text-gray-400 mb-1", children: "Expected Remuneration" }), _jsx("input", { type: "text", value: expectedRemuneration, onChange: (e) => setExpectedRemuneration(e.target.value), placeholder: "e.g. \u20B96.5 Lakhs for 30 shooting days", className: "w-full bg-background border border-cardBorder rounded-xl p-3 text-xs text-white focus:outline-none", required: true })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-xs font-semibold text-gray-400 mb-1", children: "Cover Message / Pitch" }), _jsx("textarea", { value: coverMessage, onChange: (e) => setCoverMessage(e.target.value), rows: 4, placeholder: "Introduce yourself, your relevant past works, and why you are the ideal fit for this film project...", className: "w-full bg-background border border-cardBorder rounded-xl p-3 text-xs text-white focus:outline-none font-sans", required: true })] }), _jsxs("div", { className: "flex justify-end gap-3 pt-4 border-t border-cardBorder", children: [_jsx("button", { type: "button", onClick: () => setSelectedOpp(null), className: "px-4 py-2 rounded-xl text-xs text-gray-400 hover:text-white", children: "Cancel" }), _jsx("button", { type: "submit", disabled: submittingApp, className: "px-6 py-2 rounded-xl bg-gradient-to-r from-gold-400 to-yellow-500 text-black font-bold text-xs shadow-md", children: submittingApp ? 'Submitting...' : 'Submit Application' })] })] })] }) }))] }));
};
