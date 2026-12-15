import express from 'express';
import { signupUser } from '../controllers/user.controller.js';

const router = express.Router();

router.post('/signup-user', signupUser);

export default router