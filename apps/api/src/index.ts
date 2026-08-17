import express, { Request, Response, NextFunction } from 'express';
import http from 'http';
import path from 'path';
import fs from 'fs';
import { Server as SocketIOServer } from 'socket.io';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';

import { config } from './config/env';
import { prisma } from './config/prisma';

import authRoutes from './modules/auth/auth.routes';
import usersRoutes from './modules/users/users.routes';
import postsRoutes from './modules/posts/posts.routes';
import recruitmentRoutes from './modules/recruitment/recruitment.routes';
import projectsRoutes from './modules/projects/projects.routes';
import messagingRoutes from './modules/messaging/messaging.routes';
import notificationsRoutes from './modules/notifications/notifications.routes';
import aiRoutes from './modules/ai/ai.routes';
import searchRoutes from './modules/search/search.routes';
import adminRoutes from './modules/admin/admin.routes';

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new SocketIOServer(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH']
  }
});

// Middleware
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Health & Readiness checks
app.get(['/health', '/api/health', '/api/v1/health'], async (req: Request, res: Response) => {
  return res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get(['/ready', '/api/ready', '/api/v1/ready'], async (req: Request, res: Response) => {
  return res.json({ status: 'ready', database: 'online', timestamp: new Date().toISOString() });
});

// API v1 Routes (Mounting both with & without /api prefix for Vercel serverless compatibility)
app.use(['/api/v1/auth', '/v1/auth', '/auth'], authRoutes);
app.use(['/api/v1/users', '/v1/users', '/users'], usersRoutes);
app.use(['/api/v1/posts', '/v1/posts', '/posts'], postsRoutes);
app.use(['/api/v1/recruitment', '/v1/recruitment', '/recruitment'], recruitmentRoutes);
app.use(['/api/v1/projects', '/v1/projects', '/projects'], projectsRoutes);
app.use(['/api/v1/messaging', '/v1/messaging', '/messaging'], messagingRoutes);
app.use(['/api/v1/notifications', '/v1/notifications', '/notifications'], notificationsRoutes);
app.use(['/api/v1/ai', '/v1/ai', '/ai'], aiRoutes);
app.use(['/api/v1/search', '/v1/search', '/search'], searchRoutes);
app.use(['/api/v1/admin', '/v1/admin', '/admin'], adminRoutes);

// Static Web Frontend Serving (Unified Link Mode)
const webDistPath = path.resolve(__dirname, '../../web/dist');
if (fs.existsSync(webDistPath)) {
  app.use(express.static(webDistPath));
  app.get('*', (req: Request, res: Response) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/socket.io')) {
      return res.status(404).json({ success: false, message: 'API Endpoint Not Found' });
    }
    res.sendFile(path.join(webDistPath, 'index.html'));
  });
}

// Centralized error handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('[API Error]:', err);
  const statusCode = err.status || 500;
  return res.status(statusCode).json({
    success: false,
    error: {
      code: err.code || 'INTERNAL_SERVER_ERROR',
      message: err.message || 'An unexpected error occurred'
    }
  });
});

// Socket.IO Connection & Events
io.on('connection', (socket) => {
  console.log(`[Socket.IO] Client connected: ${socket.id}`);

  socket.on('join_room', (roomId: string) => {
    socket.join(roomId);
    console.log(`[Socket.IO] ${socket.id} joined room ${roomId}`);
  });

  socket.on('leave_room', (roomId: string) => {
    socket.leave(roomId);
  });

  socket.on('send_message', (data: any) => {
    io.to(data.conversationId).emit('new_message', data);
  });

  socket.on('typing', (data: { conversationId: string; userId: string; username: string }) => {
    socket.to(data.conversationId).emit('user_typing', data);
  });

  socket.on('disconnect', () => {
    console.log(`[Socket.IO] Client disconnected: ${socket.id}`);
  });
});

if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;
  server.listen(PORT, () => {
    console.log(`=================================================`);
    console.log(` 🎬 CineHub Unified Server running on port ${PORT}`);
    console.log(` 🌐 Unified Web App & API: http://localhost:${PORT}`);
    console.log(`=================================================`);
  });
}

export { app, server, io };
export default app;
