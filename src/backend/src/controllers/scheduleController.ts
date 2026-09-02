import { Response } from 'express';
import { StudySchedule } from '../models/StudySchedule.js';
import { sendSuccess, sendError } from '../utils/apiResponse.js';
import { AuthenticatedRequest } from '../middleware/auth.js';
import { asyncWrapper } from '../utils/asyncWrapper.js';

export const getSchedules = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { enabled, subjectId } = req.query;

  const query: any = { userId };
  if (enabled !== undefined) query.enabled = enabled === 'true';
  if (subjectId) query.subjectId = subjectId;

  const schedules = await StudySchedule.find(query)
    .populate('subjectId', 'name color code')
    .sort({ startTime: 1 });

  sendSuccess(res, 'Study schedules fetched successfully', { schedules, count: schedules.length });
});

export const getScheduleById = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { id } = req.params;

  const schedule = await StudySchedule.findOne({ _id: id, userId }).populate('subjectId', 'name color code');
  if (!schedule) {
    sendError(res, 'Study schedule not found', 404);
    return;
  }

  sendSuccess(res, 'Study schedule fetched successfully', { schedule });
});

export const createSchedule = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { subjectId, title, startTime, endTime, repeatType, days, enabled } = req.body;

  const schedule = await StudySchedule.create({
    userId,
    subjectId: subjectId || undefined,
    title,
    startTime,
    endTime,
    repeatType: repeatType || 'Weekly',
    days: days || ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    enabled: enabled !== undefined ? enabled : true,
  });

  if (schedule.subjectId) {
    await schedule.populate('subjectId', 'name color code');
  }

  sendSuccess(res, 'Study schedule created successfully', { schedule }, 201);
});

export const updateSchedule = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { id } = req.params;

  const schedule = await StudySchedule.findOneAndUpdate(
    { _id: id, userId },
    { $set: req.body },
    { new: true, runValidators: true }
  ).populate('subjectId', 'name color code');

  if (!schedule) {
    sendError(res, 'Study schedule not found', 404);
    return;
  }

  sendSuccess(res, 'Study schedule updated successfully', { schedule });
});

export const toggleSchedule = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { id } = req.params;

  const schedule = await StudySchedule.findOne({ _id: id, userId });
  if (!schedule) {
    sendError(res, 'Study schedule not found', 404);
    return;
  }

  schedule.enabled = !schedule.enabled;
  await schedule.save();

  sendSuccess(res, `Schedule ${schedule.enabled ? 'enabled' : 'disabled'}`, { schedule });
});

export const deleteSchedule = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { id } = req.params;

  const schedule = await StudySchedule.findOneAndDelete({ _id: id, userId });
  if (!schedule) {
    sendError(res, 'Study schedule not found', 404);
    return;
  }

  sendSuccess(res, 'Study schedule deleted successfully');
});
