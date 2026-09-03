import { Response } from 'express';
import { Goal } from '../models/Goal.js';
import { sendSuccess, sendError } from '../utils/apiResponse.js';
import { AuthenticatedRequest } from '../middleware/auth.js';
import { asyncWrapper } from '../utils/asyncWrapper.js';

export const getGoals = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { status } = req.query;

  const query: any = { userId };
  if (status) query.status = status;

  const goals = await Goal.find(query).sort({ endDate: 1 });

  sendSuccess(res, 'Goals fetched successfully', { goals, count: goals.length });
});

export const getGoalById = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { id } = req.params;

  const goal = await Goal.findOne({ _id: id, userId });
  if (!goal) {
    sendError(res, 'Goal not found', 404);
    return;
  }

  sendSuccess(res, 'Goal fetched successfully', { goal });
});

export const createGoal = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { title, description, target, currentValue, unit, startDate, endDate, status } = req.body;

  const goal = await Goal.create({
    userId,
    title,
    description: description || '',
    target,
    currentValue: currentValue || 0,
    unit: unit || 'hours',
    startDate: startDate ? new Date(startDate) : new Date(),
    endDate: new Date(endDate),
    status: status || 'Active',
  });

  sendSuccess(res, 'Goal created successfully', { goal }, 201);
});

export const updateGoal = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { id } = req.params;

  const updateData: any = { ...req.body };
  if (updateData.startDate) updateData.startDate = new Date(updateData.startDate);
  if (updateData.endDate) updateData.endDate = new Date(updateData.endDate);

  const goal = await Goal.findOneAndUpdate(
    { _id: id, userId },
    { $set: updateData },
    { new: true, runValidators: true }
  );

  if (!goal) {
    sendError(res, 'Goal not found', 404);
    return;
  }

  sendSuccess(res, 'Goal updated successfully', { goal });
});

export const updateGoalProgress = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { id } = req.params;
  const { currentValue } = req.body;

  const goal = await Goal.findOne({ _id: id, userId });
  if (!goal) {
    sendError(res, 'Goal not found', 404);
    return;
  }

  goal.currentValue = currentValue;
  if (goal.currentValue >= goal.target && goal.status === 'Active') {
    goal.status = 'Achieved';
  }
  await goal.save();

  sendSuccess(res, 'Goal progress updated successfully', { goal });
});

export const deleteGoal = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { id } = req.params;

  const goal = await Goal.findOneAndDelete({ _id: id, userId });
  if (!goal) {
    sendError(res, 'Goal not found', 404);
    return;
  }

  sendSuccess(res, 'Goal deleted successfully');
});
