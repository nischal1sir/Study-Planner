import { Response } from 'express';
import { Exam } from '../models/Exam.js';
import { sendSuccess, sendError } from '../utils/apiResponse.js';
import { AuthenticatedRequest } from '../middleware/auth.js';
import { asyncWrapper } from '../utils/asyncWrapper.js';

export const getExams = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { status, subjectId } = req.query;

  const query: any = { userId };
  if (status) query.status = status;
  if (subjectId) query.subjectId = subjectId;

  const exams = await Exam.find(query)
    .populate('subjectId', 'name color code')
    .sort({ examDate: 1 });

  sendSuccess(res, 'Exams fetched successfully', { exams, count: exams.length });
});

export const getExamById = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { id } = req.params;

  const exam = await Exam.findOne({ _id: id, userId }).populate('subjectId', 'name color code');
  if (!exam) {
    sendError(res, 'Exam not found', 404);
    return;
  }

  sendSuccess(res, 'Exam fetched successfully', { exam });
});

export const createExam = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { subjectId, title, description, examDate, examTime, location, preparationProgress, status } = req.body;

  const exam = await Exam.create({
    userId,
    subjectId,
    title,
    description: description || '',
    examDate: new Date(examDate),
    examTime: examTime || '09:00 AM',
    location: location || '',
    preparationProgress: preparationProgress !== undefined ? preparationProgress : 0,
    status: status || 'Upcoming',
  });

  await exam.populate('subjectId', 'name color code');

  sendSuccess(res, 'Exam created successfully', { exam }, 201);
});

export const updateExam = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { id } = req.params;

  const updateData: any = { ...req.body };
  if (updateData.examDate) {
    updateData.examDate = new Date(updateData.examDate);
  }

  const exam = await Exam.findOneAndUpdate(
    { _id: id, userId },
    { $set: updateData },
    { new: true, runValidators: true }
  ).populate('subjectId', 'name color code');

  if (!exam) {
    sendError(res, 'Exam not found', 404);
    return;
  }

  sendSuccess(res, 'Exam updated successfully', { exam });
});

export const deleteExam = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { id } = req.params;

  const exam = await Exam.findOneAndDelete({ _id: id, userId });
  if (!exam) {
    sendError(res, 'Exam not found', 404);
    return;
  }

  sendSuccess(res, 'Exam deleted successfully');
});

export const getUpcomingExams = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const now = new Date();

  const exams = await Exam.find({
    userId,
    status: 'Upcoming',
    examDate: { $gte: now },
  })
    .populate('subjectId', 'name color code')
    .sort({ examDate: 1 });

  const examsWithCountdown = exams.map((exam) => {
    const diffTime = new Date(exam.examDate).getTime() - now.getTime();
    const daysRemaining = Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
    return {
      ...exam.toObject(),
      daysRemaining,
    };
  });

  sendSuccess(res, 'Upcoming exams fetched', {
    upcomingExams: examsWithCountdown,
    count: examsWithCountdown.length,
  });
});
