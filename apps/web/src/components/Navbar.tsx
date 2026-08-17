import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Film,
  Search,
  Bell,
  MessageSquare,
  Users,
  Sparkles,
  Clapperboard,
  Shield,
  LogOut,
  User as UserIcon,
  Menu,
  X
} from 'lucide-react';

export const Navbar: React.FC<{ onOpenSearch: () => void }> = ({ onOpenSearch }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { label: 'Social', path: '/feed', icon: Film },
    { label: 'Recruitment', path: '/recruitment', icon: Users },
    { label: 'Film Playground', path: '/playground', icon: Clapperboard },
    { label: 'AI Studio', path: '/ai-studio', icon: Sparkles },
    { label: 'Messages', path: '/messages', icon: MessageSquare },
  ];

  return (
    <header className="sticky top-0 z-40 bg-card/90 backdrop-blur-md border-b border-cardBorder">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to={user ? "/feed" : "/"} className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-500 to-yellow-600 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <Film className="w-6 h-6 text-black font-bold" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-white font-sans">CINE<span className="gold-gradient-text">HUB</span></span>
              <p className="text-[10px] tracking-widest text-gold-400/80 uppercase font-semibold -mt-1">Cinema Ecosystem</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          {user && (
            <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      active
                        ? 'bg-gold-500/15 text-gold-400 border border-gold-500/30'
                        : 'text-gray-300 hover:text-white hover:bg-cardHover'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${active ? 'text-gold-400' : 'text-gray-400'}`} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          )}

          {/* Right Header Actions */}
          <div className="flex items-center gap-3">
            {user ? (
              <>
                {/* Search Trigger */}
                <button
                  onClick={onOpenSearch}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-background border border-cardBorder text-gray-400 hover:text-white hover:border-gold-500/40 text-xs transition-all"
                >
                  <Search className="w-4 h-4 text-gold-500" />
                  <span className="hidden sm:inline">Search people, projects...</span>
                </button>

                {/* Notifications */}
                <Link
                  to="/notifications"
                  className="relative p-2 rounded-lg text-gray-300 hover:text-gold-400 hover:bg-cardHover transition-colors"
                >
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-gold-500"></span>
                </Link>

                {/* User Menu Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                    className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-cardHover border border-transparent hover:border-cardBorder transition-all"
                  >
                    <img
                      src={user.profile?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                      alt={user.profile?.fullName || 'User'}
                      className="w-8 h-8 rounded-full object-cover border border-gold-500/50"
                    />
                    <span className="hidden lg:block text-xs font-semibold text-gray-200">
                      {user.profile?.fullName || user.email.split('@')[0]}
                    </span>
                  </button>

                  {profileDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-card border border-cardBorder rounded-xl shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2">
                      <div className="px-4 py-2 border-b border-cardBorder">
                        <p className="text-sm font-bold text-white">{user.profile?.fullName || 'Filmmaker'}</p>
                        <p className="text-xs text-gold-400 font-medium">{user.profile?.primaryRole || 'Cinema Professional'}</p>
                      </div>

                      <Link
                        to={`/profile/${user.profile?.username || user.id}`}
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-xs text-gray-300 hover:bg-cardHover hover:text-white"
                      >
                        <UserIcon className="w-4 h-4 text-gold-400" />
                        <span>My Cinema Profile</span>
                      </Link>

                      {user.role === 'ADMIN' && (
                        <Link
                          to="/admin"
                          onClick={() => setProfileDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-xs text-gold-400 hover:bg-cardHover font-medium"
                        >
                          <Shield className="w-4 h-4" />
                          <span>Admin Control Center</span>
                        </Link>
                      )}

                      <button
                        onClick={() => {
                          setProfileDropdownOpen(false);
                          logout();
                          navigate('/');
                        }}
                        className="w-full text-left flex items-center gap-2.5 px-4 py-2 text-xs text-red-400 hover:bg-red-500/10 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Mobile Menu Toggle */}
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="md:hidden p-2 text-gray-400 hover:text-white"
                >
                  {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-xs font-semibold text-gray-300 hover:text-white transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-xs font-semibold text-black bg-gradient-to-r from-gold-400 to-yellow-500 hover:from-yellow-400 hover:to-gold-500 rounded-lg shadow-md hover:shadow-gold-500/20 transition-all"
                >
                  Join CineHub
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && user && (
        <div className="md:hidden bg-card border-b border-cardBorder px-4 pt-2 pb-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${
                  active ? 'bg-gold-500/20 text-gold-400' : 'text-gray-300 hover:bg-cardHover'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
};
