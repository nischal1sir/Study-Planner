import { z } from 'zod';

export const createTaskSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  dueDate: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), {
      message: 'Invalid due date format',
    })
    .optional(),
  priority: z.enum(['Low', 'Medium', 'High', 'Urgent']).optional(),
  status: z.enum(['Pending', 'In Progress', 'Completed']).optional(),
  reminderTime: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), {
      message: 'Invalid reminder time format',
    })
    .optional(),
});

export const updateTaskSchema = z.object({
  title: z.string().min(1, 'Title is required').optional(),
  description: z.string().optional(),
  dueDate: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), {
      message: 'Invalid due date format',
    })
    .optional(),
  priority: z.enum(['Low', 'Medium', 'High', 'Urgent']).optional(),
  status: z.enum(['Pending', 'In Progress', 'Completed']).optional(),
  reminderTime: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), {
      message: 'Invalid reminder time format',
    })
    .optional(),
});
