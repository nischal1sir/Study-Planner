import { Router } from 'express';
import {
  getExams,
  getExamById,
  createExam,
  updateExam,
  deleteExam,
  getUpcomingExams,
} from '../controllers/examController.js';
import { authenticate } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';
import { createExamSchema, updateExamSchema } from '../validators/examValidator.js';

const router = Router();

router.use(authenticate);

router.get('/upcoming', getUpcomingExams);
router.get('/', getExams);
router.get('/:id', getExamById);
router.post('/', validateRequest(createExamSchema), createExam);
router.put('/:id', validateRequest(updateExamSchema), updateExam);
router.delete('/:id', deleteExam);

export default router;
