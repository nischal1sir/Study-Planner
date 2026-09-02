import mongoose, { Schema, Document } from 'mongoose';

export interface ISubject extends Document {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  name: string;
  code?: string;
  teacher?: string;
  description?: string;
  targetGrade?: string;
  color: string;
  createdAt: Date;
  updatedAt: Date;
}

const SubjectSchema: Schema<ISubject> = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    name: { type: String, required: true, trim: true },
    code: { type: String, trim: true, default: '' },
    teacher: { type: String, trim: true, default: '' },
    description: { type: String, default: '' },
    targetGrade: { type: String, default: '' },
    color: { type: String, default: '#4F46E5' },
  },
  { timestamps: true }
);

SubjectSchema.index({ userId: 1, name: 1 });

export const Subject = mongoose.model<ISubject>('Subject', SubjectSchema);
