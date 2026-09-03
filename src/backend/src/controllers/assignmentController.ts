import { Response } from 'express';
import { Assignment } from '../models/Assignment.js';
import { sendSuccess, sendError } from '../utils/apiResponse.js';
import { AuthenticatedRequest } from '../middleware/auth.js';
import { asyncWrapper } from '../utils/asyncWrapper.js';

export const getAssignments = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { status, subjectId, priority } = req.query;

  const query: any = { userId };
  if (status) query.status = status;
  if (subjectId) query.subjectId = subjectId;
  if (priority) query.priority = priority;

  const assignments = await Assignment.find(query)
    .populate('subjectId', 'name color code')
    .sort({ dueDate: 1 });

  sendSuccess(res, 'Assignments fetched successfully', { assignments, count: assignments.length });
});

export const getAssignmentById = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { id } = req.params;

  const assignment = await Assignment.findOne({ _id: id, userId }).populate('subjectId', 'name color code');
  if (!assignment) {
    sendError(res, 'Assignment not found', 404);
    return;
  }

  sendSuccess(res, 'Assignment fetched successfully', { assignment });
});

export const createAssignment = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { subjectId, title, description, dueDate, priority, status, progress } = req.body;

  const assignment = await Assignment.create({
    userId,
    subjectId,
    title,
    description: description || '',
    dueDate: new Date(dueDate),
    priority: priority || 'Medium',
    status: status || 'Not Started',
    progress: progress !== undefined ? progress : 0,
  });

  await assignment.populate('subjectId', 'name color code');

  sendSuccess(res, 'Assignment created successfully', { assignment }, 201);
});

export const updateAssignment = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { id } = req.params;

  const updateData: any = { ...req.body };
  if (updateData.dueDate) {
    updateData.dueDate = new Date(updateData.dueDate);
  }

  const assignment = await Assignment.findOneAndUpdate(
    { _id: id, userId },
    { $set: updateData },
    { new: true, runValidators: true }
  ).populate('subjectId', 'name color code');

  if (!assignment) {
    sendError(res, 'Assignment not found', 404);
    return;
  }

  sendSuccess(res, 'Assignment updated successfully', { assignment });
});

export const deleteAssignment = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { id } = req.params;

  const assignment = await Assignment.findOneAndDelete({ _id: id, userId });
  if (!assignment) {
    sendError(res, 'Assignment not found', 404);
    return;
  }

  sendSuccess(res, 'Assignment deleted successfully');
});

export const getAssignmentStats = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;

  const total = await Assignment.countDocuments({ userId });
  const completed = await Assignment.countDocuments({ userId, status: 'Completed' });
  const inProgress = await Assignment.countDocuments({ userId, status: 'In Progress' });
  const notStarted = await Assignment.countDocuments({ userId, status: 'Not Started' });

  const now = new Date();
  const overdue = await Assignment.countDocuments({
    userId,
    status: { $ne: 'Completed' },
    dueDate: { $lt: now },
  });

  sendSuccess(res, 'Assignment statistics fetched', {
    total,
    completed,
    inProgress,
    notStarted,
    overdue,
  });
});
