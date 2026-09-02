import { Response } from 'express';
import { Subject } from '../models/Subject.js';
import { sendSuccess, sendError } from '../utils/apiResponse.js';
import { AuthenticatedRequest } from '../middleware/auth.js';
import { asyncWrapper } from '../utils/asyncWrapper.js';

export const getSubjects = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const subjects = await Subject.find({ userId }).sort({ createdAt: -1 });
  sendSuccess(res, 'Subjects fetched successfully', { subjects, count: subjects.length });
});

export const getSubjectById = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { id } = req.params;

  const subject = await Subject.findOne({ _id: id, userId });
  if (!subject) {
    sendError(res, 'Subject not found', 404);
    return;
  }

  sendSuccess(res, 'Subject fetched successfully', { subject });
});

export const createSubject = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { name, code, teacher, description, targetGrade, color } = req.body;

  const subject = await Subject.create({
    userId,
    name,
    code: code || '',
    teacher: teacher || '',
    description: description || '',
    targetGrade: targetGrade || '',
    color: color || '#4F46E5',
  });

  sendSuccess(res, 'Subject created successfully', { subject }, 201);
});

export const updateSubject = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { id } = req.params;

  const subject = await Subject.findOneAndUpdate(
    { _id: id, userId },
    { $set: req.body },
    { new: true, runValidators: true }
  );

  if (!subject) {
    sendError(res, 'Subject not found', 404);
    return;
  }

  sendSuccess(res, 'Subject updated successfully', { subject });
});

export const deleteSubject = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { id } = req.params;

  const subject = await Subject.findOneAndDelete({ _id: id, userId });
  if (!subject) {
    sendError(res, 'Subject not found', 404);
    return;
  }

  sendSuccess(res, 'Subject deleted successfully');
});
