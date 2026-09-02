import { Request, Response } from 'express';
import { User } from '../models/User.js';
import { sendSuccess, sendError } from '../utils/apiResponse.js';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../utils/jwt.js';
import { AuthenticatedRequest } from '../middleware/auth.js';
import { asyncWrapper } from '../utils/asyncWrapper.js';

export const register = asyncWrapper(async (req: Request, res: Response) => {
  const { name, email, password, avatarUrl, academicInfo } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    sendError(res, 'User with this email already exists', 400);
    return;
  }

  const user = await User.create({
    name,
    email,
    password,
    avatarUrl: avatarUrl || '',
    academicInfo: academicInfo || {},
  });

  const payload = { userId: user._id.toString(), email: user.email };
  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);

  user.refreshToken = refreshToken;
  await user.save();

  const userObj = user.toObject();
  delete (userObj as any).password;
  delete (userObj as any).refreshToken;

  sendSuccess(res, 'User registered successfully', {
    user: userObj,
    accessToken,
    refreshToken,
  }, 201);
});

export const login = asyncWrapper(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    sendError(res, 'Invalid email or password', 401);
    return;
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    sendError(res, 'Invalid email or password', 401);
    return;
  }

  const payload = { userId: user._id.toString(), email: user.email };
  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);

  user.refreshToken = refreshToken;
  await user.save();

  const userObj = user.toObject();
  delete (userObj as any).password;
  delete (userObj as any).refreshToken;

  sendSuccess(res, 'Logged in successfully', {
    user: userObj,
    accessToken,
    refreshToken,
  });
});

export const refreshToken = asyncWrapper(async (req: Request, res: Response) => {
  const { refreshToken: token } = req.body;

  if (!token) {
    sendError(res, 'Refresh token required', 400);
    return;
  }

  try {
    const decoded = verifyRefreshToken(token);
    const user = await User.findById(decoded.userId).select('+refreshToken');

    if (!user || user.refreshToken !== token) {
      sendError(res, 'Invalid refresh token', 401);
      return;
    }

    const payload = { userId: user._id.toString(), email: user.email };
    const newAccessToken = generateAccessToken(payload);
    const newRefreshToken = generateRefreshToken(payload);

    user.refreshToken = newRefreshToken;
    await user.save();

    sendSuccess(res, 'Token refreshed successfully', {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    });
  } catch (error) {
    sendError(res, 'Invalid or expired refresh token', 401);
  }
});

export const getProfile = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const user = await User.findById(userId);

  if (!user) {
    sendError(res, 'User not found', 404);
    return;
  }

  sendSuccess(res, 'User profile fetched', { user });
});

export const updateProfile = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { name, avatarUrl, academicInfo, settings } = req.body;

  const user = await User.findById(userId);
  if (!user) {
    sendError(res, 'User not found', 404);
    return;
  }

  if (name !== undefined) user.name = name;
  if (avatarUrl !== undefined) user.avatarUrl = avatarUrl;
  if (academicInfo !== undefined) {
    user.academicInfo = { ...user.academicInfo, ...academicInfo };
  }
  if (settings !== undefined) {
    user.settings = { ...user.settings, ...settings };
  }

  await user.save();

  sendSuccess(res, 'Profile updated successfully', { user });
});

export const changePassword = asyncWrapper(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const { currentPassword, newPassword } = req.body;

  const user = await User.findById(userId).select('+password');
  if (!user) {
    sendError(res, 'User not found', 404);
    return;
  }

  const isMatch = await user.comparePassword(currentPassword);
  if (!isMatch) {
    sendError(res, 'Current password is incorrect', 400);
    return;
  }

  user.password = newPassword;
  await user.save();

  sendSuccess(res, 'Password changed successfully');
});
