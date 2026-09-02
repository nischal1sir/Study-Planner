import { Router } from 'express';
import {
  getGoals,
  getGoalById,
  createGoal,
  updateGoal,
  updateGoalProgress,
  deleteGoal,
} from '../controllers/goalController.js';
import { authenticate } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';
import {
  createGoalSchema,
  updateGoalSchema,
  updateGoalProgressSchema,
} from '../validators/goalValidator.js';

const router = Router();

router.use(authenticate);

router.get('/', getGoals);
router.get('/:id', getGoalById);
router.post('/', validateRequest(createGoalSchema), createGoal);
router.put('/:id', validateRequest(updateGoalSchema), updateGoal);
router.patch('/:id/progress', validateRequest(updateGoalProgressSchema), updateGoalProgress);
router.delete('/:id', deleteGoal);

export default router;
