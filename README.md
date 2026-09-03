# Student Study Planner 📚

Student Study Planner is a comprehensive mobile and web study management platform designed to help students organize academic life in one place.

## Features

- 🔐 **Secure Authentication**: JWT-based auth with access and refresh tokens.
- 📊 **Dashboard**: Workload summary, today's progress, study streak tracking, upcoming deadlines, and study hours analytics.
- 📖 **Subject Management**: Track subjects, target grades, instructors, and colors.
- 📝 **Assignments**: Priority level, status, progress percentage, due date sorting, and overdue detection.
- 🎓 **Exams**: Exam dates, times, locations, countdowns, and preparation progress.
- ⏱️ **Study Session & Pomodoro Timer**: Built-in timer for recording study sessions and calculating daily/weekly study stats.
- 📋 **Task Manager**: Daily tasks and to-do lists.
- 📓 **Notes System**: Subject-tagged rich note-taking.
- 🎯 **Goals**: Track academic milestones, weekly study hours targets, and study streaks.

## Architecture

- **Backend**: Node.js + Express + TypeScript + MongoDB (Mongoose)
- **Mobile Client**: Flutter (Android + iOS) with Riverpod, Dio & GoRouter
- **Web Tester**: Interactive live dashboard for browser testing

## Getting Started

### Prerequisites
- Node.js >= 18
- MongoDB (or run with built-in memory database support for quick local testing)
- Flutter SDK (for mobile development)

### Backend Setup
```bash
cd backend
npm install
npm run dev
```

The backend server will run at `http://localhost:5000`.

### Frontend Setup
```bash
cd frontend
flutter pub get
flutter run
```

## Git Workflow
This project follows GitFlow conventions:
- `main`: Production releases
- `develop`: Primary integration branch
- `feature/*`: Specific feature modules
