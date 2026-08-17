import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../api/client';
import { Film, Lock, Mail, ArrowRight } from 'lucide-react';
export const LoginPage = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const res = await apiRequest('/auth/login', {
                method: 'POST',
                body: JSON.stringify({ email, password })
            });
            if (res.success && res.token && res.user) {
                login(res.token, res.user);
                navigate('/feed');
            }
            else {
                setError(res.message || 'Login failed');
            }
        }
        catch (err) {
            setError(err.message || 'Invalid email or password');
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsx("div", { className: "min-h-screen bg-background flex items-center justify-center p-4", children: _jsxs("div", { className: "w-full max-w-md bg-card border border-cardBorder rounded-2xl p-8 shadow-2xl relative overflow-hidden", children: [_jsxs("div", { className: "text-center mb-8", children: [_jsx("div", { className: "w-12 h-12 rounded-2xl bg-gradient-to-br from-gold-500 to-yellow-600 flex items-center justify-center mx-auto mb-3 shadow-lg", children: _jsx(Film, { className: "w-7 h-7 text-black font-bold" }) }), _jsx("h2", { className: "text-2xl font-extrabold text-white", children: "Welcome Back to CineHub" }), _jsx("p", { className: "text-xs text-gray-400 mt-1", children: "Access your cinema network, projects & AI studio" })] }), error && (_jsx("div", { className: "mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold", children: error })), _jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-xs font-semibold text-gray-400 mb-1", children: "Email Address" }), _jsxs("div", { className: "flex items-center bg-background border border-cardBorder rounded-xl px-3 py-2.5", children: [_jsx(Mail, { className: "w-4 h-4 text-gold-400 mr-2" }), _jsx("input", { type: "email", value: email, onChange: (e) => setEmail(e.target.value), placeholder: "arjun.rao@cinehub.com", className: "w-full bg-transparent text-xs text-white focus:outline-none", required: true })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-xs font-semibold text-gray-400 mb-1", children: "Password" }), _jsxs("div", { className: "flex items-center bg-background border border-cardBorder rounded-xl px-3 py-2.5", children: [_jsx(Lock, { className: "w-4 h-4 text-gold-400 mr-2" }), _jsx("input", { type: "password", value: password, onChange: (e) => setPassword(e.target.value), placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", className: "w-full bg-transparent text-xs text-white focus:outline-none", required: true })] })] }), _jsxs("button", { type: "submit", disabled: loading, className: "w-full py-3 rounded-xl text-xs font-bold text-black bg-gradient-to-r from-gold-400 to-yellow-500 hover:from-yellow-400 hover:to-gold-500 transition-all shadow-md flex items-center justify-center gap-2 mt-6", children: [_jsx("span", { children: loading ? 'Authenticating...' : 'Sign In' }), _jsx(ArrowRight, { className: "w-4 h-4" })] })] }), _jsxs("div", { className: "mt-6 text-center text-xs text-gray-400", children: ["Don't have an account?", ' ', _jsx(Link, { to: "/register", className: "text-gold-400 font-bold hover:underline", children: "Register here" })] })] }) }));
};
