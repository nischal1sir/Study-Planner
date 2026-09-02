import { z } from 'zod';

export const createNoteSchema = z.object({
  subjectId: z.string().optional(),
  title: z.string().min(1, 'Title is required'),
  content: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

export const updateNoteSchema = z.object({
  subjectId: z.string().optional(),
  title: z.string().min(1, 'Title is required').optional(),
  content: z.string().optional(),
  tags: z.array(z.string()).optional(),
});
