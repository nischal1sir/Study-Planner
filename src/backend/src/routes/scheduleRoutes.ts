import { Router } from 'express';
import {
  getSchedules,
  getScheduleById,
  createSchedule,
  updateSchedule,
  toggleSchedule,
  deleteSchedule,
} from '../controllers/scheduleController.js';
import { authenticate } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';
import { createScheduleSchema, updateScheduleSchema } from '../validators/scheduleValidator.js';

const router = Router();

router.use(authenticate);

router.get('/', getSchedules);
router.get('/:id', getScheduleById);
router.post('/', validateRequest(createScheduleSchema), createSchedule);
router.put('/:id', validateRequest(updateScheduleSchema), updateSchedule);
router.patch('/:id/toggle', toggleSchedule);
router.delete('/:id', deleteSchedule);

export default router;
