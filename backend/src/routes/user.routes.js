import express from 'express';
import { getUserData, signupUser, loginUser, logoutUser, fetchSellerData, saveDraftApplication } from '../controllers/user.controller.js';
import authBuyer from '../middleware/auth.buyer.middleware.js';
import { parseApplicationDocs } from '../middleware/uploadApplicationDocs.middleware.js';

const router = express.Router();

router.post('/signup', signupUser);
router.post('/login', loginUser);
router.get('/check-auth', authBuyer, getUserData);
router.post('/logout', authBuyer, logoutUser);
router.get('/seller/fetch_data', authBuyer, fetchSellerData);
router.post(
  '/seller/application/draft', 
  authBuyer, 
  parseApplicationDocs,
  saveDraftApplication
);

export default router
