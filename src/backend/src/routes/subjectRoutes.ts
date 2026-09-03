import { Router } from 'express';
import {
  getSubjects,
  getSubjectById,
  createSubject,
  updateSubject,
  deleteSubject,
} from '../controllers/subjectController.js';
import { authenticate } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';
import { createSubjectSchema, updateSubjectSchema } from '../validators/subjectValidator.js';

const router = Router();

router.use(authenticate);

router.get('/', getSubjects);
router.get('/:id', getSubjectById);
router.post('/', validateRequest(createSubjectSchema), createSubject);
router.put('/:id', validateRequest(updateSubjectSchema), updateSubject);
router.delete('/:id', deleteSubject);

export default router;
