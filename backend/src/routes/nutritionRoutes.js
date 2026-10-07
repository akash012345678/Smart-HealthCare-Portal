import express from 'express';
import multer from 'multer';
import { analyzeFood } from '../controllers/nutritionController.js';
import { protect } from '../middlewares/authMiddleware.js';

// Use memory storage so image analysis doesn't fail on external cloud storage errors
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

const router = express.Router();

// Route to analyze food image with AI nutrition scanner
router.post('/analyze', protect, upload.single('image'), analyzeFood);

export default router;
