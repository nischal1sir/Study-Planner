import { z } from 'zod';

export const createAssignmentSchema = z.object({
  subjectId: z.string().min(1, 'Subject ID is required'),
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  dueDate: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: 'Invalid due date format',
  }),
  priority: z.enum(['Low', 'Medium', 'High', 'Urgent']).optional(),
  status: z.enum(['Not Started', 'In Progress', 'Completed']).optional(),
  progress: z.number().min(0).max(100).optional(),
});

export const updateAssignmentSchema = z.object({
  subjectId: z.string().optional(),
  title: z.string().min(1, 'Title is required').optional(),
  description: z.string().optional(),
  dueDate: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), {
      message: 'Invalid due date format',
    })
    .optional(),
  priority: z.enum(['Low', 'Medium', 'High', 'Urgent']).optional(),
  status: z.enum(['Not Started', 'In Progress', 'Completed']).optional(),
  progress: z.number().min(0).max(100).optional(),
});
