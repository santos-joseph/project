import Transaction from '../models/Transaction.js';
import { validateTransaction } from '../utils/validations.js';
import { getMonthRange } from '../utils/calculations.js';

export const getTransactions = async (req, res, next) => {
  try {
    const { month, year, type, nature, status, categoryId, page = 1, limit = 10 } = req.query;

    let filter = { userId: req.user.id };

    if (month && year) {
      const { startDate, endDate } = getMonthRange(parseInt(month), parseInt(year));
      filter.date = { $gte: startDate, $lte: endDate };
    }

    if (type) {
      filter.type = type;
    }

    if (nature) {
      filter.nature = nature;
    }

    if (status) {
      filter.status = status;
    }

    if (categoryId) {
      filter.categoryId = categoryId;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const transactions = await Transaction.find(filter)
      .populate('categoryId', 'name color')
      .sort({ date: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Transaction.countDocuments(filter);

    return res.status(200).json({
      success: true,
      count: transactions.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      transactions,
    });
  } catch (error) {
    next(error);
  }
};

export const createTransaction = async (req, res, next) => {
  try {
    const { error, value } = validateTransaction(req.body);

    if (error) {
      return res.status(400).json({ success: false, message: error.details[0].message });
    }

    const transaction = new Transaction({
      userId: req.user.id,
      ...value,
    });

    await transaction.save();
    await transaction.populate('categoryId', 'name color');

    return res.status(201).json({
      success: true,
      transaction,
    });
  } catch (error) {
    next(error);
  }
};

export const updateTransaction = async (req, res, next) => {
  try {
    const { error, value } = validateTransaction(req.body);

    if (error) {
      return res.status(400).json({ success: false, message: error.details[0].message });
    }

    let transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ success: false, message: 'Transaction not found' });
    }

    if (transaction.userId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this transaction' });
    }

    transaction = await Transaction.findByIdAndUpdate(req.params.id, value, {
      new: true,
      runValidators: true,
    }).populate('categoryId', 'name color');

    return res.status(200).json({
      success: true,
      transaction,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteTransaction = async (req, res, next) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ success: false, message: 'Transaction not found' });
    }

    if (transaction.userId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this transaction' });
    }

    await Transaction.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: 'Transaction deleted',
    });
  } catch (error) {
    next(error);
  }
};
