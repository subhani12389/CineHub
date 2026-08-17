import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../api/client';
import { ALL_ROLES, GENRES, LANGUAGES } from '@cinehub/shared';
import { ChevronRight, Sparkles } from 'lucide-react';
export const OnboardingPage = () => {
    const navigate = useNavigate();
    const { user, refreshUser } = useAuth();
    const [step, setStep] = useState(1);
    const [secondaryRoles, setSecondaryRoles] = useState(['Screenwriter']);
    const [yearsOfExperience, setYearsOfExperience] = useState(5);
    const [skills, setSkills] = useState('Directing, Script Analysis, Visual Storytelling');
    const [selectedLanguages, setSelectedLanguages] = useState(['Telugu', 'English']);
    const [selectedGenres, setSelectedGenres] = useState(['Thriller', 'Drama']);
    const [willingLocations, setWillingLocations] = useState('Hyderabad, Chennai, Mumbai');
    const [bio, setBio] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const handleToggleRole = (role) => {
        if (secondaryRoles.includes(role)) {
            setSecondaryRoles(secondaryRoles.filter(r => r !== role));
        }
        else {
            setSecondaryRoles([...secondaryRoles, role]);
        }
    };
    const handleToggleLang = (lang) => {
        if (selectedLanguages.includes(lang)) {
            setSelectedLanguages(selectedLanguages.filter(l => l !== lang));
        }
        else {
            setSelectedLanguages([...selectedLanguages, lang]);
        }
    };
    const handleToggleGenre = (genre) => {
        if (selectedGenres.includes(genre)) {
            setSelectedGenres(selectedGenres.filter(g => g !== genre));
        }
        else {
            setSelectedGenres([...selectedGenres, genre]);
        }
    };
    const handleComplete = async () => {
        setSubmitting(true);
        try {
            const skillsArray = skills.split(',').map(s => s.trim()).filter(Boolean);
            const willingArray = willingLocations.split(',').map(w => w.trim()).filter(Boolean);
            await apiRequest('/users/onboarding', {
                method: 'PUT',
                body: JSON.stringify({
                    secondaryRoles,
                    yearsOfExperience,
                    skills: skillsArray,
                    languages: selectedLanguages,
                    genres: selectedGenres,
                    willingToWorkIn: willingArray,
                    bio
                })
            });
            await refreshUser();
            navigate('/feed');
        }
        catch (err) {
            console.error('Onboarding update error:', err);
        }
        finally {
            setSubmitting(false);
        }
    };
    return (_jsx("div", { className: "min-h-screen bg-background text-white flex items-center justify-center p-4", children: _jsxs("div", { className: "w-full max-w-2xl bg-card border border-cardBorder rounded-2xl p-8 shadow-2xl relative", children: [_jsxs("div", { className: "flex items-center justify-between pb-6 border-b border-cardBorder mb-6", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx("div", { className: "w-10 h-10 rounded-xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center", children: _jsx(Sparkles, { className: "w-5 h-5 text-gold-400" }) }), _jsxs("div", { children: [_jsx("h2", { className: "text-lg font-bold text-white", children: "Cinema Profile Onboarding" }), _jsxs("p", { className: "text-xs text-gold-400", children: ["Step ", step, " of 3"] })] })] }), _jsx("button", { onClick: () => navigate('/feed'), className: "text-xs text-gray-500 hover:text-white transition-colors", children: "Skip for now" })] }), step === 1 && (_jsxs("div", { className: "space-y-6 animate-in fade-in", children: [_jsxs("div", { children: [_jsx("h3", { className: "text-sm font-bold text-white mb-2", children: "Secondary Roles & Specializations" }), _jsx("p", { className: "text-xs text-gray-400 mb-3", children: "Select any additional skills or secondary roles you perform." }), _jsx("div", { className: "flex flex-wrap gap-2 max-h-48 overflow-y-auto pr-1", children: ALL_ROLES.slice(0, 18).map((role) => {
                                        const selected = secondaryRoles.includes(role);
                                        return (_jsx("button", { type: "button", onClick: () => handleToggleRole(role), className: `px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${selected
                                                ? 'bg-gold-500/20 border border-gold-500 text-gold-300'
                                                : 'bg-background border border-cardBorder text-gray-300 hover:border-gray-500'}`, children: role }, role));
                                    }) })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-xs font-semibold text-gray-400 mb-1", children: "Years of Industry Experience" }), _jsx("input", { type: "number", min: 0, max: 50, value: yearsOfExperience, onChange: (e) => setYearsOfExperience(parseInt(e.target.value) || 0), className: "w-full bg-background border border-cardBorder rounded-xl p-3 text-xs text-white focus:outline-none focus:border-gold-500/50" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-xs font-semibold text-gray-400 mb-1", children: "Custom Skills (Comma separated)" }), _jsx("input", { type: "text", value: skills, onChange: (e) => setSkills(e.target.value), placeholder: "ARRI Alexa, Color Grading, Anamorphic Lenses, Script Editing", className: "w-full bg-background border border-cardBorder rounded-xl p-3 text-xs text-white focus:outline-none focus:border-gold-500/50" })] })] })), step === 2 && (_jsxs("div", { className: "space-y-6 animate-in fade-in", children: [_jsxs("div", { children: [_jsx("h3", { className: "text-sm font-bold text-white mb-2", children: "Languages Spoken / Worked In" }), _jsx("div", { className: "flex flex-wrap gap-2", children: LANGUAGES.map((lang) => {
                                        const selected = selectedLanguages.includes(lang);
                                        return (_jsx("button", { type: "button", onClick: () => handleToggleLang(lang), className: `px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${selected
                                                ? 'bg-gold-500/20 border border-gold-500 text-gold-300'
                                                : 'bg-background border border-cardBorder text-gray-300 hover:border-gray-500'}`, children: lang }, lang));
                                    }) })] }), _jsxs("div", { children: [_jsx("h3", { className: "text-sm font-bold text-white mb-2", children: "Preferred Genres" }), _jsx("div", { className: "flex flex-wrap gap-2", children: GENRES.slice(0, 10).map((genre) => {
                                        const selected = selectedGenres.includes(genre);
                                        return (_jsx("button", { type: "button", onClick: () => handleToggleGenre(genre), className: `px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${selected
                                                ? 'bg-gold-500/20 border border-gold-500 text-gold-300'
                                                : 'bg-background border border-cardBorder text-gray-300 hover:border-gray-500'}`, children: genre }, genre));
                                    }) })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-xs font-semibold text-gray-400 mb-1", children: "Willing to Work In Cities" }), _jsx("input", { type: "text", value: willingLocations, onChange: (e) => setWillingLocations(e.target.value), placeholder: "Hyderabad, Chennai, Mumbai, Bengaluru", className: "w-full bg-background border border-cardBorder rounded-xl p-3 text-xs text-white focus:outline-none focus:border-gold-500/50" })] })] })), step === 3 && (_jsx("div", { className: "space-y-6 animate-in fade-in", children: _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-bold text-white mb-2", children: "Professional Cinema Bio" }), _jsx("textarea", { value: bio, onChange: (e) => setBio(e.target.value), rows: 5, placeholder: "Describe your film vision, signature style, major past achievements, or current opportunities you are seeking...", className: "w-full bg-background border border-cardBorder rounded-xl p-3 text-xs text-white focus:outline-none focus:border-gold-500/50 font-sans" })] }) })), _jsxs("div", { className: "flex justify-between items-center pt-6 border-t border-cardBorder mt-8", children: [step > 1 ? (_jsx("button", { onClick: () => setStep(step - 1), className: "px-4 py-2 rounded-xl text-xs font-semibold text-gray-400 hover:text-white transition-colors", children: "Back" })) : _jsx("div", {}), step < 3 ? (_jsxs("button", { onClick: () => setStep(step + 1), className: "px-6 py-2.5 rounded-xl text-xs font-bold text-black bg-gradient-to-r from-gold-400 to-yellow-500 hover:from-yellow-400 hover:to-gold-500 transition-all flex items-center gap-1.5 shadow-md", children: [_jsx("span", { children: "Next Step" }), _jsx(ChevronRight, { className: "w-4 h-4" })] })) : (_jsx("button", { onClick: handleComplete, disabled: submitting, className: "px-6 py-2.5 rounded-xl text-xs font-bold text-black bg-gradient-to-r from-gold-400 to-yellow-500 hover:from-yellow-400 hover:to-gold-500 transition-all shadow-lg", children: submitting ? 'Saving Profile...' : 'Complete Onboarding' }))] })] }) }));
};
