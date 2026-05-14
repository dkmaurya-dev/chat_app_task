import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';

import { connectMongoDB } from './config/database.js';
import { connectRedis } from './config/redis.js';
import { registerSocketHandlers } from './socket/index.js';

import authRoutes from './modules/auth/auth.routes.js';
import userRoutes from './modules/users/user.route.js';
import chatRoutes from './modules/chat/chat.route.js';

dotenv.config();

const app = express();
const httpServer = createServer(app);

const PORT = process.env.PORT || 4000;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:3001';

app.use(cors({ origin: CLIENT_URL }));
app.use(express.json());
await connectMongoDB();
//socket.io config
const io = new Server(httpServer, {
    cors: { origin: CLIENT_URL, methods: ['GET', 'POST'] },
    pingTimeout: 60000,
    pingInterval: 25000,
});

await connectRedis(io);
registerSocketHandlers(io);
//api routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/chat', chatRoutes);

// app.get('/health', (req, res) => {
//     res.json({ status: 'ok', uptime: process.uptime() });
// });

app.get('/api/rooms', (req, res) => {
    const rooms = io.sockets.adapter.rooms;
    const roomList = [];
    rooms.forEach((sockets, roomName) => {
        if (!sockets.has(roomName)) {
            roomList.push({ name: roomName, users: sockets.size });
        }
    });
    res.json(roomList);
});

httpServer.listen(PORT, () => {
    console.log(`Chat server running on http://localhost:${PORT}`);
});
