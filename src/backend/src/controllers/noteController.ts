import { Response } from 'express';
import { Note } from '../models/Note.js';
import { sendSuccess, sendError } from '../utils/apiResponse.js';
import { AuthenticatedRequest } from '../middleware/auth.js';
import { asyncWrapper } from '../utils/asyncWrapper.js';

export const getNotes = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { q, subjectId, tag } = req.query;

  const query: any = { userId };
  if (subjectId) query.subjectId = subjectId;
  if (tag) query.tags = tag;
  if (q) {
    query.$or = [
      { title: { $regex: q as string, $options: 'i' } },
      { content: { $regex: q as string, $options: 'i' } },
      { tags: { $regex: q as string, $options: 'i' } },
    ];
  }

  const notes = await Note.find(query)
    .populate('subjectId', 'name color code')
    .sort({ updatedAt: -1 });

  sendSuccess(res, 'Notes fetched successfully', { notes, count: notes.length });
});

export const getNoteById = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { id } = req.params;

  const note = await Note.findOne({ _id: id, userId }).populate('subjectId', 'name color code');
  if (!note) {
    sendError(res, 'Note not found', 404);
    return;
  }

  sendSuccess(res, 'Note fetched successfully', { note });
});

export const createNote = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { subjectId, title, content, tags } = req.body;

  const note = await Note.create({
    userId,
    subjectId: subjectId || undefined,
    title,
    content: content || '',
    tags: tags || [],
  });

  if (note.subjectId) {
    await note.populate('subjectId', 'name color code');
  }

  sendSuccess(res, 'Note created successfully', { note }, 201);
});

export const updateNote = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { id } = req.params;

  const note = await Note.findOneAndUpdate(
    { _id: id, userId },
    { $set: req.body },
    { new: true, runValidators: true }
  ).populate('subjectId', 'name color code');

  if (!note) {
    sendError(res, 'Note not found', 404);
    return;
  }

  sendSuccess(res, 'Note updated successfully', { note });
});

export const deleteNote = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { id } = req.params;

  const note = await Note.findOneAndDelete({ _id: id, userId });
  if (!note) {
    sendError(res, 'Note not found', 404);
    return;
  }

  sendSuccess(res, 'Note deleted successfully');
});
