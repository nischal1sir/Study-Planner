import mongoose, { Schema, Document } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  email: string;
  password: string;
  avatarUrl?: string;
  academicInfo?: {
    institution?: string;
    major?: string;
    gradeLevel?: string;
  };
  settings?: {
    theme?: 'light' | 'dark' | 'system';
    notificationsEnabled?: boolean;
    reminderBeforeMinutes?: number;
    defaultStudyDuration?: number; // in minutes
    defaultBreakDuration?: number; // in minutes
    startOfWeek?: 'Monday' | 'Sunday';
  };
  refreshToken?: string;
  comparePassword(candidatePassword: string): Promise<boolean>;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema<IUser> = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    password: { type: String, required: true, select: false },
    avatarUrl: { type: String, default: '' },
    academicInfo: {
      institution: { type: String, default: '' },
      major: { type: String, default: '' },
      gradeLevel: { type: String, default: '' },
    },
    settings: {
      theme: { type: String, enum: ['light', 'dark', 'system'], default: 'system' },
      notificationsEnabled: { type: Boolean, default: true },
      reminderBeforeMinutes: { type: Number, default: 30 },
      defaultStudyDuration: { type: Number, default: 25 },
      defaultBreakDuration: { type: Number, default: 5 },
      startOfWeek: { type: String, enum: ['Monday', 'Sunday'], default: 'Monday' },
    },
    refreshToken: { type: String, select: false },
  },
  { timestamps: true }
);

UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error: any) {
    next(error);
  }
});

UserSchema.methods.comparePassword = async function (candidatePassword: string): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

export const User = mongoose.model<IUser>('User', UserSchema);
