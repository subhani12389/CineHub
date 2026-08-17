import { Router } from 'express';
import { getProfile, updateProfile, addPortfolioItem, addCredit } from './users.controller';
import { authenticateToken } from '../../middleware/auth';

const router = Router();

router.get('/profile/:username', getProfile);
router.put('/profile', authenticateToken, updateProfile);
router.post('/portfolio', authenticateToken, addPortfolioItem);
router.post('/credits', authenticateToken, addCredit);

export default router;
