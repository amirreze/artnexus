import multer from 'multer';
import path from 'path';
import { Request } from 'express';
import { uploadLimiter } from './rateLimiter';
import { AppError } from './errorHandler';

const storage = multer.diskStorage({
  destination: (req: Request, file: Express.Multer.File, cb) => {
    cb(null, 'uploads/portfolio/');
  },
  filename: (req: Request, file: Express.Multer.File, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const fileFilter = (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const allowedTypes = /jpeg|jpg|png|webp|pdf/;
  const mimetype = allowedTypes.test(file.mimetype);
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());

  if (mimetype && extname) {
    return cb(null, true);
  }
  cb(new AppError('Only .jpg, .png, .webp and .pdf files are allowed!', 400));
};

export const upload = multer({
  storage: storage,
  limits: {
    fileSize: Number(process.env.UPLOAD_MAX_SIZE) || 10 * 1024 * 1024, // 10MB
    files: 5
  },
  fileFilter: fileFilter
});

// Middleware to ensure upload directory exists (call once at startup)
import fs from 'fs';
export const ensureUploadDir = () => {
  const dir = 'uploads/portfolio';
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
};

// Protected upload middleware (apply rate limiter + auth in routes)
export const uploadMiddleware = [uploadLimiter, upload.array('portfolio', 5)];