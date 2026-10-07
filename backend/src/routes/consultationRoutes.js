import express from 'express';
import { bookConsultation, getMyConsultations, getBusySlots } from '../controllers/consultationController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

// ✅ Routes
router.post('/book', protect, bookConsultation);
router.get('/my-bookings', protect, getMyConsultations);
router.get('/busy-slots/:doctorId/:date', getBusySlots);

export default router;
