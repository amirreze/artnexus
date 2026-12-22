import { Request, Response, NextFunction } from 'express';
import { logger } from '../server';

export const requestLogger = (req: Request, res: Response, next: NextFunction): void => {
  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;
    
    const message = `${req.method} ${req.originalUrl} ${res.statusCode} ${duration}ms`;

    if (res.statusCode >= 400) {
      logger.warn(message, {
        ip: req.ip,
        userAgent: req.get('user-agent'),
        body: req.body && Object.keys(req.body).length > 0 ? '[REDACTED]' : undefined
      });
    } else {
      logger.info(message);
    }
  });

  next();
};