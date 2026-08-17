import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';
import { Navbar } from './components/Navbar';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { HomePage } from './pages/HomePage';
import { ProfilePage } from './pages/ProfilePage';
import { RecruitmentPage } from './pages/RecruitmentPage';
import { FilmPlaygroundPage } from './pages/FilmPlaygroundPage';
import { AIStudioPage } from './pages/AIStudioPage';
import { MessagingPage } from './pages/MessagingPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();
    if (loading)
        return _jsx("div", { className: "min-h-screen bg-background flex items-center justify-center text-gold-400 text-xs font-semibold animate-pulse", children: "Loading CineHub..." });
    if (!user)
        return _jsx(Navigate, { to: "/login", replace: true });
    return _jsx(_Fragment, { children: children });
};
const AdminRoute = ({ children }) => {
    const { user, loading } = useAuth();
    if (loading)
        return _jsx("div", { className: "min-h-screen bg-background flex items-center justify-center text-gold-400 text-xs font-semibold animate-pulse", children: "Loading..." });
    if (!user || user.role !== 'ADMIN')
        return _jsx(Navigate, { to: "/feed", replace: true });
    return _jsx(_Fragment, { children: children });
};
const MainLayout = ({ children }) => {
    const [searchOpen, setSearchOpen] = useState(false);
    return (_jsxs("div", { className: "min-h-screen bg-background text-gray-100 font-sans flex flex-col", children: [_jsx(Navbar, { onOpenSearch: () => setSearchOpen(true) }), _jsx("div", { className: "flex-1", children: children }), _jsx(GlobalSearchModal, { isOpen: searchOpen, onClose: () => setSearchOpen(false) })] }));
};
export const App = () => {
    return (_jsx(AuthProvider, { children: _jsx(SocketProvider, { children: _jsx(BrowserRouter, { children: _jsx(MainLayout, { children: _jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(LandingPage, {}) }), _jsx(Route, { path: "/login", element: _jsx(LoginPage, {}) }), _jsx(Route, { path: "/register", element: _jsx(RegisterPage, {}) }), _jsx(Route, { path: "/onboarding", element: _jsx(ProtectedRoute, { children: _jsx(OnboardingPage, {}) }) }), _jsx(Route, { path: "/feed", element: _jsx(ProtectedRoute, { children: _jsx(HomePage, {}) }) }), _jsx(Route, { path: "/profile", element: _jsx(ProtectedRoute, { children: _jsx(ProfilePage, {}) }) }), _jsx(Route, { path: "/profile/:username", element: _jsx(ProtectedRoute, { children: _jsx(ProfilePage, {}) }) }), _jsx(Route, { path: "/recruitment", element: _jsx(ProtectedRoute, { children: _jsx(RecruitmentPage, {}) }) }), _jsx(Route, { path: "/playground", element: _jsx(ProtectedRoute, { children: _jsx(FilmPlaygroundPage, {}) }) }), _jsx(Route, { path: "/ai-studio", element: _jsx(ProtectedRoute, { children: _jsx(AIStudioPage, {}) }) }), _jsx(Route, { path: "/messages", element: _jsx(ProtectedRoute, { children: _jsx(MessagingPage, {}) }) }), _jsx(Route, { path: "/notifications", element: _jsx(ProtectedRoute, { children: _jsx(NotificationsPage, {}) }) }), _jsx(Route, { path: "/admin", element: _jsx(AdminRoute, { children: _jsx(AdminDashboardPage, {}) }) }), _jsx(Route, { path: "*", element: _jsx(Navigate, { to: "/", replace: true }) })] }) }) }) }) }));
};
export default App;
