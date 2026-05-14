import * as chatService from './chat.service.js';

export const getConversations = async (req, res) => {
    try {
        const conversations = await chatService.getUserConversations(req.user._id);
        res.json(conversations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createConversation = async (req, res) => {
    try {
        const { participants, isGroup, name } = req.body;
        // Include the creator in participants if not already there
        const allParticipants = [...new Set([...participants, req.user._id.toString()])];

        const conversation = await chatService.getOrCreateConversation(allParticipants, isGroup, name);

        res.status(201).json(conversation);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getMessages = async (req, res) => {
    try {
        const { conversationId } = req.params;
        const { limit, before } = req.query;

        const messages = await chatService.getMessages(conversationId, parseInt(limit) || 20, before)
;
        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const markAsRead = async (req, res) => {
    try {
        const { conversationId } = req.params;
        await chatService.markAsRead(conversationId, req.user._id);
        res.json({ message: 'Marked as read' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
