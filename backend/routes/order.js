import express from 'express';
import {
  placeOrder,
  getAllOrders,
  updateOrderStatus,
  getOrderAnalytics,
  getUserOrders,
} from '../controllers/orderController.js';
import { verifyToken, isAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/myorders', verifyToken, getUserOrders);
router.post('/place', placeOrder);
router.get('/admin/all', verifyToken, isAdmin, getAllOrders);
router.patch('/admin/status/:id', verifyToken, isAdmin, updateOrderStatus);
router.get('/admin/analytics', verifyToken, isAdmin, getOrderAnalytics);

export default router;