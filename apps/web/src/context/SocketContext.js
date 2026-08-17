import { jsx as _jsx } from "react/jsx-runtime";
import React, { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from './AuthContext';
const SocketContext = createContext({ socket: null, connected: false });
export const SocketProvider = ({ children }) => {
    const { user } = useAuth();
    const [socket, setSocket] = useState(null);
    const [connected, setConnected] = useState(false);
    useEffect(() => {
        if (!user) {
            if (socket)
                socket.disconnect();
            setSocket(null);
            setConnected(false);
            return;
        }
        const s = io(window.location.origin, {
            transports: ['websocket', 'polling']
        });
        s.on('connect', () => {
            setConnected(true);
            if (user.id)
                s.emit('join_room', `user_${user.id}`);
        });
        s.on('disconnect', () => {
            setConnected(false);
        });
        setSocket(s);
        return () => {
            s.disconnect();
        };
    }, [user]);
    return (_jsx(SocketContext.Provider, { value: { socket, connected }, children: children }));
};
export const useSocket = () => useContext(SocketContext);
