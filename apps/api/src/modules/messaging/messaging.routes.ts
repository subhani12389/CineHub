import { Router } from 'express';
import { authenticate } from '../../middleware/auth';
import { getConversations, getMessages, sendMessage } from './messaging.controller';

const router = Router();

router.get('/conversations', authenticate, getConversations);
router.get('/conversations/:conversationId/messages', authenticate, getMessages);
router.post('/messages', authenticate, sendMessage);

export default router;
