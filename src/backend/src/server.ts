import app from './app.js';
import { config } from './config/env.js';
import { connectDB } from './config/db.js';

const startServer = async () => {
  try {
    // Connect Database
    await connectDB();

    const server = app.listen(config.port, () => {
      console.log(`==================================================`);
      console.log(`🚀 Server running in [${config.nodeEnv}] mode`);
      console.log(`📡 URL: http://localhost:${config.port}`);
      console.log(`🏥 Health Check: http://localhost:${config.port}/api/health`);
      console.log(`==================================================`);
    });

    const shutdown = async (signal: string) => {
      console.log(`\n🛑 Received ${signal}. Shutting down server gracefully...`);
      server.close(() => {
        console.log('💤 HTTP Server closed.');
        process.exit(0);
      });
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));
  } catch (error) {
    console.error('❌ Server startup error:', error);
    process.exit(1);
  }
};

startServer();
