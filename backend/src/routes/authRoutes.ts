import { Router } from 'express';
import { register, login } from '../controllers/authController';

const router = Router();

// Rute untuk Register (POST /api/auth/register)
router.post('/register', register);

// Rute untuk Login (POST /api/auth/login)
router.post('/login', login);

export default router;