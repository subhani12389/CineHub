import { Router } from 'express';
import {
  getOpportunities, createOpportunity, searchTalent, applyForOpportunity,
  getMyApplications, getApplicationsForOpportunity, updateApplicationStatus
} from './recruitment.controller';
import { authenticateToken } from '../../middleware/auth';

const router = Router();

router.get('/opportunities', getOpportunities);
router.post('/opportunities', authenticateToken, createOpportunity);
router.get('/talent', searchTalent);
router.get('/my-applications', authenticateToken, getMyApplications);
router.post('/opportunities/:opportunityId/apply', authenticateToken, applyForOpportunity);
router.get('/opportunities/:opportunityId/applications', authenticateToken, getApplicationsForOpportunity);
router.patch('/applications/:applicationId/status', authenticateToken, updateApplicationStatus);

export default router;
