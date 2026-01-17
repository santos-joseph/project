import Goal from '../models/Goal.js';
import { validateGoal } from '../utils/validations.js';
import { getGoalProgress } from '../utils/calculations.js';

export const getGoals = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    let filter = { userId: req.user.id };

    if (status) {
      filter.status = status;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const goals = await Goal.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Goal.countDocuments(filter);

    const goalsWithProgress = goals.map((goal) => ({
      ...goal.toObject(),
      progress: getGoalProgress(goal),
    }));

    return res.status(200).json({
      success: true,
      count: goals.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      goals: goalsWithProgress,
    });
  } catch (error) {
    next(error);
  }
};

export const createGoal = async (req, res, next) => {
  try {
    const { error, value } = validateGoal(req.body);

    if (error) {
      return res.status(400).json({ success: false, message: error.details[0].message });
    }

    const goal = new Goal({
      userId: req.user.id,
      ...value,
    });

    await goal.save();

    return res.status(201).json({
      success: true,
      goal: {
        ...goal.toObject(),
        progress: getGoalProgress(goal),
      },
    });
  } catch (error) {
    next(error);
  }
};

export const updateGoal = async (req, res, next) => {
  try {
    const { error, value } = validateGoal(req.body);

    if (error) {
      return res.status(400).json({ success: false, message: error.details[0].message });
    }

    let goal = await Goal.findById(req.params.id);

    if (!goal) {
      return res.status(404).json({ success: false, message: 'Goal not found' });
    }

    if (goal.userId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this goal' });
    }

    goal = await Goal.findByIdAndUpdate(req.params.id, value, {
      new: true,
      runValidators: true,
    });

    return res.status(200).json({
      success: true,
      goal: {
        ...goal.toObject(),
        progress: getGoalProgress(goal),
      },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteGoal = async (req, res, next) => {
  try {
    const goal = await Goal.findById(req.params.id);

    if (!goal) {
      return res.status(404).json({ success: false, message: 'Goal not found' });
    }

    if (goal.userId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this goal' });
    }

    await Goal.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: 'Goal deleted',
    });
  } catch (error) {
    next(error);
  }
};

export const depositToGoal = async (req, res, next) => {
  try {
    const { amount } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ success: false, message: 'Amount must be greater than 0' });
    }

    let goal = await Goal.findById(req.params.id);

    if (!goal) {
      return res.status(404).json({ success: false, message: 'Goal not found' });
    }

    if (goal.userId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to deposit to this goal' });
    }

    goal.currentAmount += amount;
    await goal.save();

    return res.status(200).json({
      success: true,
      goal: {
        ...goal.toObject(),
        progress: getGoalProgress(goal),
      },
    });
  } catch (error) {
    next(error);
  }
};

export const withdrawFromGoal = async (req, res, next) => {
  try {
    const { amount } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ success: false, message: 'Amount must be greater than 0' });
    }

    let goal = await Goal.findById(req.params.id);

    if (!goal) {
      return res.status(404).json({ success: false, message: 'Goal not found' });
    }

    if (goal.userId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to withdraw from this goal' });
    }

    if (goal.currentAmount < amount) {
      return res.status(400).json({ success: false, message: 'Insufficient funds' });
    }

    goal.currentAmount -= amount;
    await goal.save();

    return res.status(200).json({
      success: true,
      goal: {
        ...goal.toObject(),
        progress: getGoalProgress(goal),
      },
    });
  } catch (error) {
    next(error);
  }
};
