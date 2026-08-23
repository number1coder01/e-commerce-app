import express from 'express';
import { getAiInsights } from '../controllers/adminController.js';
import { verifyToken, isAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/insights', verifyToken, isAdmin, getAiInsights);

export default router;
