import mongoose, { Schema, Document } from 'mongoose';

export type GoalStatus = 'Active' | 'Achieved' | 'Failed';

export interface IGoal extends Document {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  title: string;
  description?: string;
  target: number;
  currentValue: number;
  unit: string;
  startDate: Date;
  endDate: Date;
  status: GoalStatus;
  createdAt: Date;
  updatedAt: Date;
}

const GoalSchema: Schema<IGoal> = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    target: { type: Number, required: true },
    currentValue: { type: Number, default: 0 },
    unit: { type: String, default: 'hours' },
    startDate: { type: Date, default: Date.now },
    endDate: { type: Date, required: true },
    status: { type: String, enum: ['Active', 'Achieved', 'Failed'], default: 'Active' },
  },
  { timestamps: true }
);

GoalSchema.index({ userId: 1, status: 1 });

export const Goal = mongoose.model<IGoal>('Goal', GoalSchema);
