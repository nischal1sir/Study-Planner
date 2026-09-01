import mongoose, { Schema, Document } from 'mongoose';

export type PriorityLevel = 'Low' | 'Medium' | 'High' | 'Urgent';
export type AssignmentStatus = 'Not Started' | 'In Progress' | 'Completed';

export interface IAssignment extends Document {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  subjectId: mongoose.Types.ObjectId;
  title: string;
  description?: string;
  dueDate: Date;
  priority: PriorityLevel;
  status: AssignmentStatus;
  progress: number;
  createdAt: Date;
  updatedAt: Date;
}

const AssignmentSchema: Schema<IAssignment> = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    subjectId: { type: Schema.Types.ObjectId, ref: 'Subject', required: true, index: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    dueDate: { type: Date, required: true, index: true },
    priority: { type: String, enum: ['Low', 'Medium', 'High', 'Urgent'], default: 'Medium' },
    status: { type: String, enum: ['Not Started', 'In Progress', 'Completed'], default: 'Not Started' },
    progress: { type: Number, min: 0, max: 100, default: 0 },
  },
  { timestamps: true }
);

AssignmentSchema.index({ userId: 1, dueDate: 1 });
AssignmentSchema.index({ userId: 1, status: 1 });

export const Assignment = mongoose.model<IAssignment>('Assignment', AssignmentSchema);
