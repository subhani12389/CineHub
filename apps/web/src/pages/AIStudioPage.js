import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import React, { useState } from 'react';
import { apiRequest } from '../api/client';
import { Sparkles, Calculator, BookOpen, Sliders } from 'lucide-react';
export const AIStudioPage = () => {
    const [activeModule, setActiveModule] = useState('BUDGET');
    // AI Budget Estimator Inputs
    const [budgetStep, setBudgetStep] = useState(1);
    const [storyline, setStoryline] = useState('An investigative thriller set in Hyderabad where a whistleblower vanishes 12 hours before a major trial.');
    const [genre, setGenre] = useState('Thriller');
    const [shootingDays, setShootingDays] = useState(30);
    const [city, setCity] = useState('Hyderabad');
    const [knownActorsCount, setKnownActorsCount] = useState(2);
    const [vfxRequirement, setVfxRequirement] = useState('MODERATE');
    const [budgetResult, setBudgetResult] = useState(null);
    const [calculatingBudget, setCalculatingBudget] = useState(false);
    // What-If Simulator Inputs
    const [simDaysChange, setSimDaysChange] = useState(-5);
    const [simVfxReduction, setSimVfxReduction] = useState(20);
    const [simResult, setSimResult] = useState(null);
    // Story Assistant Inputs
    const [storyMode, setStoryMode] = useState('IM_STUCK');
    const [storyResult, setStoryResult] = useState(null);
    const [generatingStory, setGeneratingStory] = useState(false);
    // Trailer Blueprint State
    const [trailerResult, setTrailerResult] = useState(null);
    const [generatingTrailer, setGeneratingTrailer] = useState(false);
    const handleCalculateBudget = async () => {
        setCalculatingBudget(true);
        try {
            const res = await apiRequest('/ai/budget-estimate', {
                method: 'POST',
                body: JSON.stringify({
                    storyline,
                    genre,
                    language: 'Telugu',
                    format: 'FEATURE_FILM',
                    productionScale: 'Medium',
                    castCount: 8,
                    knownActorsCount,
                    crewCount: 25,
                    locationsCount: 6,
                    shootingDays,
                    vfxRequirement,
                    city
                })
            });
            if (res.success && res.estimate) {
                setBudgetResult(res.estimate);
            }
        }
        catch (err) {
            console.error('AI Budget error:', err);
        }
        finally {
            setCalculatingBudget(false);
        }
    };
    const handleSimulateWhatIf = async () => {
        if (!budgetResult)
            return;
        try {
            const res = await apiRequest('/ai/what-if', {
                method: 'POST',
                body: JSON.stringify({
                    baseEstimate: budgetResult,
                    shootingDaysChange: simDaysChange,
                    vfxReductionPercentage: simVfxReduction
                })
            });
            if (res.success && res.simulation) {
                setSimResult(res.simulation);
            }
        }
        catch (err) {
            console.error('What-If error:', err);
        }
    };
    const handleRunStoryAssistant = async () => {
        setGeneratingStory(true);
        try {
            const res = await apiRequest('/ai/story-assistant', {
                method: 'POST',
                body: JSON.stringify({
                    storyline,
                    mode: storyMode
                })
            });
            if (res.success && res.analysis) {
                setStoryResult(res.analysis);
            }
        }
        catch (err) {
            console.error('Story assistant error:', err);
        }
        finally {
            setGeneratingStory(false);
        }
    };
    const handleGenerateTrailer = async () => {
        setGeneratingTrailer(true);
        try {
            const res = await apiRequest('/ai/trailer-blueprint', {
                method: 'POST',
                body: JSON.stringify({
                    title: 'Shadows of Hyderabad',
                    logline: storyline,
                    genre: 'Thriller'
                })
            });
            if (res.success && res.blueprint) {
                setTrailerResult(res.blueprint);
            }
        }
        catch (err) {
            console.error('Trailer error:', err);
        }
        finally {
            setGeneratingTrailer(false);
        }
    };
    return (_jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8", children: [_jsx("div", { className: "glass-card rounded-2xl p-6 border border-cardBorder mb-8 relative overflow-hidden", children: _jsxs("div", { className: "flex flex-col md:flex-row items-start md:items-center justify-between gap-4", children: [_jsxs("div", { children: [_jsxs("div", { className: "flex items-center gap-2 text-gold-400 text-xs font-bold uppercase tracking-wider mb-1", children: [_jsx(Sparkles, { className: "w-4 h-4" }), " Modular Intelligence Engine"] }), _jsx("h1", { className: "text-2xl sm:text-3xl font-extrabold text-white", children: "CineHub AI Studio" }), _jsx("p", { className: "text-xs text-gray-400 mt-1 max-w-xl", children: "AI budget estimation, screenplay critique, beat-by-beat trailer blueprints, and crew planning." })] }), _jsxs("div", { className: "flex items-center gap-2 bg-background p-1.5 rounded-xl border border-cardBorder overflow-x-auto", children: [_jsx("button", { onClick: () => setActiveModule('BUDGET'), className: `px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${activeModule === 'BUDGET' ? 'bg-gold-500 text-black shadow-md' : 'text-gray-400 hover:text-white'}`, children: "Budget Estimator" }), _jsx("button", { onClick: () => setActiveModule('STORY'), className: `px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${activeModule === 'STORY' ? 'bg-gold-500 text-black shadow-md' : 'text-gray-400 hover:text-white'}`, children: "Story Assistant" }), _jsx("button", { onClick: () => setActiveModule('TRAILER'), className: `px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${activeModule === 'TRAILER' ? 'bg-gold-500 text-black shadow-md' : 'text-gray-400 hover:text-white'}`, children: "Trailer Blueprint" })] })] }) }), activeModule === 'BUDGET' && (_jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-8", children: [_jsxs("div", { className: "lg:col-span-5 glass-card p-6 rounded-2xl border border-cardBorder space-y-4", children: [_jsxs("h3", { className: "text-sm font-bold text-white flex items-center gap-2 mb-4", children: [_jsx(Calculator, { className: "w-4 h-4 text-gold-400" }), " Guided Production Parameters"] }), _jsxs("div", { children: [_jsx("label", { className: "block text-xs font-semibold text-gray-400 mb-1", children: "Storyline / Pitch" }), _jsx("textarea", { value: storyline, onChange: (e) => setStoryline(e.target.value), rows: 3, className: "w-full bg-background border border-cardBorder rounded-xl p-3 text-xs text-white focus:outline-none font-sans" })] }), _jsxs("div", { className: "grid grid-cols-2 gap-3", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-xs font-semibold text-gray-400 mb-1", children: "Shooting Days" }), _jsx("input", { type: "number", value: shootingDays, onChange: (e) => setShootingDays(parseInt(e.target.value) || 1), className: "w-full bg-background border border-cardBorder rounded-xl p-2.5 text-xs text-white focus:outline-none" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-xs font-semibold text-gray-400 mb-1", children: "Principal City" }), _jsxs("select", { value: city, onChange: (e) => setCity(e.target.value), className: "w-full bg-background border border-cardBorder rounded-xl p-2.5 text-xs text-white focus:outline-none", children: [_jsx("option", { value: "Hyderabad", children: "Hyderabad" }), _jsx("option", { value: "Mumbai", children: "Mumbai" }), _jsx("option", { value: "Chennai", children: "Chennai" }), _jsx("option", { value: "Bengaluru", children: "Bengaluru" })] })] })] }), _jsxs("div", { className: "grid grid-cols-2 gap-3", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-xs font-semibold text-gray-400 mb-1", children: "Star / Known Cast Count" }), _jsx("input", { type: "number", value: knownActorsCount, onChange: (e) => setKnownActorsCount(parseInt(e.target.value) || 0), className: "w-full bg-background border border-cardBorder rounded-xl p-2.5 text-xs text-white focus:outline-none" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-xs font-semibold text-gray-400 mb-1", children: "VFX Workload" }), _jsxs("select", { value: vfxRequirement, onChange: (e) => setVfxRequirement(e.target.value), className: "w-full bg-background border border-cardBorder rounded-xl p-2.5 text-xs text-white focus:outline-none", children: [_jsx("option", { value: "LIGHT", children: "Light VFX" }), _jsx("option", { value: "MODERATE", children: "Moderate VFX" }), _jsx("option", { value: "HEAVY", children: "Heavy CGI / VFX" })] })] })] }), _jsxs("button", { onClick: handleCalculateBudget, disabled: calculatingBudget, className: "w-full py-3 rounded-xl bg-gradient-to-r from-gold-400 to-yellow-500 text-black font-bold text-xs shadow-md mt-4 flex items-center justify-center gap-2", children: [_jsx(Sparkles, { className: "w-4 h-4" }), _jsx("span", { children: calculatingBudget ? 'Computing Budget Estimate...' : 'Calculate AI Production Budget' })] })] }), _jsx("div", { className: "lg:col-span-7 space-y-6", children: budgetResult ? (_jsxs(_Fragment, { children: [_jsxs("div", { className: "glass-card p-6 rounded-2xl border border-cardBorder", children: [_jsxs("div", { className: "flex justify-between items-start mb-4", children: [_jsxs("div", { children: [_jsx("span", { className: "text-[10px] text-gray-400 font-bold uppercase tracking-wider", children: "Estimated Budget Range" }), _jsxs("h2", { className: "text-3xl font-extrabold text-white mt-1", children: ["\u20B9", (budgetResult.estimatedMin / 100000).toFixed(1), "L \u2013 \u20B9", (budgetResult.estimatedMax / 100000).toFixed(1), "L INR"] })] }), _jsxs("span", { className: "text-xs px-3 py-1 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold", children: ["Confidence: ", budgetResult.confidence] })] }), _jsx("h4", { className: "text-xs font-bold text-white uppercase tracking-wider mb-3", children: "Cost Breakdown" }), _jsx("div", { className: "space-y-2 mb-6", children: budgetResult.breakdown?.map((b) => (_jsxs("div", { className: "flex justify-between items-center text-xs", children: [_jsxs("span", { className: "text-gray-300", children: [b.category, " (", b.percentage, "%)"] }), _jsxs("span", { className: "font-mono text-gold-400 font-semibold", children: ["\u20B9", (b.estimatedMinAmount / 100000).toFixed(1), "L - \u20B9", (b.estimatedMaxAmount / 100000).toFixed(1), "L"] })] }, b.category))) }), _jsx("p", { className: "text-[11px] text-gray-400 italic border-t border-cardBorder pt-3", children: budgetResult.disclaimer })] }), _jsxs("div", { className: "glass-card p-6 rounded-2xl border border-cardBorder", children: [_jsxs("h3", { className: "text-sm font-bold text-white flex items-center gap-2 mb-4", children: [_jsx(Sliders, { className: "w-4 h-4 text-gold-400" }), " Interactive What-If Budget Simulator"] }), _jsxs("div", { className: "grid grid-cols-2 gap-4 mb-4", children: [_jsxs("div", { children: [_jsxs("label", { className: "block text-xs font-semibold text-gray-400 mb-1", children: ["Adjust Shooting Days (", simDaysChange, " days)"] }), _jsx("input", { type: "range", min: "-15", max: "15", value: simDaysChange, onChange: (e) => setSimDaysChange(parseInt(e.target.value)), className: "w-full" })] }), _jsxs("div", { children: [_jsxs("label", { className: "block text-xs font-semibold text-gray-400 mb-1", children: ["Reduce VFX Workload (", simVfxReduction, "%)"] }), _jsx("input", { type: "range", min: "0", max: "50", value: simVfxReduction, onChange: (e) => setSimVfxReduction(parseInt(e.target.value)), className: "w-full" })] })] }), _jsx("button", { onClick: handleSimulateWhatIf, className: "w-full py-2.5 bg-cardHover border border-cardBorder hover:border-gold-500/40 text-gold-400 font-bold text-xs rounded-xl flex items-center justify-center gap-2", children: _jsx("span", { children: "Simulate Assumption Changes" }) }), simResult && (_jsxs("div", { className: "mt-4 p-4 rounded-xl bg-gold-500/10 border border-gold-500/30 text-xs", children: [_jsx("h4", { className: "font-bold text-white mb-1", children: "Modified Range:" }), _jsxs("p", { className: "text-lg font-extrabold text-gold-400", children: ["\u20B9", (simResult.modifiedEstimate.estimatedMin / 100000).toFixed(1), "L \u2013 \u20B9", (simResult.modifiedEstimate.estimatedMax / 100000).toFixed(1), "L INR"] }), _jsx("p", { className: "text-gray-300 mt-2", children: simResult.deltaExplanation })] }))] })] })) : (_jsx("div", { className: "glass-card p-12 rounded-2xl border border-cardBorder text-center text-gray-400 text-xs", children: "Fill in the production parameters on the left and click \"Calculate AI Production Budget\" to generate an estimate." })) })] })), activeModule === 'STORY' && (_jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-8", children: [_jsxs("div", { className: "lg:col-span-5 glass-card p-6 rounded-2xl border border-cardBorder space-y-4", children: [_jsxs("h3", { className: "text-sm font-bold text-white flex items-center gap-2 mb-4", children: [_jsx(BookOpen, { className: "w-4 h-4 text-gold-400" }), " Story Assistant Mode"] }), _jsx("div", { className: "flex gap-2 mb-4", children: ['IM_STUCK', 'PLOT_HOLES', 'CHARACTER_DEVELOPMENT'].map((m) => (_jsx("button", { onClick: () => setStoryMode(m), className: `flex-1 py-2 text-[10px] font-bold rounded-lg ${storyMode === m ? 'bg-gold-500 text-black' : 'bg-background border border-cardBorder text-gray-400'}`, children: m === 'IM_STUCK' ? "I'm Stuck Mode" : m }, m))) }), _jsx("textarea", { value: storyline, onChange: (e) => setStoryline(e.target.value), rows: 6, className: "w-full bg-background border border-cardBorder rounded-xl p-3 text-xs text-white focus:outline-none font-sans" }), _jsx("button", { onClick: handleRunStoryAssistant, disabled: generatingStory, className: "w-full py-3 rounded-xl bg-gradient-to-r from-gold-400 to-yellow-500 text-black font-bold text-xs shadow-md", children: generatingStory ? 'Analyzing Screenplay...' : 'Run Story Assistant' })] }), _jsx("div", { className: "lg:col-span-7", children: storyResult ? (_jsxs("div", { className: "glass-card p-6 rounded-2xl border border-cardBorder space-y-4 text-xs", children: [_jsx("h3", { className: "text-sm font-bold text-gold-400", children: "Narrative Critique" }), _jsx("p", { className: "text-gray-200 font-sans leading-relaxed", children: storyResult.critique }), _jsx("h4", { className: "font-bold text-white pt-2 border-t border-cardBorder", children: "Suggestions:" }), _jsx("ul", { className: "list-disc list-inside space-y-1 text-gray-300", children: storyResult.suggestions?.map((s, idx) => _jsx("li", { children: s }, idx)) }), _jsx("h4", { className: "font-bold text-white pt-2 border-t border-cardBorder", children: "Alternative Directions:" }), _jsx("ul", { className: "list-disc list-inside space-y-1 text-gold-300", children: storyResult.alternativeDirections?.map((a, idx) => _jsx("li", { children: a }, idx)) })] })) : (_jsx("div", { className: "glass-card p-12 rounded-2xl border border-cardBorder text-center text-gray-400 text-xs", children: "Click \"Run Story Assistant\" to get screenplay critique and alternative plot choices." })) })] })), activeModule === 'TRAILER' && (_jsxs("div", { className: "glass-card p-6 rounded-2xl border border-cardBorder space-y-6", children: [_jsxs("div", { className: "flex justify-between items-center pb-4 border-b border-cardBorder", children: [_jsxs("div", { children: [_jsx("h3", { className: "text-sm font-bold text-white", children: "Generate Beat-by-Beat Trailer Blueprint" }), _jsx("p", { className: "text-xs text-gray-400", children: "Creates an opening hook, 20s mark, emotional peak, and shot list outline." })] }), _jsx("button", { onClick: handleGenerateTrailer, disabled: generatingTrailer, className: "px-6 py-2.5 rounded-xl bg-gradient-to-r from-gold-400 to-yellow-500 text-black font-bold text-xs shadow-md", children: generatingTrailer ? 'Generating Blueprint...' : 'Generate Blueprint' })] }), trailerResult && (_jsxs("div", { className: "space-y-4 text-xs", children: [_jsxs("div", { className: "p-4 rounded-xl bg-cardHover border border-cardBorder/60", children: [_jsx("h4", { className: "font-bold text-gold-400 mb-1", children: "Opening Hook (0:00 - 0:10)" }), _jsx("p", { className: "text-gray-200", children: trailerResult.openingHook })] }), _jsxs("div", { className: "p-4 rounded-xl bg-cardHover border border-cardBorder/60", children: [_jsx("h4", { className: "font-bold text-gold-400 mb-1", children: "Voiceover Script" }), _jsxs("p", { className: "text-gray-200 italic font-serif", children: ["\"", trailerResult.voiceoverScript, "\""] })] }), _jsxs("div", { className: "p-4 rounded-xl bg-cardHover border border-cardBorder/60", children: [_jsx("h4", { className: "font-bold text-gold-400 mb-2", children: "Shot Sequence Breakdown" }), _jsx("div", { className: "space-y-2", children: trailerResult.shotSequence?.map((shot) => (_jsxs("div", { className: "flex justify-between items-center text-[11px] border-b border-cardBorder/40 pb-1", children: [_jsxs("span", { className: "font-bold text-white", children: ["Shot #", shot.shotNumber, " [", shot.shotType, "]"] }), _jsx("span", { className: "text-gray-300", children: shot.description })] }, shot.shotNumber))) })] })] }))] }))] }));
};
