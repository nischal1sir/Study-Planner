import { Router } from 'express';
import {
  createStudySession,
  getStudySessions,
  getStudyStats,
  deleteStudySession,
} from '../controllers/studySessionController.js';
import { authenticate } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';
import { createStudySessionSchema } from '../validators/studySessionValidator.js';

const router = Router();

router.use(authenticate);

router.get('/stats', getStudyStats);
router.get('/', getStudySessions);
router.post('/', validateRequest(createStudySessionSchema), createStudySession);
router.delete('/:id', deleteStudySession);

export default router;
