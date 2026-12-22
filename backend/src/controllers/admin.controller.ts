import { Request, Response } from 'express';
import Application from '../models/application.model';
import { Artist } from '../models/Artist';
import { User } from '../models/User';
import { catchAsync } from '../middleware/errorHandler';
import { AuthRequest } from '../types';
import { logger } from '../server';

export const getDashboardStats = catchAsync(async (req: AuthRequest, res: Response) => {
  const [totalApplications, pendingApplications, totalArtists, activeArtists] = await Promise.all([
    Application.countDocuments(),
    Application.countDocuments({ status: 'pending' }),
    Artist.countDocuments(),
    Artist.countDocuments({ status: 'active' })
  ]);

  const recentApplications = await Application.find()
    .sort({ createdAt: -1 })
    .limit(5)
    .select('name email status score createdAt');

  res.status(200).json({
    success: true,
    data: {
      stats: {
        totalApplications,
        pendingApplications,
        totalArtists,
        activeArtists,
        acceptanceRate: totalApplications > 0 
          ? Math.round(((totalApplications - pendingApplications) / totalApplications) * 100) 
          : 0
      },
      recentApplications
    }
  });
});

export const getAllApplications = catchAsync(async (req: Request, res: Response) => {
  const { status, page = 1, limit = 20 } = req.query;

  const filter: any = {};
  if (status && ['pending', 'reviewed', 'accepted', 'rejected'].includes(status as string)) {
    filter.status = status;
  }

  const applications = await Application.find(filter)
    .sort({ createdAt: -1 })
    .skip((Number(page) - 1) * Number(limit))
    .limit(Number(limit))
    .populate('reviewedBy', 'name email');

  const total = await Application.countDocuments(filter);

  res.status(200).json({
    success: true,
    data: {
      applications,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit))
      }
    }
  });
});

export const reviewApplication = catchAsync(async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { status, notes, score } = req.body;

  const application = await Application.findById(id);
  if (!application) {
    return res.status(404).json({ success: false, message: 'Application not found' });
  }

  application.status = status;
  application.notes = notes;
  application.score = score;
  application.reviewedBy = req.user?.id as any;
  application.reviewedAt = new Date();

  await application.save();

  logger.info(`Application ${id} reviewed by ${req.user?.email} - Status: ${status}`);

  res.status(200).json({
    success: true,
    message: 'Application reviewed successfully',
    data: application
  });
});

export const getAllArtists = catchAsync(async (req: Request, res: Response) => {
  const artists = await Artist.find()
    .sort({ createdAt: -1 })
    .populate('user', 'name email lastLogin');

  res.status(200).json({
    success: true,
    data: { artists }
  });
});

export const updateArtistStatus = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { status, notes } = req.body;

  const artist = await Artist.findByIdAndUpdate(
    id,
    { status, notes },
    { new: true, runValidators: true }
  );

  if (!artist) {
    return res.status(404).json({ success: false, message: 'Artist not found' });
  }

  res.status(200).json({
    success: true,
    message: 'Artist status updated',
    data: artist
  });
});