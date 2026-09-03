import { z } from 'zod';

export const createSubjectSchema = z.object({
  name: z.string().min(1, 'Subject name is required'),
  code: z.string().optional(),
  teacher: z.string().optional(),
  description: z.string().optional(),
  targetGrade: z.string().optional(),
  color: z.string().optional(),
});

export const updateSubjectSchema = z.object({
  name: z.string().min(1, 'Subject name is required').optional(),
  code: z.string().optional(),
  teacher: z.string().optional(),
  description: z.string().optional(),
  targetGrade: z.string().optional(),
  color: z.string().optional(),
});
