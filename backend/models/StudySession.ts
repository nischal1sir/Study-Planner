import mongoose, { Schema, Document } from 'mongoose';

export interface IStudySession extends Document {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  subjectId?: mongoose.Types.ObjectId;
  topic?: string;
  startTime: Date;
  endTime?: Date;
  duration: number; // in seconds
  date: Date;
  notes?: string;
  isPomodoro: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const StudySessionSchema: Schema<IStudySession> = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    subjectId: { type: Schema.Types.ObjectId, ref: 'Subject', index: true },
    topic: { type: String, default: '' },
    startTime: { type: Date, required: true, default: Date.now },
    endTime: { type: Date },
    duration: { type: Number, required: true, default: 0 },
    date: { type: Date, required: true, default: Date.now, index: true },
    notes: { type: String, default: '' },
    isPomodoro: { type: Boolean, default: false },
  },
  { timestamps: true }
);

StudySessionSchema.index({ userId: 1, date: 1 });

export const StudySession = mongoose.model<IStudySession>('StudySession', StudySessionSchema);
