import { Router } from 'express';
import { signup, login, logout, profile } from '../controllers/passport.controller.js';
import requirePassport from '../middlewares/requirePassport.js';

const router = Router();

// POST /passport/signup
router.post('/signup', signup);

// POST /passport/login
router.post('/login', login);

// POST /passport/logout
router.post('/logout', requirePassport, logout);

// GET /passport/profile
router.get('/profile', requirePassport, profile);

export default router;
