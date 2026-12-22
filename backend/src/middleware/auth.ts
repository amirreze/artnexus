import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AuthRequest, JwtPayload, UserRole } from '../types';

const JWT_SECRET = process.env.JWT_SECRET!;

export const protect = (allowedRoles: UserRole[] = []) => {
  return async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const authHeader = req.headers.authorization;
      
      if (!authHeader?.startsWith('Bearer ')) {
        return res.status(401).json({
          success: false,
          message: 'Access denied. No token provided.'
        });
      }

      const token = authHeader.split(' ')[1];
      
      const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
      
      req.user = {
        id: decoded.id,
        email: decoded.email,
        role: decoded.role
      };

      // Role-based access control
      if (allowedRoles.length > 0 && !allowedRoles.includes(decoded.role)) {
        return res.status(403).json({
          success: false,
          message: 'Access denied. Insufficient permissions.'
        });
      }

      next();
    } catch (error) {
      if (error instanceof jwt.TokenExpiredError) {
        return res.status(401).json({ success: false, message: 'Token expired' });
      }
      return res.status(401).json({ success: false, message: 'Invalid token' });
    }
  };
};

export const adminOnly = protect(['admin']);
export const directorOnly = protect(['director']);
export const adminOrDirector = protect(['admin', 'director']);