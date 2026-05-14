import { socketAuthMiddleware } from '../middleware/socketAuth.js';
import { registerChatEvents } from '../modules/chat/chat.events.js';
import User from '../modules/users/user.model.js';
import * as chatService from '../modules/chat/chat.service.js';



const connectedUsers = new Map();

export function registerSocketHandlers(io) {
    io.use(socketAuthMiddleware);

    io.on('connection', async (socket) => {
        const userId = socket.user._id.toString();
        console.log(`User connected: ${socket.user.username} (${socket.id})`);

        // Track online users
        connectedUsers.set(userId, socket.id);
        
        // Update DB
        try {
            await User.findByIdAndUpdate(userId, { isOnline: true });
            io.emit('user_online', { userId, username: socket.user.username });

            // Join personal room
            socket.join(`user:${userId}`);

        // Join all conversation rooms for real-time updates
            const conversations = await chatService.getUserConversations(userId);
            conversations.forEach(conv => {
                socket.join(conv._id.toString());
            });
        } catch (err) {
            console.error('Error in connection handler:', err);
        }

        registerChatEvents(io, socket, connectedUsers);

        // connection of a user
        socket.on('disconnect', async () => {
            if (connectedUsers.get(userId) === socket.id) {
                connectedUsers.delete(userId);
                
                // Update DB
                try {
                    await User.findByIdAndUpdate(userId, { 
                        isOnline: false, 
                        lastSeen: new Date() 
                    });
                    io.emit('user_offline', { userId, username: socket.user.username });
                } catch (err) {
                    console.error('Error updating offline status:', err);
                }
            }
            console.log(`${socket.user.username} disconnected`);
        });
    });
}
