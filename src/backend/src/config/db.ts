import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { config } from './env.js';

let mongoMemoryServer: MongoMemoryServer | null = null;

export const connectDB = async (): Promise<typeof mongoose> => {
  let uri = config.mongodbUri;

  if (config.useMemoryDb) {
    try {
      mongoMemoryServer = await MongoMemoryServer.create();
      uri = mongoMemoryServer.getUri();
      console.log('⚡ Using In-Memory MongoDB Server for instant local execution');
    } catch (err) {
      console.warn('⚠️ Could not start In-Memory Mongo, falling back to standard URI:', err);
    }
  }

  try {
    mongoose.set('strictQuery', true);
    const conn = await mongoose.connect(uri);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error);
    // If standard URI failed, try memory server as emergency fallback
    if (!mongoMemoryServer && !config.useMemoryDb) {
      console.log('🔄 Attempting fallback to In-Memory MongoDB Server...');
      try {
        mongoMemoryServer = await MongoMemoryServer.create();
        const fallbackUri = mongoMemoryServer.getUri();
        const conn = await mongoose.connect(fallbackUri);
        console.log(`✅ Fallback MongoDB Connected: ${conn.connection.host}`);
        return conn;
      } catch (fallbackErr) {
        console.error('❌ Fallback MongoDB Connection failed:', fallbackErr);
        process.exit(1);
      }
    }
    process.exit(1);
  }
};

export const disconnectDB = async (): Promise<void> => {
  await mongoose.disconnect();
  if (mongoMemoryServer) {
    await mongoMemoryServer.stop();
  }
};
