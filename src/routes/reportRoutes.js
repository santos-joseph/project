import express from 'express';
import {
  getSummary,
  getMonthly,
  getExpectedVsActual,
  getCategorySummary,
} from '../controllers/reportController.js';
import protect from '../middlewares/auth.js';

const router = express.Router();

router.get('/summary', protect, getSummary);
router.get('/monthly', protect, getMonthly);
router.get('/expected-vs-actual', protect, getExpectedVsActual);
router.get('/categories', protect, getCategorySummary);

export default router;
