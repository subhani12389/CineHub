import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../api/client';
import { ALL_ROLES } from '@cinehub/shared';
import { Film, User, Mail, Lock, MapPin, ArrowRight, Sparkles, Clapperboard, Camera, Shield } from 'lucide-react';

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [primaryRole, setPrimaryRole] = useState('Director');
  const [city, setCity] = useState('Hyderabad');

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const demoRoles = [
    { label: 'Director', name: 'Arjun Rao', email: 'arjun.rao@cinehub.com', icon: Clapperboard, desc: 'Creative Lead & Screenplay' },
    { label: 'Producer', name: 'Rahul Varma', email: 'rahul.varma@cinehub.com', icon: Film, desc: 'Project & Budget Owner' },
    { label: 'DOP', name: 'Meera Sharma', email: 'meera.sharma@cinehub.com', icon: Camera, desc: 'Cinematographer / Camera' },
    { label: 'Actor / Actress', name: 'Ananya', email: 'ananya.actor@cinehub.com', icon: User, desc: 'Lead Cast & Portfolio' },
  ];

  const handleDemoLogin = async (demoEmail: string, isAdmin = false) => {
    setError('');
    setLoading(true);

    try {
      const res = await apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: demoEmail, password: 'password123' })
      });

      if (res.success && res.token && res.user) {
        login(res.token, res.user);
        navigate(isAdmin || res.user.role === 'ADMIN' ? '/admin' : '/feed');
      } else {
        setError(res.message || 'Login failed');
      }
    } catch (err: any) {
      setError(err.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await apiRequest('/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          fullName,
          username,
          email,
          password,
          primaryRole,
          city,
          state: 'Telangana',
          country: 'India'
        })
      });

      if (res.success && res.token && res.user) {
        login(res.token, res.user);
        navigate('/onboarding');
      } else {
        setError(res.message || 'Registration failed');
      }
    } catch (err: any) {
      setError(err.message || 'Error creating account');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 my-8">
      <div className="w-full max-w-lg bg-card border border-cardBorder rounded-2xl p-8 shadow-2xl relative">
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gold-500 to-yellow-600 flex items-center justify-center mx-auto mb-3 shadow-lg">
            <Film className="w-7 h-7 text-black font-bold" />
          </div>
          <h2 className="text-2xl font-extrabold text-white">Join the CineHub Ecosystem</h2>
          <p className="text-xs text-gray-400 mt-1">Create your professional film industry identity</p>
        </div>

        {/* Prominent 4 Role Demo Login Cards */}
        <div className="mb-6 p-4 rounded-xl bg-gold-500/10 border border-gold-500/30">
          <div className="flex items-center justify-between text-xs font-bold text-gold-400 mb-2">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-gold-400" />
              <span>Or Sign In Instantly via 4 Demo Roles</span>
            </div>
            <span className="text-[10px] text-gray-400 bg-gold-500/20 px-2 py-0.5 rounded-full">Instant Entry</span>
          </div>
          <p className="text-[11px] text-gray-300 mb-3">Click any demo role to bypass registration and enter that account immediately:</p>
          
          <div className="grid grid-cols-2 gap-2">
            {demoRoles.map((role) => {
              const IconComp = role.icon;
              return (
                <button
                  key={role.email}
                  type="button"
                  onClick={() => handleDemoLogin(role.email)}
                  disabled={loading}
                  className="p-3 rounded-xl bg-cardHover border border-cardBorder hover:border-gold-500/60 text-left transition-all group flex flex-col justify-between hover:shadow-lg"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-extrabold text-gold-400 group-hover:text-yellow-300">{role.label}</span>
                    <IconComp className="w-4 h-4 text-gold-400 group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="text-[11px] font-semibold text-white">{role.name}</div>
                  <div className="text-[10px] text-gray-400 mt-0.5">{role.desc}</div>
                </button>
              );
            })}
          </div>

          <div className="mt-2.5 pt-2 border-t border-cardBorder/60 flex items-center justify-between text-[11px]">
            <span className="text-gray-400">Platform Moderator / Admin Account:</span>
            <button
              type="button"
              onClick={() => handleDemoLogin('admin@cinehub.com', true)}
              disabled={loading}
              className="text-gold-400 hover:text-yellow-300 font-bold flex items-center gap-1 hover:underline"
            >
              <Shield className="w-3 h-3" />
              <span>Login as Admin</span>
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1">Full Name</label>
              <div className="flex items-center bg-background border border-cardBorder rounded-xl px-3 py-2.5">
                <User className="w-4 h-4 text-gold-400 mr-2" />
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Arjun Rao"
                  className="w-full bg-transparent text-xs text-white focus:outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1">Username</label>
              <div className="flex items-center bg-background border border-cardBorder rounded-xl px-3 py-2.5">
                <span className="text-gold-400 font-bold text-xs mr-1">@</span>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="arjunrao_dir"
                  className="w-full bg-transparent text-xs text-white focus:outline-none"
                  required
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-1">Email Address</label>
            <div className="flex items-center bg-background border border-cardBorder rounded-xl px-3 py-2.5">
              <Mail className="w-4 h-4 text-gold-400 mr-2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="arjun.rao@cinehub.com"
                className="w-full bg-transparent text-xs text-white focus:outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-1">Password</label>
            <div className="flex items-center bg-background border border-cardBorder rounded-xl px-3 py-2.5">
              <Lock className="w-4 h-4 text-gold-400 mr-2" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-transparent text-xs text-white focus:outline-none"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1">Primary Cinema Role</label>
              <select
                value={primaryRole}
                onChange={(e) => setPrimaryRole(e.target.value)}
                className="w-full bg-background border border-cardBorder rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-gold-500/50"
              >
                {ALL_ROLES.map((role) => (
                  <option key={role} value={role} className="bg-card text-white">
                    {role}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1">Base City</label>
              <div className="flex items-center bg-background border border-cardBorder rounded-xl px-3 py-2.5">
                <MapPin className="w-4 h-4 text-gold-400 mr-2" />
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Hyderabad"
                  className="w-full bg-transparent text-xs text-white focus:outline-none"
                  required
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl text-xs font-bold text-black bg-gradient-to-r from-gold-400 to-yellow-500 hover:from-yellow-400 hover:to-gold-500 transition-all shadow-md flex items-center justify-center gap-2 mt-6"
          >
            <span>{loading ? 'Creating Account...' : 'Continue to Onboarding'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-gray-400">
          Already registered?{' '}
          <Link to="/login" className="text-gold-400 font-bold hover:underline">
            Sign in here
          </Link>
        </div>
      </div>
    </div>
  );
};
