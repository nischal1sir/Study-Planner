import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import path from 'path';
import { config } from './config/env.js';
import { errorHandler } from './middleware/error.js';
import { sendSuccess } from './utils/apiResponse.js';

const app: Application = express();

// Security Headers
app.use(helmet({
  contentSecurityPolicy: false, // allow inline scripts in dev tester dashboard
}));

// CORS configuration
app.use(cors({
  origin: config.corsOrigin,
  credentials: true,
}));

// Rate Limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 300, // Limit each IP to 300 requests per window
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests from this IP, please try again after 15 minutes' },
});
app.use('/api', limiter);

// Body Parsers
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve static frontend files (Web Companion / API Tester)
const publicPath = path.join(process.cwd(), 'public');
app.use(express.static(publicPath));

// Health Check Endpoint
app.get('/api/health', (req: Request, res: Response) => {
  sendSuccess(res, 'Student Study Planner API is running smoothly 🚀', {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    environment: config.nodeEnv,
  });
});

import authRoutes from './routes/authRoutes.js';
import subjectRoutes from './routes/subjectRoutes.js';
import assignmentRoutes from './routes/assignmentRoutes.js';
import examRoutes from './routes/examRoutes.js';
import studySessionRoutes from './routes/studySessionRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import noteRoutes from './routes/noteRoutes.js';
import goalRoutes from './routes/goalRoutes.js';
import scheduleRoutes from './routes/scheduleRoutes.js';

// Route Modules
app.use('/api/auth', authRoutes);
app.use('/api/subjects', subjectRoutes);
app.use('/api/assignments', assignmentRoutes);
app.use('/api/exams', examRoutes);
app.use('/api/study-sessions', studySessionRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/notes', noteRoutes);
app.use('/api/goals', goalRoutes);
app.use('/api/study-schedules', scheduleRoutes);

app.get('/api', (req: Request, res: Response) => {
  sendSuccess(res, 'Welcome to Student Study Planner REST API v1.0');
});

// 404 Handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Centralized Error Handler
app.use(errorHandler);

export default app;
