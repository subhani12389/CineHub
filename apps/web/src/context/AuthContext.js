import { jsx as _jsx } from "react/jsx-runtime";
import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiRequest } from '../api/client';
const AuthContext = createContext({
    user: null,
    loading: true,
    login: () => { },
    logout: () => { },
    refreshUser: async () => { },
});
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const refreshUser = async () => {
        const token = localStorage.getItem('cinehub_token');
        if (!token) {
            setUser(null);
            setLoading(false);
            return;
        }
        try {
            const res = await apiRequest('/auth/me');
            if (res.success && res.user) {
                setUser(res.user);
            }
            else {
                localStorage.removeItem('cinehub_token');
                setUser(null);
            }
        }
        catch {
            localStorage.removeItem('cinehub_token');
            setUser(null);
        }
        finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        refreshUser();
    }, []);
    const login = (token, userData) => {
        localStorage.setItem('cinehub_token', token);
        setUser(userData);
    };
    const logout = () => {
        localStorage.removeItem('cinehub_token');
        setUser(null);
    };
    return (_jsx(AuthContext.Provider, { value: { user, loading, login, logout, refreshUser }, children: children }));
};
export const useAuth = () => useContext(AuthContext);
