import mongoose, { Schema, Document } from 'mongoose';

export type ExamStatus = 'Upcoming' | 'Completed' | 'Cancelled';

export interface IExam extends Document {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  subjectId: mongoose.Types.ObjectId;
  title: string;
  description?: string;
  examDate: Date;
  examTime: string;
  location?: string;
  preparationProgress: number;
  status: ExamStatus;
  createdAt: Date;
  updatedAt: Date;
}

const ExamSchema: Schema<IExam> = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    subjectId: { type: Schema.Types.ObjectId, ref: 'Subject', required: true, index: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    examDate: { type: Date, required: true, index: true },
    examTime: { type: String, required: true, default: '09:00 AM' },
    location: { type: String, default: '' },
    preparationProgress: { type: Number, min: 0, max: 100, default: 0 },
    status: { type: String, enum: ['Upcoming', 'Completed', 'Cancelled'], default: 'Upcoming' },
  },
  { timestamps: true }
);

ExamSchema.index({ userId: 1, examDate: 1 });

export const Exam = mongoose.model<IExam>('Exam', ExamSchema);
