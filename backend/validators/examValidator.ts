import { z } from 'zod';

export const createExamSchema = z.object({
  subjectId: z.string().min(1, 'Subject ID is required'),
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  examDate: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: 'Invalid exam date format',
  }),
  examTime: z.string().optional(),
  location: z.string().optional(),
  preparationProgress: z.number().min(0).max(100).optional(),
  status: z.enum(['Upcoming', 'Completed', 'Cancelled']).optional(),
});

export const updateExamSchema = z.object({
  subjectId: z.string().optional(),
  title: z.string().min(1, 'Title is required').optional(),
  description: z.string().optional(),
  examDate: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), {
      message: 'Invalid exam date format',
    })
    .optional(),
  examTime: z.string().optional(),
  location: z.string().optional(),
  preparationProgress: z.number().min(0).max(100).optional(),
  status: z.enum(['Upcoming', 'Completed', 'Cancelled']).optional(),
});
