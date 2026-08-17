import { Router } from 'express';
import { estimateBudget, simulateWhatIf, assistStory, generateTrailerBlueprint } from './ai.controller';
import { authenticateToken } from '../../middleware/auth';

const router = Router();

router.post('/budget-estimate', authenticateToken, estimateBudget);
router.post('/what-if-simulate', authenticateToken, simulateWhatIf);
router.post('/story-assistant', authenticateToken, assistStory);
router.post('/trailer-blueprint', authenticateToken, generateTrailerBlueprint);

export default router;
