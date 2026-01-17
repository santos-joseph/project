import Transaction from '../models/Transaction.js';
import Category from '../models/Category.js';
import { getMonthRange, calculateMonthlyTotals, calculateExpectedTotals, groupByCategory } from '../utils/calculations.js';

export const getSummary = async (req, res, next) => {
  try {
    const { month = new Date().getMonth() + 1, year = new Date().getFullYear() } = req.query;

    const { startDate, endDate } = getMonthRange(parseInt(month), parseInt(year));

    const transactions = await Transaction.find({
      userId: req.user.id,
      date: { $gte: startDate, $lte: endDate },
    }).populate('categoryId', 'name color');

    const actualTransactions = transactions.filter((t) => t.nature === 'actual');
    const expectedTransactions = transactions.filter((t) => t.nature === 'expected');

    const actual = calculateMonthlyTotals(actualTransactions);
    const expected = calculateExpectedTotals(expectedTransactions);

    return res.status(200).json({
      success: true,
      month: parseInt(month),
      year: parseInt(year),
      actual,
      expected,
      summary: {
        totalIncome: actual.income + expected.income,
        totalExpenses: actual.expenses + expected.expenses,
        totalBalance: actual.balance + expected.balance,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getMonthly = async (req, res, next) => {
  try {
    const { month = new Date().getMonth() + 1, year = new Date().getFullYear() } = req.query;

    const { startDate, endDate } = getMonthRange(parseInt(month), parseInt(year));

    const transactions = await Transaction.find({
      userId: req.user.id,
      date: { $gte: startDate, $lte: endDate },
    }).populate('categoryId', 'name color');

    const byType = {
      income: transactions.filter((t) => t.type === 'income' && t.status === 'paid'),
      expense: transactions.filter((t) => t.type === 'expense' && t.status === 'paid'),
    };

    return res.status(200).json({
      success: true,
      month: parseInt(month),
      year: parseInt(year),
      transactions: byType,
      totals: {
        income: byType.income.reduce((sum, t) => sum + t.amount, 0),
        expense: byType.expense.reduce((sum, t) => sum + t.amount, 0),
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getExpectedVsActual = async (req, res, next) => {
  try {
    const { month = new Date().getMonth() + 1, year = new Date().getFullYear() } = req.query;

    const { startDate, endDate } = getMonthRange(parseInt(month), parseInt(year));

    const transactions = await Transaction.find({
      userId: req.user.id,
      date: { $gte: startDate, $lte: endDate },
    }).populate('categoryId', 'name color');

    const actual = calculateMonthlyTotals(
      transactions.filter((t) => t.nature === 'actual' && t.status === 'paid')
    );

    const expected = calculateExpectedTotals(transactions.filter((t) => t.nature === 'expected'));

    return res.status(200).json({
      success: true,
      month: parseInt(month),
      year: parseInt(year),
      comparison: {
        actual,
        expected,
        difference: {
          income: expected.income - actual.income,
          expenses: expected.expenses - actual.expenses,
          balance: expected.balance - actual.balance,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getCategorySummary = async (req, res, next) => {
  try {
    const { month = new Date().getMonth() + 1, year = new Date().getFullYear(), type } = req.query;

    const { startDate, endDate } = getMonthRange(parseInt(month), parseInt(year));

    let filter = {
      userId: req.user.id,
      date: { $gte: startDate, $lte: endDate },
      status: 'paid',
    };

    if (type) {
      filter.type = type;
    }

    const transactions = await Transaction.find(filter).populate('categoryId', 'name color limit');

    const categoryData = {};

    transactions.forEach((transaction) => {
      const categoryId = transaction.categoryId._id.toString();
      if (!categoryData[categoryId]) {
        categoryData[categoryId] = {
          categoryId: transaction.categoryId._id,
          categoryName: transaction.categoryId.name,
          color: transaction.categoryId.color,
          limit: transaction.categoryId.limit,
          total: 0,
          count: 0,
        };
      }
      categoryData[categoryId].total += transaction.amount;
      categoryData[categoryId].count += 1;
    });

    const categories = Object.values(categoryData).map((cat) => ({
      ...cat,
      percentage: ((cat.total / transactions.reduce((sum, t) => sum + t.amount, 0)) * 100 || 0).toFixed(2),
    }));

    return res.status(200).json({
      success: true,
      month: parseInt(month),
      year: parseInt(year),
      type: type || 'all',
      categories,
      total: transactions.reduce((sum, t) => sum + t.amount, 0),
    });
  } catch (error) {
    next(error);
  }
};
