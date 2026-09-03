import { Response } from 'express';
import { StudySession } from '../models/StudySession.js';
import { sendSuccess, sendError } from '../utils/apiResponse.js';
import { AuthenticatedRequest } from '../middleware/auth.js';
import { asyncWrapper } from '../utils/asyncWrapper.js';

export const createStudySession = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { subjectId, topic, startTime, endTime, duration, notes, isPomodoro } = req.body;

  const session = await StudySession.create({
    userId,
    subjectId: subjectId || undefined,
    topic: topic || '',
    startTime: startTime ? new Date(startTime) : new Date(),
    endTime: endTime ? new Date(endTime) : new Date(),
    duration: duration || 0,
    date: new Date(),
    notes: notes || '',
    isPomodoro: isPomodoro || false,
  });

  if (session.subjectId) {
    await session.populate('subjectId', 'name color code');
  }

  sendSuccess(res, 'Study session recorded successfully', { session }, 201);
});

export const getStudySessions = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { subjectId, isPomodoro, startDate, endDate } = req.query;

  const query: any = { userId };
  if (subjectId) query.subjectId = subjectId;
  if (isPomodoro !== undefined) query.isPomodoro = isPomodoro === 'true';

  if (startDate || endDate) {
    query.date = {};
    if (startDate) query.date.$gte = new Date(startDate as string);
    if (endDate) query.date.$lte = new Date(endDate as string);
  }

  const sessions = await StudySession.find(query)
    .populate('subjectId', 'name color code')
    .sort({ date: -1 });

  sendSuccess(res, 'Study sessions fetched successfully', { sessions, count: sessions.length });
});

export const getStudyStats = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;

  const sessions = await StudySession.find({ userId });

  const totalDurationSeconds = sessions.reduce((acc, s) => acc + (s.duration || 0), 0);
  const totalHours = Math.round((totalDurationSeconds / 3600) * 10) / 10;

  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  const todaySessions = sessions.filter((s) => new Date(s.date) >= startOfToday);
  const todaySeconds = todaySessions.reduce((acc, s) => acc + (s.duration || 0), 0);
  const todayMinutes = Math.round(todaySeconds / 60);

  // Unique days study calculation for streak count
  const studyDates = new Set(
    sessions.map((s) => new Date(s.date).toISOString().split('T')[0])
  );

  sendSuccess(res, 'Study statistics fetched successfully', {
    totalSessions: sessions.length,
    totalHours,
    todayMinutes,
    activeDaysCount: studyDates.size,
  });
});

export const deleteStudySession = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { id } = req.params;

  const session = await StudySession.findOneAndDelete({ _id: id, userId });
  if (!session) {
    sendError(res, 'Study session not found', 404);
    return;
  }

  sendSuccess(res, 'Study session deleted successfully');
});
