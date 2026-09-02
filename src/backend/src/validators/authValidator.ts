import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  avatarUrl: z.string().optional(),
  academicInfo: z
    .object({
      institution: z.string().optional(),
      major: z.string().optional(),
      gradeLevel: z.string().optional(),
    })
    .optional(),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const refreshTokenSchema = z.object({
  refreshToken: z.string().min(1, 'Refresh token is required'),
});

export const updateProfileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').optional(),
  avatarUrl: z.string().optional(),
  academicInfo: z
    .object({
      institution: z.string().optional(),
      major: z.string().optional(),
      gradeLevel: z.string().optional(),
    })
    .optional(),
  settings: z
    .object({
      theme: z.enum(['light', 'dark', 'system']).optional(),
      notificationsEnabled: z.boolean().optional(),
      reminderBeforeMinutes: z.number().min(0).optional(),
      defaultStudyDuration: z.number().min(1).optional(),
      defaultBreakDuration: z.number().min(1).optional(),
      startOfWeek: z.enum(['Monday', 'Sunday']).optional(),
    })
    .optional(),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string().min(6, 'New password must be at least 6 characters'),
});
