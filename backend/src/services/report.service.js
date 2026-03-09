const prisma = require("../config/prisma");

exports.getFinancialSummary = async (userId) => {

  const transactions = await prisma.transaction.findMany({
    where: { userId }
  });

  const income = transactions
    .filter(t => t.type === "income")
    .reduce((sum,t)=>sum+t.amount,0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((sum,t)=>sum+t.amount,0);

  const categories = {};

  transactions
    .filter(t => t.type === "expense")
    .forEach(t => {
      categories[t.category] =
        (categories[t.category] || 0) + t.amount;
    });

  return {
    income,
    expense,
    savings: income - expense,
    categories
  };
};