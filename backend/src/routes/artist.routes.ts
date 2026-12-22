import { Router, Request, Response, RequestHandler } from 'express';
import { protect, adminOrDirector } from '../middleware/auth';
import { catchAsync } from '../middleware/errorHandler';

const router = Router();

// Public route - get featured artists
router.get('/', catchAsync(async (req: Request, res: Response) => {
  // In a real app this would query the Artist model with pagination and filters
  res.json({
    success: true,
    data: {
      message: "Artist directory endpoint - returns public artist profiles",
      note: "Protected routes for full CRM are under /api/admin/artists"
    }
  });
}));

// Get single artist (public)
router.get('/:id', catchAsync(async (req: Request, res: Response) => {
  res.json({
    success: true,
    data: {
      id: req.params.id,
      message: "Single artist public profile"
    }
  });
}));

// Protected artist management (only for admin/director)
router.use(adminOrDirector as RequestHandler);

// Update artist profile (admin only)
router.put('/:id', catchAsync(async (req: Request, res: Response) => {
  res.json({
    success: true,
    message: `Artist ${req.params.id} profile updated`,
    data: req.body
  });
}));

// Delete artist
router.delete('/:id', catchAsync(async (req: Request, res: Response) => {
  res.json({
    success: true,
    message: `Artist ${req.params.id} has been archived`
  });
}));

export default router;
