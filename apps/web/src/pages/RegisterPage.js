import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../api/client';
import { ALL_ROLES } from '@cinehub/shared';
import { Film, User, Mail, Lock, MapPin, ArrowRight } from 'lucide-react';
export const RegisterPage = () => {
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
    const handleSubmit = async (e) => {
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
            }
            else {
                setError(res.message || 'Registration failed');
            }
        }
        catch (err) {
            setError(err.message || 'Error creating account');
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsx("div", { className: "min-h-screen bg-background flex items-center justify-center p-4 my-8", children: _jsxs("div", { className: "w-full max-w-lg bg-card border border-cardBorder rounded-2xl p-8 shadow-2xl relative", children: [_jsxs("div", { className: "text-center mb-6", children: [_jsx("div", { className: "w-12 h-12 rounded-2xl bg-gradient-to-br from-gold-500 to-yellow-600 flex items-center justify-center mx-auto mb-3 shadow-lg", children: _jsx(Film, { className: "w-7 h-7 text-black font-bold" }) }), _jsx("h2", { className: "text-2xl font-extrabold text-white", children: "Join the CineHub Ecosystem" }), _jsx("p", { className: "text-xs text-gray-400 mt-1", children: "Create your professional film industry identity" })] }), error && (_jsx("div", { className: "mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold", children: error })), _jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [_jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-xs font-semibold text-gray-400 mb-1", children: "Full Name" }), _jsxs("div", { className: "flex items-center bg-background border border-cardBorder rounded-xl px-3 py-2.5", children: [_jsx(User, { className: "w-4 h-4 text-gold-400 mr-2" }), _jsx("input", { type: "text", value: fullName, onChange: (e) => setFullName(e.target.value), placeholder: "Arjun Rao", className: "w-full bg-transparent text-xs text-white focus:outline-none", required: true })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-xs font-semibold text-gray-400 mb-1", children: "Username" }), _jsxs("div", { className: "flex items-center bg-background border border-cardBorder rounded-xl px-3 py-2.5", children: [_jsx("span", { className: "text-gold-400 font-bold text-xs mr-1", children: "@" }), _jsx("input", { type: "text", value: username, onChange: (e) => setUsername(e.target.value), placeholder: "arjunrao_dir", className: "w-full bg-transparent text-xs text-white focus:outline-none", required: true })] })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-xs font-semibold text-gray-400 mb-1", children: "Email Address" }), _jsxs("div", { className: "flex items-center bg-background border border-cardBorder rounded-xl px-3 py-2.5", children: [_jsx(Mail, { className: "w-4 h-4 text-gold-400 mr-2" }), _jsx("input", { type: "email", value: email, onChange: (e) => setEmail(e.target.value), placeholder: "arjun.rao@cinehub.com", className: "w-full bg-transparent text-xs text-white focus:outline-none", required: true })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-xs font-semibold text-gray-400 mb-1", children: "Password" }), _jsxs("div", { className: "flex items-center bg-background border border-cardBorder rounded-xl px-3 py-2.5", children: [_jsx(Lock, { className: "w-4 h-4 text-gold-400 mr-2" }), _jsx("input", { type: "password", value: password, onChange: (e) => setPassword(e.target.value), placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", className: "w-full bg-transparent text-xs text-white focus:outline-none", required: true })] })] }), _jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-xs font-semibold text-gray-400 mb-1", children: "Primary Cinema Role" }), _jsx("select", { value: primaryRole, onChange: (e) => setPrimaryRole(e.target.value), className: "w-full bg-background border border-cardBorder rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-gold-500/50", children: ALL_ROLES.map((role) => (_jsx("option", { value: role, className: "bg-card text-white", children: role }, role))) })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-xs font-semibold text-gray-400 mb-1", children: "Base City" }), _jsxs("div", { className: "flex items-center bg-background border border-cardBorder rounded-xl px-3 py-2.5", children: [_jsx(MapPin, { className: "w-4 h-4 text-gold-400 mr-2" }), _jsx("input", { type: "text", value: city, onChange: (e) => setCity(e.target.value), placeholder: "Hyderabad", className: "w-full bg-transparent text-xs text-white focus:outline-none", required: true })] })] })] }), _jsxs("button", { type: "submit", disabled: loading, className: "w-full py-3 rounded-xl text-xs font-bold text-black bg-gradient-to-r from-gold-400 to-yellow-500 hover:from-yellow-400 hover:to-gold-500 transition-all shadow-md flex items-center justify-center gap-2 mt-6", children: [_jsx("span", { children: loading ? 'Creating Account...' : 'Continue to Onboarding' }), _jsx(ArrowRight, { className: "w-4 h-4" })] })] }), _jsxs("div", { className: "mt-6 text-center text-xs text-gray-400", children: ["Already registered?", ' ', _jsx(Link, { to: "/login", className: "text-gold-400 font-bold hover:underline", children: "Sign in here" })] })] }) }));
};
