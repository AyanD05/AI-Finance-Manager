const prisma = require("../config/prisma");

exports.getFinancialContext = async (userId) => {

  const transactions = await prisma.transaction.findMany({
    where: { userId }
  });

  const income = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const categoryTotals = {};

  transactions
    .filter(t => t.type === "expense")
    .forEach(t => {
      categoryTotals[t.category] =
        (categoryTotals[t.category] || 0) + t.amount;
    });

  return {
    totalIncome: income,
    totalExpense: expense,
    balance: income - expense,
    topCategories: Object.entries(categoryTotals)
      .sort((a,b)=>b[1]-a[1])
      .slice(0,5)
  };
};  