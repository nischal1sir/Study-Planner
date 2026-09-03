import { z } from 'zod';

const dayEnum = z.enum(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']);

export const createScheduleSchema = z.object({
  subjectId: z.string().optional(),
  title: z.string().min(1, 'Title is required'),
  startTime: z.string().min(1, 'Start time is required'),
  endTime: z.string().min(1, 'End time is required'),
  repeatType: z.enum(['Once', 'Daily', 'Weekly', 'Custom']).optional(),
  days: z.array(dayEnum).optional(),
  enabled: z.boolean().optional(),
});

export const updateScheduleSchema = z.object({
  subjectId: z.string().optional(),
  title: z.string().min(1, 'Title is required').optional(),
  startTime: z.string().optional(),
  endTime: z.string().optional(),
  repeatType: z.enum(['Once', 'Daily', 'Weekly', 'Custom']).optional(),
  days: z.array(dayEnum).optional(),
  enabled: z.boolean().optional(),
});
