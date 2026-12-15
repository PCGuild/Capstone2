import express from 'express';
import { signupUser, loginUser } from '../controllers/user.controller.js';

const router = express.Router();

router.post('/signup-user', signupUser);
router.post('/login-user', loginUser);

export default router