import { Router } from 'express';
import { getFeed, createPost, toggleLike, addComment } from './posts.controller';
import { authenticateToken } from '../../middleware/auth';

const router = Router();

router.get('/feed', getFeed);
router.post('/', authenticateToken, createPost);
router.post('/:postId/like', authenticateToken, toggleLike);
router.post('/:postId/comments', authenticateToken, addComment);

export default router;
