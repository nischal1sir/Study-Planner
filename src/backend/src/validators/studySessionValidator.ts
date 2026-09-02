import { z } from 'zod';

export const createStudySessionSchema = z.object({
  subjectId: z.string().optional(),
  topic: z.string().optional(),
  startTime: z.string().optional(),
  endTime: z.string().optional(),
  duration: z.number().min(0, 'Duration must be positive'),
  notes: z.string().optional(),
  isPomodoro: z.boolean().optional(),
});
