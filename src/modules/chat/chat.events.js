import { saveMessage, markAsRead } from "./chat.service.js";

export function registerChatEvents(io, socket, connectedUsers) {

    // join room 
    socket.on('join_conversation', ({ conversationId }) => {
        socket.join(conversationId);
        console.log(`${socket.user.username} joined conversation: ${conversationId}`);
    });

    // leave room
    socket.on('leave_conversation', ({ conversationId }) => {
        socket.leave(conversationId);
        console.log(`${socket.user.username} left conversation: ${conversationId}`);
    });

    // get room message
    socket.on('send_message', async ({ conversationId, content, replyToId }, callback) => {
        if (!content || content.trim().length === 0) {
            return callback?.({ error: 'Message cannot be empty' });
        }

        try {
            const message = await saveMessage({
                conversationId,
                senderId: socket.user._id,
                content,
                replyToId
            });

            io.to(conversationId).emit('receive_message', message);

            callback?.({ success: true, message });
        } catch (err) {
            console.error('Error sending message:', err);
            callback?.({ error: 'Failed to send message' });
        }
    });

    // read messages
    socket.on('mark_read', async ({ conversationId }, callback) => {
        try {
            await markAsRead(conversationId, socket.user._id);
            socket.to(conversationId).emit('message_read', {
                conversationId,
                userId: socket.user._id
            });

            callback?.({ success: true });
        } catch (err) {
            console.error('Error marking read:', err);
            callback?.({ error: 'Failed to mark as read' });
        }
    });



    return {
        // removeUserFromRoom from in-memory
        removeUserFromRoom: () => null
    };
}
