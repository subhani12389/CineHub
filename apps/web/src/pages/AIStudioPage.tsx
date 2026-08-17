import React, { useState } from 'react';
import { apiRequest } from '../api/client';
import {
  Sparkles,
  Calculator,
  BookOpen,
  Film,
  Users,
  CheckCircle2,
  AlertCircle,
  Sliders,
  Play,
  ArrowRight,
  TrendingDown,
  Activity
} from 'lucide-react';

export const AIStudioPage: React.FC = () => {
  const [activeModule, setActiveModule] = useState<'BUDGET' | 'STORY' | 'TRAILER' | 'CREW' | 'HEALTH'>('BUDGET');

  // AI Budget Estimator Inputs
  const [budgetStep, setBudgetStep] = useState(1);
  const [storyline, setStoryline] = useState('An investigative thriller set in Hyderabad where a whistleblower vanishes 12 hours before a major trial.');
  const [genre, setGenre] = useState('Thriller');
  const [shootingDays, setShootingDays] = useState(30);
  const [city, setCity] = useState('Hyderabad');
  const [knownActorsCount, setKnownActorsCount] = useState(2);
  const [vfxRequirement, setVfxRequirement] = useState('MODERATE');

  const [budgetResult, setBudgetResult] = useState<any>(null);
  const [calculatingBudget, setCalculatingBudget] = useState(false);

  // What-If Simulator Inputs
  const [simDaysChange, setSimDaysChange] = useState(-5);
  const [simVfxReduction, setSimVfxReduction] = useState(20);
  const [simResult, setSimResult] = useState<any>(null);

  // Story Assistant Inputs
  const [storyMode, setStoryMode] = useState<'IM_STUCK' | 'PLOT_HOLES' | 'CHARACTER_DEVELOPMENT'>('IM_STUCK');
  const [storyResult, setStoryResult] = useState<any>(null);
  const [generatingStory, setGeneratingStory] = useState(false);

  // Trailer Blueprint State
  const [trailerResult, setTrailerResult] = useState<any>(null);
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
    } catch (err) {
      console.error('AI Budget error:', err);
    } finally {
      setCalculatingBudget(false);
    }
  };

  const handleSimulateWhatIf = async () => {
    if (!budgetResult) return;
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
    } catch (err) {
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
    } catch (err) {
      console.error('Story assistant error:', err);
    } finally {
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
    } catch (err) {
      console.error('Trailer error:', err);
    } finally {
      setGeneratingTrailer(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Banner */}
      <div className="glass-card rounded-2xl p-6 border border-cardBorder mb-8 relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-gold-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Sparkles className="w-4 h-4" /> Modular Intelligence Engine
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">CineHub AI Studio</h1>
            <p className="text-xs text-gray-400 mt-1 max-w-xl">
              AI budget estimation, screenplay critique, beat-by-beat trailer blueprints, and crew planning.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-background p-1.5 rounded-xl border border-cardBorder overflow-x-auto">
            <button
              onClick={() => setActiveModule('BUDGET')}
              className={`px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                activeModule === 'BUDGET' ? 'bg-gold-500 text-black shadow-md' : 'text-gray-400 hover:text-white'
              }`}
            >
              Budget Estimator
            </button>

            <button
              onClick={() => setActiveModule('STORY')}
              className={`px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                activeModule === 'STORY' ? 'bg-gold-500 text-black shadow-md' : 'text-gray-400 hover:text-white'
              }`}
            >
              Story Assistant
            </button>

            <button
              onClick={() => setActiveModule('TRAILER')}
              className={`px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                activeModule === 'TRAILER' ? 'bg-gold-500 text-black shadow-md' : 'text-gray-400 hover:text-white'
              }`}
            >
              Trailer Blueprint
            </button>
          </div>
        </div>
      </div>

      {/* Module 1: AI Budget Estimator & What-If Simulator */}
      {activeModule === 'BUDGET' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Input Guided Form */}
          <div className="lg:col-span-5 glass-card p-6 rounded-2xl border border-cardBorder space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-4">
              <Calculator className="w-4 h-4 text-gold-400" /> Guided Production Parameters
            </h3>

            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1">Storyline / Pitch</label>
              <textarea
                value={storyline}
                onChange={(e) => setStoryline(e.target.value)}
                rows={3}
                className="w-full bg-background border border-cardBorder rounded-xl p-3 text-xs text-white focus:outline-none font-sans"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1">Shooting Days</label>
                <input
                  type="number"
                  value={shootingDays}
                  onChange={(e) => setShootingDays(parseInt(e.target.value) || 1)}
                  className="w-full bg-background border border-cardBorder rounded-xl p-2.5 text-xs text-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1">Principal City</label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-background border border-cardBorder rounded-xl p-2.5 text-xs text-white focus:outline-none"
                >
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Chennai">Chennai</option>
                  <option value="Bengaluru">Bengaluru</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1">Star / Known Cast Count</label>
                <input
                  type="number"
                  value={knownActorsCount}
                  onChange={(e) => setKnownActorsCount(parseInt(e.target.value) || 0)}
                  className="w-full bg-background border border-cardBorder rounded-xl p-2.5 text-xs text-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1">VFX Workload</label>
                <select
                  value={vfxRequirement}
                  onChange={(e) => setVfxRequirement(e.target.value)}
                  className="w-full bg-background border border-cardBorder rounded-xl p-2.5 text-xs text-white focus:outline-none"
                >
                  <option value="LIGHT">Light VFX</option>
                  <option value="MODERATE">Moderate VFX</option>
                  <option value="HEAVY">Heavy CGI / VFX</option>
                </select>
              </div>
            </div>

            <button
              onClick={handleCalculateBudget}
              disabled={calculatingBudget}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-gold-400 to-yellow-500 text-black font-bold text-xs shadow-md mt-4 flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>{calculatingBudget ? 'Computing Budget Estimate...' : 'Calculate AI Production Budget'}</span>
            </button>
          </div>

          {/* Results Output & Simulator */}
          <div className="lg:col-span-7 space-y-6">
            {budgetResult ? (
              <>
                <div className="glass-card p-6 rounded-2xl border border-cardBorder">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Estimated Budget Range</span>
                      <h2 className="text-3xl font-extrabold text-white mt-1">
                        ₹{(budgetResult.estimatedMin / 100000).toFixed(1)}L – ₹{(budgetResult.estimatedMax / 100000).toFixed(1)}L INR
                      </h2>
                    </div>
                    <span className="text-xs px-3 py-1 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold">
                      Confidence: {budgetResult.confidence}
                    </span>
                  </div>

                  {/* Category Percentages */}
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Cost Breakdown</h4>
                  <div className="space-y-2 mb-6">
                    {budgetResult.breakdown?.map((b: any) => (
                      <div key={b.category} className="flex justify-between items-center text-xs">
                        <span className="text-gray-300">{b.category} ({b.percentage}%)</span>
                        <span className="font-mono text-gold-400 font-semibold">
                          ₹{(b.estimatedMinAmount / 100000).toFixed(1)}L - ₹{(b.estimatedMaxAmount / 100000).toFixed(1)}L
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="text-[11px] text-gray-400 italic border-t border-cardBorder pt-3">{budgetResult.disclaimer}</p>
                </div>

                {/* What-If Simulator */}
                <div className="glass-card p-6 rounded-2xl border border-cardBorder">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-4">
                    <Sliders className="w-4 h-4 text-gold-400" /> Interactive What-If Budget Simulator
                  </h3>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-1">Adjust Shooting Days ({simDaysChange} days)</label>
                      <input
                        type="range"
                        min="-15"
                        max="15"
                        value={simDaysChange}
                        onChange={(e) => setSimDaysChange(parseInt(e.target.value))}
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-1">Reduce VFX Workload ({simVfxReduction}%)</label>
                      <input
                        type="range"
                        min="0"
                        max="50"
                        value={simVfxReduction}
                        onChange={(e) => setSimVfxReduction(parseInt(e.target.value))}
                        className="w-full"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleSimulateWhatIf}
                    className="w-full py-2.5 bg-cardHover border border-cardBorder hover:border-gold-500/40 text-gold-400 font-bold text-xs rounded-xl flex items-center justify-center gap-2"
                  >
                    <span>Simulate Assumption Changes</span>
                  </button>

                  {simResult && (
                    <div className="mt-4 p-4 rounded-xl bg-gold-500/10 border border-gold-500/30 text-xs">
                      <h4 className="font-bold text-white mb-1">Modified Range:</h4>
                      <p className="text-lg font-extrabold text-gold-400">
                        ₹{(simResult.modifiedEstimate.estimatedMin / 100000).toFixed(1)}L – ₹{(simResult.modifiedEstimate.estimatedMax / 100000).toFixed(1)}L INR
                      </p>
                      <p className="text-gray-300 mt-2">{simResult.deltaExplanation}</p>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="glass-card p-12 rounded-2xl border border-cardBorder text-center text-gray-400 text-xs">
                Fill in the production parameters on the left and click "Calculate AI Production Budget" to generate an estimate.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Module 2: AI Story Assistant */}
      {activeModule === 'STORY' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 glass-card p-6 rounded-2xl border border-cardBorder space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-4">
              <BookOpen className="w-4 h-4 text-gold-400" /> Story Assistant Mode
            </h3>

            <div className="flex gap-2 mb-4">
              {(['IM_STUCK', 'PLOT_HOLES', 'CHARACTER_DEVELOPMENT'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setStoryMode(m)}
                  className={`flex-1 py-2 text-[10px] font-bold rounded-lg ${
                    storyMode === m ? 'bg-gold-500 text-black' : 'bg-background border border-cardBorder text-gray-400'
                  }`}
                >
                  {m === 'IM_STUCK' ? "I'm Stuck Mode" : m}
                </button>
              ))}
            </div>

            <textarea
              value={storyline}
              onChange={(e) => setStoryline(e.target.value)}
              rows={6}
              className="w-full bg-background border border-cardBorder rounded-xl p-3 text-xs text-white focus:outline-none font-sans"
            />

            <button
              onClick={handleRunStoryAssistant}
              disabled={generatingStory}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-gold-400 to-yellow-500 text-black font-bold text-xs shadow-md"
            >
              {generatingStory ? 'Analyzing Screenplay...' : 'Run Story Assistant'}
            </button>
          </div>

          <div className="lg:col-span-7">
            {storyResult ? (
              <div className="glass-card p-6 rounded-2xl border border-cardBorder space-y-4 text-xs">
                <h3 className="text-sm font-bold text-gold-400">Narrative Critique</h3>
                <p className="text-gray-200 font-sans leading-relaxed">{storyResult.critique}</p>

                <h4 className="font-bold text-white pt-2 border-t border-cardBorder">Suggestions:</h4>
                <ul className="list-disc list-inside space-y-1 text-gray-300">
                  {storyResult.suggestions?.map((s: string, idx: number) => <li key={idx}>{s}</li>)}
                </ul>

                <h4 className="font-bold text-white pt-2 border-t border-cardBorder">Alternative Directions:</h4>
                <ul className="list-disc list-inside space-y-1 text-gold-300">
                  {storyResult.alternativeDirections?.map((a: string, idx: number) => <li key={idx}>{a}</li>)}
                </ul>
              </div>
            ) : (
              <div className="glass-card p-12 rounded-2xl border border-cardBorder text-center text-gray-400 text-xs">
                Click "Run Story Assistant" to get screenplay critique and alternative plot choices.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Module 3: AI Trailer Blueprint */}
      {activeModule === 'TRAILER' && (
        <div className="glass-card p-6 rounded-2xl border border-cardBorder space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-cardBorder">
            <div>
              <h3 className="text-sm font-bold text-white">Generate Beat-by-Beat Trailer Blueprint</h3>
              <p className="text-xs text-gray-400">Creates an opening hook, 20s mark, emotional peak, and shot list outline.</p>
            </div>
            <button
              onClick={handleGenerateTrailer}
              disabled={generatingTrailer}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-gold-400 to-yellow-500 text-black font-bold text-xs shadow-md"
            >
              {generatingTrailer ? 'Generating Blueprint...' : 'Generate Blueprint'}
            </button>
          </div>

          {trailerResult && (
            <div className="space-y-4 text-xs">
              <div className="p-4 rounded-xl bg-cardHover border border-cardBorder/60">
                <h4 className="font-bold text-gold-400 mb-1">Opening Hook (0:00 - 0:10)</h4>
                <p className="text-gray-200">{trailerResult.openingHook}</p>
              </div>

              <div className="p-4 rounded-xl bg-cardHover border border-cardBorder/60">
                <h4 className="font-bold text-gold-400 mb-1">Voiceover Script</h4>
                <p className="text-gray-200 italic font-serif">"{trailerResult.voiceoverScript}"</p>
              </div>

              <div className="p-4 rounded-xl bg-cardHover border border-cardBorder/60">
                <h4 className="font-bold text-gold-400 mb-2">Shot Sequence Breakdown</h4>
                <div className="space-y-2">
                  {trailerResult.shotSequence?.map((shot: any) => (
                    <div key={shot.shotNumber} className="flex justify-between items-center text-[11px] border-b border-cardBorder/40 pb-1">
                      <span className="font-bold text-white">Shot #{shot.shotNumber} [{shot.shotType}]</span>
                      <span className="text-gray-300">{shot.description}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
