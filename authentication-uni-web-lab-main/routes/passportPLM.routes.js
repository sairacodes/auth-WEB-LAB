import { Router } from 'express';
import { signup, login, logout, profile } from '../controllers/passportPLM.controller.js';
import requirePassport from '../middlewares/requirePassport.js';

const router = Router();

// POST /passport-lm/signup
router.post('/signup', signup);

// POST /passport-lm/login
router.post('/login', login);

// POST /passport-lm/logout
router.post('/logout', requirePassport, logout);

// GET /passport-lm/profile
router.get('/profile', requirePassport, profile);

export default router;
