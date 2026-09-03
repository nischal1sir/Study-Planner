import { Response } from 'express';
import { Task } from '../models/Task.js';
import { sendSuccess, sendError } from '../utils/apiResponse.js';
import { AuthenticatedRequest } from '../middleware/auth.js';
import { asyncWrapper } from '../utils/asyncWrapper.js';

export const getTasks = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { status, priority } = req.query;

  const query: any = { userId };
  if (status) query.status = status;
  if (priority) query.priority = priority;

  const tasks = await Task.find(query).sort({ createdAt: -1 });

  sendSuccess(res, 'Tasks fetched successfully', { tasks, count: tasks.length });
});

export const getTaskById = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { id } = req.params;

  const task = await Task.findOne({ _id: id, userId });
  if (!task) {
    sendError(res, 'Task not found', 404);
    return;
  }

  sendSuccess(res, 'Task fetched successfully', { task });
});

export const createTask = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { title, description, dueDate, priority, status, reminderTime } = req.body;

  const task = await Task.create({
    userId,
    title,
    description: description || '',
    dueDate: dueDate ? new Date(dueDate) : undefined,
    priority: priority || 'Medium',
    status: status || 'Pending',
    reminderTime: reminderTime ? new Date(reminderTime) : undefined,
  });

  sendSuccess(res, 'Task created successfully', { task }, 201);
});

export const updateTask = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { id } = req.params;

  const updateData: any = { ...req.body };
  if (updateData.dueDate) updateData.dueDate = new Date(updateData.dueDate);
  if (updateData.reminderTime) updateData.reminderTime = new Date(updateData.reminderTime);

  const task = await Task.findOneAndUpdate(
    { _id: id, userId },
    { $set: updateData },
    { new: true, runValidators: true }
  );

  if (!task) {
    sendError(res, 'Task not found', 404);
    return;
  }

  sendSuccess(res, 'Task updated successfully', { task });
});

export const deleteTask = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { id } = req.params;

  const task = await Task.findOneAndDelete({ _id: id, userId });
  if (!task) {
    sendError(res, 'Task not found', 404);
    return;
  }

  sendSuccess(res, 'Task deleted successfully');
});

export const toggleTaskStatus = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { id } = req.params;

  const task = await Task.findOne({ _id: id, userId });
  if (!task) {
    sendError(res, 'Task not found', 404);
    return;
  }

  task.status = task.status === 'Completed' ? 'Pending' : 'Completed';
  await task.save();

  sendSuccess(res, `Task marked as ${task.status}`, { task });
});
