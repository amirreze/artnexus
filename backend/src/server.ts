import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import winston from 'winston';
import path from 'path';

import { errorHandler } from './middleware/errorHandler';
import { requestLogger } from './middleware/requestLogger';
import { apiLimiter, authLimiter } from './middleware/rateLimiter';
import authRoutes from './routes/auth.routes';
import artistRoutes from './routes/artist.routes';
import applicationRoutes from './routes/application.routes';
import adminRoutes from './routes/admin.routes';
import { adminOrDirector } from './middleware/auth';
import { getHealth } from './controllers/health.controller';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Logger
export const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      )
    }),
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/combined.log' })
  ]
});

// Security & Rate Limiting Middleware
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: [
          "'self'",
          "'unsafe-inline'",
          "'unsafe-eval'",
          "https://cdnjs.cloudflare.com",
          "https://cdn.jsdelivr.net",
          "https://unpkg.com"
        ],
        scriptSrcAttr: ["'unsafe-inline'"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        fontSrc: ["'self'", "https://fonts.gstatic.com", "data:"],
        imgSrc: ["'self'", "data:", "blob:", "https:"],
        connectSrc: [
          "'self'", 
          "https://api.artnexus.ir", 
          "https://artnexus.ir", 
          "https://www.artnexus.ir", 
          "http://localhost:5000"
        ]
      },
    },
  })
);

// ساخت لیست دامنه‌های مجاز به صورت پویا و ثابت
const allowedOrigins: string[] = [
  'http://localhost:3000',
  'http://localhost:5173',
  'http://127.0.0.1:5500',
  'http://localhost:5500',
  'https://artnexus.ir',
  'https://www.artnexus.ir'
];

// اضافه کردن دامنه‌های داخل فایل .env به لیست مجاز
if (process.env.FRONTEND_URL) allowedOrigins.push(...process.env.FRONTEND_URL.split(','));
if (process.env.CORS_ORIGIN) allowedOrigins.push(...process.env.CORS_ORIGIN.split(','));
if (process.env.ALLOWED_ORIGINS) allowedOrigins.push(...process.env.ALLOWED_ORIGINS.split(','));
if (process.env.CLIENT_URL) allowedOrigins.push(...process.env.CLIENT_URL.split(','));

app.use(cors({
  origin: (origin, callback) => {
    // اگر ریکوئست origin نداشت (مثل پستمن) یا دامنه در لیست مجاز بود
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      // به جای ارور ۵۰۰، یک لاگ ثبت می‌کنیم و دسترسی را محدود می‌کنیم
      logger.warn(`CORS blocked request from origin: ${origin}`);
      callback(null, false); 
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept']
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// Rate limiting
app.use('/api/auth', authLimiter);
app.use('/api', apiLimiter);

// Logging
app.use(requestLogger);

// Serve Frontend Static Files from '../public' (relative to dist/ or src/)
app.use(express.static(path.join(__dirname, '../public')));

// API Routes (versioned)
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/artists', artistRoutes);
app.use('/api/v1/applications', applicationRoutes);
app.use('/api/v1/admin', adminOrDirector, adminRoutes);

// Health Check
app.get('/health', getHealth);
app.get('/api/v1/health', getHealth);

// Root URL Handler — serves the main frontend index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public', 'index.html'));
});

// 404 Handler — must be after all valid routes
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Global Error Handler (must be last)
app.use(errorHandler);

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI!);
    logger.info('✅ MongoDB connected successfully');
  } catch (error) {
    logger.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

// Start Server
const startServer = async () => {
  await connectDB();
  
  app.listen(PORT, () => {
    logger.info(`🚀 Art Nexus Backend running on http://localhost:${PORT}`);
    logger.info(`Environment: ${process.env.NODE_ENV || 'development'}`);
    logger.info('Security: JWT + Rate limiting + Helmet + Role-based access enabled');
  });
};

startServer();

// Graceful Shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM received. Shutting down gracefully...');
  mongoose.connection.close();
  process.exit(0);
});

export default app;