import express from 'express';
import { updateSettings } from '../controllers/userController.js';
import protect from '../middlewares/auth.js';

const router = express.Router();

router.put('/settings', protect, updateSettings);

export default router;
