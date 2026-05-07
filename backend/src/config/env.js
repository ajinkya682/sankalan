import dotenv from 'dotenv';

dotenv.config();

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 5000),
  mongoUri: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/sankalan-digital',
  jwtSecret: process.env.JWT_SECRET || 'replace-with-strong-secret',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
  defaultWorkerOtp: process.env.DEFAULT_WORKER_OTP || '123456',
  defaultAdminPassword: process.env.DEFAULT_ADMIN_PASSWORD || 'admin123'
};
