import { Router } from 'express';
import { authenticate } from '../../middleware/auth';
import { getNotifications, markAsRead } from './notifications.controller';

const router = Router();

router.get('/', authenticate, getNotifications);
router.patch('/:id/read', authenticate, markAsRead);

export default router;
