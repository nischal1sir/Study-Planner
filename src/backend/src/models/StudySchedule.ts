import mongoose, { Schema, Document } from 'mongoose';

export type RepeatType = 'Once' | 'Daily' | 'Weekly' | 'Custom';
export type DayOfWeek = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export interface IStudySchedule extends Document {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  subjectId?: mongoose.Types.ObjectId;
  title: string;
  startTime: string; // e.g. "18:00"
  endTime: string;   // e.g. "19:00"
  repeatType: RepeatType;
  days: DayOfWeek[];
  enabled: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const StudyScheduleSchema: Schema<IStudySchedule> = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    subjectId: { type: Schema.Types.ObjectId, ref: 'Subject' },
    title: { type: String, required: true, trim: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    repeatType: { type: String, enum: ['Once', 'Daily', 'Weekly', 'Custom'], default: 'Weekly' },
    days: [{ type: String, enum: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] }],
    enabled: { type: Boolean, default: true },
  },
  { timestamps: true }
);

StudyScheduleSchema.index({ userId: 1, enabled: 1 });

export const StudySchedule = mongoose.model<IStudySchedule>('StudySchedule', StudyScheduleSchema);
