import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../api/client';
import { ALL_ROLES, GENRES, LANGUAGES, EXPERIENCE_LEVELS } from '@cinehub/shared';
import { Film, CheckCircle2, ChevronRight, Sparkles, MapPin, Briefcase, Award } from 'lucide-react';

export const OnboardingPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, refreshUser } = useAuth();

  const [step, setStep] = useState(1);

  const [secondaryRoles, setSecondaryRoles] = useState<string[]>(['Screenwriter']);
  const [yearsOfExperience, setYearsOfExperience] = useState(5);
  const [skills, setSkills] = useState('Directing, Script Analysis, Visual Storytelling');
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>(['Telugu', 'English']);
  const [selectedGenres, setSelectedGenres] = useState<string[]>(['Thriller', 'Drama']);
  const [willingLocations, setWillingLocations] = useState('Hyderabad, Chennai, Mumbai');
  const [bio, setBio] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleToggleRole = (role: string) => {
    if (secondaryRoles.includes(role)) {
      setSecondaryRoles(secondaryRoles.filter(r => r !== role));
    } else {
      setSecondaryRoles([...secondaryRoles, role]);
    }
  };

  const handleToggleLang = (lang: string) => {
    if (selectedLanguages.includes(lang)) {
      setSelectedLanguages(selectedLanguages.filter(l => l !== lang));
    } else {
      setSelectedLanguages([...selectedLanguages, lang]);
    }
  };

  const handleToggleGenre = (genre: string) => {
    if (selectedGenres.includes(genre)) {
      setSelectedGenres(selectedGenres.filter(g => g !== genre));
    } else {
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
    } catch (err) {
      console.error('Onboarding update error:', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-white flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-card border border-cardBorder rounded-2xl p-8 shadow-2xl relative">
        {/* Step Indicator Header */}
        <div className="flex items-center justify-between pb-6 border-b border-cardBorder mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Cinema Profile Onboarding</h2>
              <p className="text-xs text-gold-400">Step {step} of 3</p>
            </div>
          </div>

          <button
            onClick={() => navigate('/feed')}
            className="text-xs text-gray-500 hover:text-white transition-colors"
          >
            Skip for now
          </button>
        </div>

        {/* Step 1: Secondary Roles & Experience */}
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in">
            <div>
              <h3 className="text-sm font-bold text-white mb-2">Secondary Roles & Specializations</h3>
              <p className="text-xs text-gray-400 mb-3">Select any additional skills or secondary roles you perform.</p>
              <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto pr-1">
                {ALL_ROLES.slice(0, 18).map((role) => {
                  const selected = secondaryRoles.includes(role);
                  return (
                    <button
                      type="button"
                      key={role}
                      onClick={() => handleToggleRole(role)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        selected
                          ? 'bg-gold-500/20 border border-gold-500 text-gold-300'
                          : 'bg-background border border-cardBorder text-gray-300 hover:border-gray-500'
                      }`}
                    >
                      {role}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1">Years of Industry Experience</label>
              <input
                type="number"
                min={0}
                max={50}
                value={yearsOfExperience}
                onChange={(e) => setYearsOfExperience(parseInt(e.target.value) || 0)}
                className="w-full bg-background border border-cardBorder rounded-xl p-3 text-xs text-white focus:outline-none focus:border-gold-500/50"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1">Custom Skills (Comma separated)</label>
              <input
                type="text"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                placeholder="ARRI Alexa, Color Grading, Anamorphic Lenses, Script Editing"
                className="w-full bg-background border border-cardBorder rounded-xl p-3 text-xs text-white focus:outline-none focus:border-gold-500/50"
              />
            </div>
          </div>
        )}

        {/* Step 2: Languages, Genres & Work Locations */}
        {step === 2 && (
          <div className="space-y-6 animate-in fade-in">
            <div>
              <h3 className="text-sm font-bold text-white mb-2">Languages Spoken / Worked In</h3>
              <div className="flex flex-wrap gap-2">
                {LANGUAGES.map((lang) => {
                  const selected = selectedLanguages.includes(lang);
                  return (
                    <button
                      type="button"
                      key={lang}
                      onClick={() => handleToggleLang(lang)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        selected
                          ? 'bg-gold-500/20 border border-gold-500 text-gold-300'
                          : 'bg-background border border-cardBorder text-gray-300 hover:border-gray-500'
                      }`}
                    >
                      {lang}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white mb-2">Preferred Genres</h3>
              <div className="flex flex-wrap gap-2">
                {GENRES.slice(0, 10).map((genre) => {
                  const selected = selectedGenres.includes(genre);
                  return (
                    <button
                      type="button"
                      key={genre}
                      onClick={() => handleToggleGenre(genre)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        selected
                          ? 'bg-gold-500/20 border border-gold-500 text-gold-300'
                          : 'bg-background border border-cardBorder text-gray-300 hover:border-gray-500'
                      }`}
                    >
                      {genre}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1">Willing to Work In Cities</label>
              <input
                type="text"
                value={willingLocations}
                onChange={(e) => setWillingLocations(e.target.value)}
                placeholder="Hyderabad, Chennai, Mumbai, Bengaluru"
                className="w-full bg-background border border-cardBorder rounded-xl p-3 text-xs text-white focus:outline-none focus:border-gold-500/50"
              />
            </div>
          </div>
        )}

        {/* Step 3: Bio Summary */}
        {step === 3 && (
          <div className="space-y-6 animate-in fade-in">
            <div>
              <label className="block text-sm font-bold text-white mb-2">Professional Cinema Bio</label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={5}
                placeholder="Describe your film vision, signature style, major past achievements, or current opportunities you are seeking..."
                className="w-full bg-background border border-cardBorder rounded-xl p-3 text-xs text-white focus:outline-none focus:border-gold-500/50 font-sans"
              />
            </div>
          </div>
        )}

        {/* Action Controls */}
        <div className="flex justify-between items-center pt-6 border-t border-cardBorder mt-8">
          {step > 1 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-400 hover:text-white transition-colors"
            >
              Back
            </button>
          ) : <div />}

          {step < 3 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="px-6 py-2.5 rounded-xl text-xs font-bold text-black bg-gradient-to-r from-gold-400 to-yellow-500 hover:from-yellow-400 hover:to-gold-500 transition-all flex items-center gap-1.5 shadow-md"
            >
              <span>Next Step</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleComplete}
              disabled={submitting}
              className="px-6 py-2.5 rounded-xl text-xs font-bold text-black bg-gradient-to-r from-gold-400 to-yellow-500 hover:from-yellow-400 hover:to-gold-500 transition-all shadow-lg"
            >
              {submitting ? 'Saving Profile...' : 'Complete Onboarding'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
