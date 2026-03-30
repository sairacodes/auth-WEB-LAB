import { Router } from 'express';
import { login, logout, admin, getUsers } from '../controllers/sessions.controller.js';
import requireSession from '../middlewares/requireSession.js';

const router = Router();

// POST /sessions/login
router.post('/login', login);

// POST /sessions/logout
router.post('/logout', requireSession, logout);

// GET /sessions/admin
router.get('/admin', requireSession, admin);

// GET /sessions/users
router.get('/users', requireSession, getUsers);

export default router;
