import { Router } from 'express';
import {
  getAssignments,
  getAssignmentById,
  createAssignment,
  updateAssignment,
  deleteAssignment,
  getAssignmentStats,
} from '../controllers/assignmentController.js';
import { authenticate } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';
import { createAssignmentSchema, updateAssignmentSchema } from '../validators/assignmentValidator.js';

const router = Router();

router.use(authenticate);

router.get('/stats', getAssignmentStats);
router.get('/', getAssignments);
router.get('/:id', getAssignmentById);
router.post('/', validateRequest(createAssignmentSchema), createAssignment);
router.put('/:id', validateRequest(updateAssignmentSchema), updateAssignment);
router.delete('/:id', deleteAssignment);

export default router;
