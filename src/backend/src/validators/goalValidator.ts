import { z } from 'zod';

export const createGoalSchema = z.object({
  title: z.string().min(1, 'Goal title is required'),
  description: z.string().optional(),
  target: z.number().positive('Target must be greater than 0'),
  currentValue: z.number().min(0).optional(),
  unit: z.string().optional(),
  startDate: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), {
      message: 'Invalid start date format',
    })
    .optional(),
  endDate: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: 'Invalid end date format',
  }),
  status: z.enum(['Active', 'Achieved', 'Failed']).optional(),
});

export const updateGoalSchema = z.object({
  title: z.string().min(1, 'Goal title is required').optional(),
  description: z.string().optional(),
  target: z.number().positive('Target must be greater than 0').optional(),
  currentValue: z.number().min(0).optional(),
  unit: z.string().optional(),
  startDate: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), {
      message: 'Invalid start date format',
    })
    .optional(),
  endDate: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), {
      message: 'Invalid end date format',
    })
    .optional(),
  status: z.enum(['Active', 'Achieved', 'Failed']).optional(),
});

export const updateGoalProgressSchema = z.object({
  currentValue: z.number().min(0, 'Progress value must be at least 0'),
});
