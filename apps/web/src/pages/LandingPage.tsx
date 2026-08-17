import React from 'react';
import { Link } from 'react-router-dom';
import {
  Film,
  Users,
  Clapperboard,
  Sparkles,
  ShieldCheck,
  ChevronRight,
  Play,
  CheckCircle2,
  Award,
  Zap
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-white selection:bg-gold-500/30 selection:text-gold-400">
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 md:pt-36 md:pb-32 overflow-hidden border-b border-cardBorder">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold-500/10 via-background to-background pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-6 animate-pulse">
            <Sparkles className="w-3.5 h-3.5" /> Professional Cinema Industry Ecosystem
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white font-sans max-w-5xl mx-auto leading-tight">
            Where Cinema Finds Its <span className="gold-gradient-text">People</span>.
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-sans">
            Show your work. Find your crew. Build your film. Let AI refine your vision.
            CineHub unites social networking, recruitment, film production planning, and AI studio tools for filmmakers worldwide.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-bold text-black bg-gradient-to-r from-gold-400 via-yellow-400 to-gold-500 hover:from-yellow-300 hover:to-gold-400 transition-all shadow-xl shadow-gold-500/20 flex items-center justify-center gap-2 group"
            >
              <span>Join CineHub</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/login"
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-semibold text-gray-300 bg-card hover:bg-cardHover border border-cardBorder hover:border-gold-500/40 transition-all flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 text-gold-400 fill-gold-400" />
              <span>Explore Platform Demo</span>
            </Link>
          </div>

          {/* Key Loop Pill Bar */}
          <div className="mt-16 pt-8 border-t border-cardBorder/60 grid grid-cols-2 md:grid-cols-5 gap-4 max-w-4xl mx-auto text-xs font-semibold text-gray-400">
            <div className="flex items-center justify-center gap-2"><Film className="w-4 h-4 text-gold-400" /> Social Feed</div>
            <div className="flex items-center justify-center gap-2"><Users className="w-4 h-4 text-gold-400" /> Recruitment</div>
            <div className="flex items-center justify-center gap-2"><Clapperboard className="w-4 h-4 text-gold-400" /> Film Playground</div>
            <div className="flex items-center justify-center gap-2"><Sparkles className="w-4 h-4 text-gold-400" /> AI Studio</div>
            <div className="flex items-center justify-center gap-2 col-span-2 md:col-span-1"><ShieldCheck className="w-4 h-4 text-gold-400" /> Script Security</div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-white">Built for Every Pillar of Film Production</h2>
          <p className="text-gray-400 text-sm mt-2 max-w-2xl mx-auto">
            From script breakdown to recruitment, budget planning, and release promotion.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="glass-card p-8 rounded-2xl border border-cardBorder glass-card-hover">
            <div className="w-12 h-12 rounded-xl bg-gold-500/15 border border-gold-500/30 flex items-center justify-center mb-6">
              <Film className="w-6 h-6 text-gold-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Cinema Social Network</h3>
            <p className="text-sm text-gray-400 leading-relaxed font-sans">
              Share behind-the-scenes footage, camera test breakdowns, teasers, and industry discussions with directors, DOPs, producers, and actors.
            </p>
          </div>

          {/* Card 2 */}
          <div className="glass-card p-8 rounded-2xl border border-cardBorder glass-card-hover">
            <div className="w-12 h-12 rounded-xl bg-gold-500/15 border border-gold-500/30 flex items-center justify-center mb-6">
              <Users className="w-6 h-6 text-gold-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Talent Recruitment Marketplace</h3>
            <p className="text-sm text-gray-400 leading-relaxed font-sans">
              Discover verified film professionals ranked with CineHub Match Score %. Filter by 28+ cinema roles, location, language, genre, and availability.
            </p>
          </div>

          {/* Card 3 */}
          <div className="glass-card p-8 rounded-2xl border border-cardBorder glass-card-hover">
            <div className="w-12 h-12 rounded-xl bg-gold-500/15 border border-gold-500/30 flex items-center justify-center mb-6">
              <Clapperboard className="w-6 h-6 text-gold-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Film Playground</h3>
            <p className="text-sm text-gray-400 leading-relaxed font-sans">
              Turn movie ideas into structured film blueprints. Manage cast blueprints, crew requirements, equipment, locations, budget variance, and timeline schedules.
            </p>
          </div>

          {/* Card 4 */}
          <div className="glass-card p-8 rounded-2xl border border-cardBorder glass-card-hover">
            <div className="w-12 h-12 rounded-xl bg-gold-500/15 border border-gold-500/30 flex items-center justify-center mb-6">
              <Sparkles className="w-6 h-6 text-gold-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">CineHub AI Studio</h3>
            <p className="text-sm text-gray-400 leading-relaxed font-sans">
              Guided 5-step AI Budget Estimator, What-If Budget Simulator, AI Story Assistant ("I'm Stuck" mode), beat-by-beat Trailer Blueprint generator, and Talent Matcher.
            </p>
          </div>

          {/* Card 5 */}
          <div className="glass-card p-8 rounded-2xl border border-cardBorder glass-card-hover">
            <div className="w-12 h-12 rounded-xl bg-gold-500/15 border border-gold-500/30 flex items-center justify-center mb-6">
              <ShieldCheck className="w-6 h-6 text-gold-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Confidential Script Security</h3>
            <p className="text-sm text-gray-400 leading-relaxed font-sans">
              Strict audit logging, encrypted storage, and role-based permissions safeguard confidential screenplays and high-value story concepts.
            </p>
          </div>

          {/* Card 6 */}
          <div className="glass-card p-8 rounded-2xl border border-cardBorder glass-card-hover">
            <div className="w-12 h-12 rounded-xl bg-gold-500/15 border border-gold-500/30 flex items-center justify-center mb-6">
              <Award className="w-6 h-6 text-gold-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Verified Cinema Credits Graph</h3>
            <p className="text-sm text-gray-400 leading-relaxed font-sans">
              Create an interconnected film credits graph (Film ↔ People ↔ Film) with verified filmography, festival selections, and collaborator tagging.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Footer Banner */}
      <section className="py-16 bg-gradient-to-b from-card to-background border-t border-cardBorder text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-extrabold text-white">Ready to Elevate Your Film Journey?</h2>
          <p className="text-sm text-gray-400 mt-2 mb-8">Join thousands of directors, DOPs, producers, actors, and creators building the future of cinema.</p>
          <Link
            to="/register"
            className="px-8 py-3.5 rounded-xl text-sm font-bold text-black bg-gradient-to-r from-gold-400 to-yellow-500 hover:from-yellow-300 hover:to-gold-400 transition-all shadow-lg inline-block"
          >
            Create Your Professional Cinema Profile
          </Link>
        </div>
      </section>
    </div>
  );
};
