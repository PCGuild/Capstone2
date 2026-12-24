import express from 'express';
import { approveSellerApplication, rejectSellerApplication } from '../controllers/sellerManagement.controller.js';

const router = express.Router();

router.post('/sellers/:userId/approve', approveSellerApplication);
router.patch('/sellers/:userId/reject', rejectSellerApplication);

export default router