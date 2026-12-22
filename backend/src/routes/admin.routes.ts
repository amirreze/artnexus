import { Router } from 'express';
import { 
  getDashboardStats, 
  getAllApplications, 
  reviewApplication, 
  getAllArtists, 
  updateArtistStatus 
} from '../controllers/admin.controller';
import { adminOrDirector } from '../middleware/auth';

const router = Router();

// All admin routes are protected for admin or director only
router.use(adminOrDirector);

router.get('/dashboard', getDashboardStats);
router.get('/applications', getAllApplications);
router.put('/applications/:id/review', reviewApplication);
router.get('/artists', getAllArtists);
router.put('/artists/:id/status', updateArtistStatus);

export default router;