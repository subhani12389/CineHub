import { Router } from 'express';
import { authenticate } from '../../middleware/auth';
import {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  addCastBlueprint,
  addCrewBlueprint,
  addEquipmentItem,
  addLocationPlan,
  addBudgetItem,
  addScheduleTask
} from './projects.controller';

const router = Router();

router.get('/', authenticate, getProjects);
router.get('/:id', authenticate, getProjectById);
router.post('/', authenticate, createProject);
router.put('/:id', authenticate, updateProject);

router.post('/:id/cast', authenticate, addCastBlueprint);
router.post('/:id/crew', authenticate, addCrewBlueprint);
router.post('/:id/equipment', authenticate, addEquipmentItem);
router.post('/:id/locations', authenticate, addLocationPlan);
router.post('/:id/budget', authenticate, addBudgetItem);
router.post('/:id/schedule', authenticate, addScheduleTask);

export default router;
