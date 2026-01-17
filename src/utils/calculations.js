export const getMonthRange = (month, year) => {
  const startDate = new Date(year, month - 1, 1);
  const endDate = new Date(year, month, 0, 23, 59, 59, 999);
  return { startDate, endDate };
};

export const getCurrentMonth = () => {
  const now = new Date();
  return {
    month: now.getMonth() + 1,
    year: now.getFullYear(),
  };
};

export const calculateBalance = (income, expenses) => {
  return income - expenses;
};

export const calculateMonthlyTotals = (transactions) => {
  const income = transactions
    .filter((t) => t.type === 'income' && t.status === 'paid')
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === 'expense' && t.status === 'paid')
    .reduce((sum, t) => sum + t.amount, 0);

  return {
    income,
    expenses,
    balance: calculateBalance(income, expenses),
  };
};

export const calculateExpectedTotals = (transactions) => {
  const income = transactions
    .filter((t) => t.type === 'income' && t.nature === 'expected')
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === 'expense' && t.nature === 'expected')
    .reduce((sum, t) => sum + t.amount, 0);

  return {
    income,
    expenses,
    balance: calculateBalance(income, expenses),
  };
};

export const groupByCategory = (transactions) => {
  const grouped = {};

  transactions.forEach((transaction) => {
    const categoryId = transaction.categoryId.toString();
    if (!grouped[categoryId]) {
      grouped[categoryId] = {
        categoryId: transaction.categoryId,
        categoryName: transaction.category?.name || 'Unknown',
        total: 0,
        count: 0,
      };
    }
    grouped[categoryId].total += transaction.amount;
    grouped[categoryId].count += 1;
  });

  return Object.values(grouped);
};

export const getGoalProgress = (goal) => {
  const progress = (goal.currentAmount / goal.targetAmount) * 100;
  return Math.min(progress, 100);
};
