import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { login, logout, me, signup, updateMe } from '../controllers/authController.js';
import { loadUser, requireUser } from '../middleware/auth.js';

const router = Router();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { message: 'Too many attempts. Please wait 15 minutes and try again.' },
});

router.post('/signup', limiter, signup);
router.post('/login', limiter, login);
router.post('/logout', logout);
router.get('/me', loadUser, me);
router.patch('/me', loadUser, requireUser, updateMe);

export default router;