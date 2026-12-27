import express from 'express';
import { getUserData, signupUser, loginUser, logoutUser, fetchSellerData, saveDraftApplication } from '../controllers/user.controller.js';
import authentication from '../middleware/auth.middleware.js';
import { parseApplicationDocs } from '../middleware/uploadApplicationDocs.middleware.js';

const router = express.Router();

router.get('/check-auth', authentication, getUserData);
router.post('/signup', signupUser);
router.post('/login', loginUser);
router.post('/logout', authentication, logoutUser);
router.get('/seller/fetch_data', authentication, fetchSellerData);
router.post(
  '/seller/application/draft', 
  authentication, 
  parseApplicationDocs,
  saveDraftApplication
);

export default router