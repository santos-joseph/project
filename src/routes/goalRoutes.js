import express from 'express';
import {
  getGoals,
  createGoal,
  updateGoal,
  deleteGoal,
  depositToGoal,
  withdrawFromGoal,
} from '../controllers/goalController.js';
import protect from '../middlewares/auth.js';

const router = express.Router();

router.get('/', protect, getGoals);
router.post('/', protect, createGoal);
router.put('/:id', protect, updateGoal);
router.delete('/:id', protect, deleteGoal);
router.post('/:id/deposit', protect, depositToGoal);
router.post('/:id/withdraw', protect, withdrawFromGoal);

export default router;
