import { Request, Response } from 'express';
import { ApiResponse } from '../types';

const API_VERSION = process.env.API_VERSION || '1.0.0';

export const getHealth = (req: Request, res: Response): void => {
  const healthResponse: ApiResponse<{
    status: string;
    timestamp: string;
    environment: string;
    version: string;
    uptime: number;
  }> = {
    success: true,
    message: 'Art Nexus API is healthy',
    data: {
      status: 'active',
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || 'development',
      version: API_VERSION,
      uptime: process.uptime()
    }
  };

  res.status(200).json(healthResponse);
};

export const getRoot = (req: Request, res: Response): void => {
  res.status(200).json({
    success: true,
    message: 'Welcome to Art Nexus API',
    data: {
      version: API_VERSION,
      documentation: '/api/v1/health',
      status: 'running'
    }
  });
};