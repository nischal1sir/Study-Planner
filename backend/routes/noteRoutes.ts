import { Router } from 'express';
import {
  getNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
} from '../controllers/noteController.js';
import { authenticate } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';
import { createNoteSchema, updateNoteSchema } from '../validators/noteValidator.js';

const router = Router();

router.use(authenticate);

router.get('/', getNotes);
router.get('/:id', getNoteById);
router.post('/', validateRequest(createNoteSchema), createNote);
router.put('/:id', validateRequest(updateNoteSchema), updateNote);
router.delete('/:id', deleteNote);

export default router;
