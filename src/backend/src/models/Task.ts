import mongoose, { Schema, Document } from 'mongoose';
import { PriorityLevel } from './Assignment.js';

export type TaskStatus = 'Pending' | 'In Progress' | 'Completed';

export interface ITask extends Document {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  title: string;
  description?: string;
  dueDate?: Date;
  priority: PriorityLevel;
  status: TaskStatus;
  reminderTime?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const TaskSchema: Schema<ITask> = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    dueDate: { type: Date },
    priority: { type: String, enum: ['Low', 'Medium', 'High', 'Urgent'], default: 'Medium' },
    status: { type: String, enum: ['Pending', 'In Progress', 'Completed'], default: 'Pending' },
    reminderTime: { type: Date },
  },
  { timestamps: true }
);

TaskSchema.index({ userId: 1, status: 1 });

export const Task = mongoose.model<ITask>('Task', TaskSchema);
