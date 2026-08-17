import { Router } from 'express';
import { authenticate } from '../../middleware/auth';
import {
  getAdminStats,
  getReports,
  updateReportStatus,
  getVerifications,
  reviewVerification,
  getLocationCostData,
  addLocationCostData,
  getAuditLogs
} from './admin.controller';

const router = Router();

// Middleware to enforce admin role
const requireAdmin = (req: any, res: any, next: any) => {
  if (req.user?.role !== 'ADMIN') {
    return res.status(403).json({ success: false, message: 'Admin access required' });
  }
  next();
};

router.get('/stats', authenticate, requireAdmin, getAdminStats);
router.get('/reports', authenticate, requireAdmin, getReports);
router.patch('/reports/:id', authenticate, requireAdmin, updateReportStatus);

router.get('/verifications', authenticate, requireAdmin, getVerifications);
router.patch('/verifications/:id', authenticate, requireAdmin, reviewVerification);

router.get('/location-costs', authenticate, getLocationCostData);
router.post('/location-costs', authenticate, requireAdmin, addLocationCostData);

router.get('/audit-logs', authenticate, requireAdmin, getAuditLogs);

export default router;
