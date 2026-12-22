import { Request, Response } from 'express';
import Application from '../models/application.model';
import { logger } from '../server';

// @desc    Get all applications (Admin only)
// @route   GET /api/v1/applications
export const getApplications = async (req: Request, res: Response) => {
  try {
    // مرتب‌سازی بر اساس جدیدترین‌ها
    const applications = await Application.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications
    });
  } catch (error) {
    logger.error('Error fetching applications:', error);
    res.status(500).json({ success: false, message: 'Server error while fetching applications' });
  }
};

// @desc    Update application status
// @route   PUT /api/v1/applications/:id/status
export const updateApplicationStatus = async (req: Request, res: Response) => {
  try {
    const { status, notes } = req.body;
    
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { status, notes },
      { new: true, runValidators: true }
    );

    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    res.status(200).json({ success: true, data: application });
  } catch (error) {
    logger.error('Error updating application:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};