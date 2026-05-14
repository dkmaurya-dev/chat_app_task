import Message from './chat.model.js';
import Conversation from './chat.conversation.model.js';
import User from '../users/user.model.js';


export const getOrCreateConversation = async (participants, isGroup = false, name = null) => {
    if (!isGroup && participants.length === 2) {
        let conversation = await Conversation.findOne({
            isGroup: false,
            participants: { $all: participants, $size: 2 }
        });

        if (conversation) {
            return conversation
        };
    }

    const conversation = await Conversation.create({
        participants,
        isGroup,
        name,
        unreadCounts: participants.reduce((acc, p) => ({ ...acc, [p.toString()]: 0 }), {})
    });

    return conversation;
};


export const getUserConversations = async (userId) => {
    return await Conversation.find({ participants: userId })
        .populate('participants', 'username isOnline lastSeen')
        .populate({
            path: 'lastMessage',
            populate: { path: 'sender', select: 'username' }
        })
        .sort({ updatedAt: -1 });
};


export const saveMessage = async ({ conversationId, senderId, content, replyToId }) => {
    const conversation = await Conversation.findById(conversationId);
    if (!conversation) throw new Error('Conversation not found');

    const messageData = { conversationId, sender: senderId, content: content.trim() };
    if (replyToId) messageData.replyTo = replyToId;

    const newMessage = await Message.create(messageData);

    // Update conversation metadata
    conversation.lastMessage = newMessage._id;

    // Increment unread count for all other participants
    conversation.participants.forEach(p => {
        if (p.toString() !== senderId.toString()) {
            const currentCount = conversation.unreadCounts.get(p.toString()) || 0;
            conversation.unreadCounts.set(p.toString(), currentCount + 1);
        }
    });

    await conversation.save();

    return await Message.findById(newMessage._id)
        .populate('sender', 'username')
        .populate({
            path: 'replyTo',
            populate: { path: 'sender', select: 'username' }
        });
};


export const getMessages = async (conversationId, limit = 20, before = null) => {
    const query = { conversationId };
    if (before) {
        query._id = { $lt: before };
    }

    const messages = await Message.find(query)
        .sort({ createdAt: -1 })
        .limit(limit)
        .populate('sender', 'username')
        .populate({
            path: 'replyTo',
            populate: { path: 'sender', select: 'username' }
        });

    return messages.reverse();
};


export const markAsRead = async (conversationId, userId) => {
    const conversation = await Conversation.findById(conversationId);
    if (!conversation) return null;

    // Reset unread count for this user
    conversation.unreadCounts.set(userId.toString(), 0);
    await conversation.save();

    // Mark messages as read by this user
    await Message.updateMany(
        {
            conversationId,
            'readBy.user': { $ne: userId }
        },
        {
            $addToSet: { readBy: { user: userId, readAt: new Date() } }
        }
    );

    return conversation;
};

