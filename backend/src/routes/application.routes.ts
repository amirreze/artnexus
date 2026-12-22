import { Router } from 'express';
import { getApplications, updateApplicationStatus } from '../controllers/application.controller';
import { adminOrDirector } from '../middleware/auth'; // همان نگهبان امنیتی ما

const router = Router();

// فقط ادمین‌ها و مدیران به این مسیرها دسترسی دارند
router.get('/', adminOrDirector, getApplications);
router.put('/:id/status', adminOrDirector, updateApplicationStatus);

export default router;