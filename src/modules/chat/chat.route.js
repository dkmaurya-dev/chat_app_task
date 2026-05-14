import express from 'express';
import { protect } from '../../middleware/protectAuth.js';
import * as chatController from './chat.controller.js';

const router = express.Router();

router.use(protect);

router.get('/conversations', chatController.getConversations);
router.post('/conversations', chatController.createConversation);
router.get('/messages/:conversationId', chatController.getMessages);
router.post('/read/:conversationId', chatController.markAsRead);

export default router;
