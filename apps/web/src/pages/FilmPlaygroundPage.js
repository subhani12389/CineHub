import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { Clapperboard, Plus, ShieldCheck, Users, Film, AlertTriangle, CheckCircle2, Lock, ChevronRight } from 'lucide-react';
export const FilmPlaygroundPage = () => {
    const [searchParams] = useSearchParams();
    const initialProjectId = searchParams.get('project');
    const [projects, setProjects] = useState([]);
    const [activeProject, setActiveProject] = useState(null);
    const [activeTab, setActiveTab] = useState('OVERVIEW');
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
                    const found = res.projects.find((p) => p.id === initialProjectId);
                    setActiveProject(found || res.projects[0]);
                }
                else if (res.projects.length > 0) {
                    setActiveProject(res.projects[0]);
                }
            }
        }
        catch (err) {
            console.error('Projects fetch error:', err);
        }
        finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchProjects();
    }, [initialProjectId]);
    const handleCreateProject = async (e) => {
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
        }
        catch (err) {
            alert(err.message || 'Failed to create project');
        }
        finally {
            setCreating(false);
        }
    };
    if (loading) {
        return (_jsx("div", { className: "min-h-screen flex items-center justify-center text-gold-400 text-xs font-semibold animate-pulse", children: "Loading Film Playground Workspaces..." }));
    }
    return (_jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8", children: [_jsx("div", { className: "glass-card rounded-2xl p-6 border border-cardBorder mb-8", children: _jsxs("div", { className: "flex flex-col md:flex-row items-start md:items-center justify-between gap-4", children: [_jsxs("div", { children: [_jsxs("div", { className: "flex items-center gap-2 text-gold-400 text-xs font-bold uppercase tracking-wider mb-1", children: [_jsx(Clapperboard, { className: "w-4 h-4" }), " Production Command Center"] }), _jsx("h1", { className: "text-2xl sm:text-3xl font-extrabold text-white", children: "Film Playground Workspace" }), _jsx("p", { className: "text-xs text-gray-400 mt-1 max-w-xl", children: "Turn your movie idea into a structured production blueprint." })] }), _jsxs("div", { className: "flex items-center gap-3", children: [_jsx("select", { value: activeProject?.id || '', onChange: (e) => {
                                        const found = projects.find(p => p.id === e.target.value);
                                        if (found)
                                            setActiveProject(found);
                                    }, className: "bg-background border border-cardBorder rounded-xl px-4 py-2.5 text-xs font-bold text-gold-400 focus:outline-none focus:border-gold-500/50", children: projects.map((p) => (_jsxs("option", { value: p.id, className: "bg-card text-white", children: ["\uD83C\uDFAC ", p.title] }, p.id))) }), _jsxs("button", { onClick: () => setShowCreateModal(true), className: "px-4 py-2.5 rounded-xl bg-gradient-to-r from-gold-400 to-yellow-500 text-black font-bold text-xs flex items-center gap-1.5 shadow-md hover:from-yellow-400 transition-all", children: [_jsx(Plus, { className: "w-4 h-4" }), _jsx("span", { children: "Create Project" })] })] })] }) }), activeProject ? (_jsxs("div", { children: [_jsxs("div", { className: "glass-card rounded-2xl p-6 border border-cardBorder mb-8", children: [_jsxs("div", { className: "flex flex-col md:flex-row items-start md:items-center justify-between gap-6", children: [_jsxs("div", { children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx("h2", { className: "text-xl font-extrabold text-white", children: activeProject.title }), activeProject.privacy === 'PRIVATE' && (_jsxs("span", { className: "flex items-center gap-1 text-[10px] px-2.5 py-0.5 rounded-full bg-red-500/20 text-red-400 border border-red-500/30 font-bold", children: [_jsx(Lock, { className: "w-3 h-3" }), " Confidential Script Mode"] }))] }), _jsxs("p", { className: "text-xs text-gold-400 font-medium mt-1", children: [activeProject.genre, " \u2022 ", activeProject.format, " \u2022 ", activeProject.language] }), _jsx("p", { className: "text-xs text-gray-300 font-sans mt-2 max-w-2xl", children: activeProject.logline })] }), _jsxs("div", { className: "bg-background border border-cardBorder p-4 rounded-xl text-center min-w-[200px]", children: [_jsxs("span", { className: "text-2xl font-extrabold text-gold-400", children: [activeProject.completionScore?.total || 75, "%"] }), _jsx("p", { className: "text-[10px] text-gray-400 font-bold uppercase tracking-wider", children: "Blueprint Completion" }), _jsxs("div", { className: "flex justify-center gap-2 mt-3 pt-3 border-t border-cardBorder text-[10px] font-bold", children: [_jsxs("span", { className: "flex items-center gap-1 text-emerald-400", children: [_jsx(CheckCircle2, { className: "w-3 h-3" }), " Story"] }), _jsxs("span", { className: "flex items-center gap-1 text-yellow-400", children: [_jsx(AlertTriangle, { className: "w-3 h-3" }), " Cast"] }), _jsxs("span", { className: "flex items-center gap-1 text-red-400", children: [_jsx(AlertTriangle, { className: "w-3 h-3" }), " Crew"] })] })] })] }), _jsx("div", { className: "flex items-center gap-2 overflow-x-auto pt-6 border-t border-cardBorder mt-6 scrollbar-none", children: [
                                    { key: 'OVERVIEW', label: 'Blueprint Overview' },
                                    { key: 'STORY', label: 'Story & Screenplay' },
                                    { key: 'CAST', label: 'Cast Blueprint' },
                                    { key: 'CREW', label: 'Crew Blueprint' },
                                    { key: 'EQUIPMENT', label: 'Equipment Plan' },
                                    { key: 'LOCATIONS', label: 'Location Planning' },
                                    { key: 'BUDGET', label: 'Budget Planning' },
                                    { key: 'SCHEDULE', label: 'Production Schedule' },
                                ].map((t) => (_jsx("button", { onClick: () => setActiveTab(t.key), className: `px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${activeTab === t.key
                                        ? 'bg-gold-500/20 text-gold-400 border border-gold-500/40'
                                        : 'text-gray-400 hover:text-white'}`, children: t.label }, t.key))) })] }), activeTab === 'OVERVIEW' && (_jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [_jsxs("div", { className: "glass-card p-6 rounded-2xl border border-cardBorder space-y-4", children: [_jsx("h3", { className: "text-sm font-bold text-white mb-2", children: "Blueprint Completion Progress" }), Object.entries(activeProject.completionScore || {}).map(([key, val]) => {
                                        if (key === 'total')
                                            return null;
                                        return (_jsxs("div", { children: [_jsxs("div", { className: "flex justify-between text-xs font-semibold mb-1", children: [_jsx("span", { className: "text-gray-300 capitalize", children: key }), _jsxs("span", { className: "text-gold-400", children: [val, "%"] })] }), _jsx("div", { className: "w-full h-2 bg-background rounded-full overflow-hidden border border-cardBorder", children: _jsx("div", { className: "h-full bg-gradient-to-r from-gold-500 to-yellow-400 rounded-full", style: { width: `${val}%` } }) })] }, key));
                                    })] }), _jsxs("div", { className: "glass-card p-6 rounded-2xl border border-cardBorder flex flex-col justify-between", children: [_jsxs("div", { children: [_jsx("h3", { className: "text-sm font-bold text-white mb-2", children: "Quick Talent Sourcing" }), _jsx("p", { className: "text-xs text-gray-400 mb-6 font-sans", children: "Instantly query CineHub Recruitment matching system for open character roles and crew slots." })] }), _jsxs("div", { className: "space-y-3", children: [_jsxs(Link, { to: "/recruitment?view=talent", className: "w-full py-3 bg-gradient-to-r from-gold-400 to-yellow-500 text-black font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow", children: [_jsx(Users, { className: "w-4 h-4" }), _jsx("span", { children: "Find Actors for Cast Blueprint" })] }), _jsxs(Link, { to: "/recruitment?view=talent", className: "w-full py-3 bg-cardHover border border-cardBorder hover:border-gold-500/40 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2", children: [_jsx(Film, { className: "w-4 h-4 text-gold-400" }), _jsx("span", { children: "Find Technical Crew" })] })] })] })] })), activeTab === 'STORY' && (_jsxs("div", { className: "glass-card p-6 rounded-2xl border border-cardBorder", children: [_jsxs("div", { className: "flex items-center justify-between mb-4 pb-3 border-b border-cardBorder", children: [_jsxs("h3", { className: "text-sm font-bold text-white flex items-center gap-2", children: [_jsx(ShieldCheck, { className: "w-4 h-4 text-gold-400" }), " Screenplay & Story Analysis"] }), _jsx("span", { className: "text-[10px] text-gray-400 font-mono", children: "Confidential Audit Protected" })] }), _jsx("p", { className: "text-xs text-gray-300 font-sans leading-relaxed whitespace-pre-line bg-background p-4 rounded-xl border border-cardBorder font-mono", children: activeProject.synopsis })] })), activeTab === 'CAST' && (_jsxs("div", { className: "space-y-4", children: [_jsxs("div", { className: "flex justify-between items-center mb-2", children: [_jsx("h3", { className: "text-sm font-bold text-white", children: "Character Roles" }), _jsxs(Link, { to: "/recruitment", className: "text-xs font-bold text-gold-400 hover:underline flex items-center gap-1", children: [_jsx("span", { children: "Find Actors" }), " ", _jsx(ChevronRight, { className: "w-4 h-4" })] })] }), activeProject.castBlueprint && activeProject.castBlueprint.map((c) => (_jsxs("div", { className: "glass-card p-4 rounded-2xl border border-cardBorder flex justify-between items-center", children: [_jsxs("div", { children: [_jsx("h4", { className: "text-xs font-bold text-white", children: c.characterName }), _jsxs("p", { className: "text-[11px] text-gold-400", children: [c.roleType, " \u2022 Age ", c.ageRange] }), _jsx("p", { className: "text-xs text-gray-400 font-sans mt-1", children: c.description })] }), _jsx("span", { className: `text-xs px-3 py-1 rounded-xl font-bold uppercase ${c.status === 'CONFIRMED' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-gold-500/20 text-gold-400'}`, children: c.status })] }, c.id)))] })), activeTab === 'CREW' && (_jsxs("div", { className: "space-y-4", children: [_jsxs("div", { className: "flex justify-between items-center mb-2", children: [_jsx("h3", { className: "text-sm font-bold text-white", children: "Department HODs & Crew" }), _jsxs(Link, { to: "/recruitment", className: "text-xs font-bold text-gold-400 hover:underline flex items-center gap-1", children: [_jsx("span", { children: "Find Crew" }), " ", _jsx(ChevronRight, { className: "w-4 h-4" })] })] }), activeProject.crewBlueprint && activeProject.crewBlueprint.map((cr) => (_jsxs("div", { className: "glass-card p-4 rounded-2xl border border-cardBorder flex justify-between items-center", children: [_jsxs("div", { children: [_jsx("h4", { className: "text-xs font-bold text-white", children: cr.role }), _jsx("p", { className: "text-[11px] text-gold-400", children: cr.crewName || 'Searching...' })] }), _jsx("span", { className: `text-xs px-3 py-1 rounded-xl font-bold uppercase ${cr.status === 'CONFIRMED' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`, children: cr.status })] }, cr.id)))] })), activeTab === 'BUDGET' && (_jsxs("div", { className: "glass-card p-6 rounded-2xl border border-cardBorder", children: [_jsx("h3", { className: "text-sm font-bold text-white mb-4", children: "Budget Breakdown & Variance" }), _jsx("div", { className: "space-y-3", children: activeProject.budgetItems && activeProject.budgetItems.map((b) => (_jsxs("div", { className: "flex items-center justify-between p-3 rounded-xl bg-cardHover border border-cardBorder/60 text-xs", children: [_jsxs("div", { children: [_jsx("h4", { className: "font-bold text-white", children: b.category }), _jsx("p", { className: "text-[11px] text-gray-400", children: b.description })] }), _jsxs("div", { className: "text-right font-mono", children: [_jsxs("span", { className: "text-gold-400 font-bold", children: ["Est: \u20B9", (b.estimatedCost / 100000).toFixed(1), "L"] }), _jsxs("span", { className: "text-emerald-400 font-bold ml-3", children: ["Act: \u20B9", (b.actualCost / 100000).toFixed(1), "L"] })] })] }, b.id))) })] }))] })) : (_jsx("p", { className: "text-xs text-gray-500 text-center py-12", children: "No active projects found. Click \"Create Project\" to get started." })), showCreateModal && (_jsx("div", { className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4", children: _jsxs("div", { className: "w-full max-w-xl bg-card border border-cardBorder rounded-2xl p-6 relative", children: [_jsx("h3", { className: "text-base font-bold text-white mb-4", children: "Create New Film Blueprint" }), _jsxs("form", { onSubmit: handleCreateProject, className: "space-y-4", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-xs font-semibold text-gray-400 mb-1", children: "Project Title" }), _jsx("input", { type: "text", value: title, onChange: (e) => setTitle(e.target.value), placeholder: "Untitled Thriller", className: "w-full bg-background border border-cardBorder rounded-xl p-3 text-xs text-white focus:outline-none", required: true })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-xs font-semibold text-gray-400 mb-1", children: "Logline" }), _jsx("textarea", { value: logline, onChange: (e) => setLogline(e.target.value), rows: 2, placeholder: "Core 1-sentence hook of your story...", className: "w-full bg-background border border-cardBorder rounded-xl p-3 text-xs text-white focus:outline-none font-sans", required: true })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-xs font-semibold text-gray-400 mb-1", children: "Synopsis" }), _jsx("textarea", { value: synopsis, onChange: (e) => setSynopsis(e.target.value), rows: 4, placeholder: "Detailed narrative summary...", className: "w-full bg-background border border-cardBorder rounded-xl p-3 text-xs text-white focus:outline-none font-sans", required: true })] }), _jsxs("div", { className: "flex justify-end gap-3 pt-4 border-t border-cardBorder", children: [_jsx("button", { type: "button", onClick: () => setShowCreateModal(false), className: "px-4 py-2 rounded-xl text-xs text-gray-400 hover:text-white", children: "Cancel" }), _jsx("button", { type: "submit", disabled: creating, className: "px-6 py-2 rounded-xl bg-gradient-to-r from-gold-400 to-yellow-500 text-black font-bold text-xs shadow-md", children: creating ? 'Creating...' : 'Initialize Film Blueprint' })] })] })] }) }))] }));
};
