import express from 'express';
import {
    createProduct,
    getProducts,
    updateProduct,
    deleteProduct
} from "../controllers/productController.js";
import { verifyToken, isAdmin } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

// Route to create a new product (Admin Only)
router.post('/add', verifyToken, isAdmin, upload.single('image'), createProduct);

// Route to get all products (Public)
router.get('/', getProducts);

// Route to update a product by ID (Admin Only)
router.patch('/update/:id', verifyToken, isAdmin, upload.single('image'), updateProduct);

// Route to delete a product by ID (Admin Only)
router.delete('/delete/:id', verifyToken, isAdmin, deleteProduct);

export default router;