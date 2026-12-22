import { Router } from 'express';
import { register, login, getMe, logout } from '../controllers/auth.controller';
import { protect } from '../middleware/auth';
import { body } from 'express-validator';

const router = Router();

const loginValidation = [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 8 })
];

const registerValidation = [
  body('name').trim().isLength({ min: 2 }),
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 8 }).matches(/\d/).withMessage('Password must contain a number'),
  body('role').optional().isIn(['artist', 'director'])
];

router.post('/register', registerValidation, register);
router.post('/login', loginValidation, login);
router.get('/me', protect(), getMe);
router.post('/logout', logout);

export default router;