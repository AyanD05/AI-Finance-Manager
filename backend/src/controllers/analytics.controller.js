const prisma = require("../config/prisma");
const axios = require("axios");

exports.getSummary = async (req, res) => {

  const userId = "b4dd405b-2b95-4020-b162-670f43b3f0f8";

  const income = await prisma.transaction.aggregate({
    where: {
      userId,
      type: "income"
    },
    _sum: {
      amount: true
    }
  });

  const expense = await prisma.transaction.aggregate({
    where: {
      userId,
      type: "expense"
    },
    _sum: {
      amount: true
    }
  });

  const totalIncome = income._sum.amount || 0;
  const totalExpense = expense._sum.amount || 0;

  res.json({
    totalIncome,
    totalExpense,
    balance: totalIncome - totalExpense
  });

};

exports.getCategoryBreakdown = async (req, res) => {

  const userId = "b4dd405b-2b95-4020-b162-670f43b3f0f8";

  const data = await prisma.transaction.groupBy({
    by: ["category"],
    where: {
      userId,
      type: "expense"
    },
    _sum: {
      amount: true
    }
  });

  const result = data.map(item => ({
    category: item.category,
    amount: item._sum.amount
  }));

  res.json(result);

};

exports.getMonthlyTrend = async (req, res) => {

  const userId = "b4dd405b-2b95-4020-b162-670f43b3f0f8";

  const data = await prisma.$queryRaw`
    SELECT 
      DATE_TRUNC('month', date) as month,
      SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) as income,
      SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) as expense
    FROM "Transaction"
    WHERE "userId" = ${userId}
    GROUP BY month
    ORDER BY month ASC
  `;

  const formattedData = data.map(item => ({
    month: new Date(item.month).toLocaleString("default", { month: "short" }),
    income: Number(item.income),
    expense: Number(item.expense)
  }));

  res.json(formattedData);
};



exports.getAIInsights = async (req, res) => {

  const transactions = await prisma.transaction.findMany({
    where: {
      userId: req.user.id
    }
  });

  const response = await axios.post(
    "http://localhost:8000/analyze",
    { transactions }
  );

  res.json(response.data);

};

exports.getAnomalyDetection = async (req, res) => {

  const transactions = await prisma.transaction.findMany({
    where: {
      userId: req.user.id
    },
    orderBy: {
      date: "asc"
    }
  });

  const response = await axios.post(
    "http://localhost:8000/anomaly-detection",
    { transactions }
  );

  res.json(response.data);
};

exports.getHealthScore = async (req, res) => {

  const transactions = await prisma.transaction.findMany({
    where: {
      userId: req.user.id
    }
  });

  const response = await axios.post(
    "http://localhost:8000/health-score",
    { transactions }
  );

  res.json(response.data);

};

exports.getRecurringExpenses = async (req, res) => {

  const transactions = await prisma.transaction.findMany({
    where: {
      userId: req.user.id
    }
  });

  const response = await axios.post(
    "http://localhost:8000/recurring-expenses",
    { transactions }
  );

  res.json(response.data);
};


exports.getBudgetPrediction = async (req, res) => {

  const transactions = await prisma.transaction.findMany({
    where: {
      userId: req.user.id
    }
  });

  const response = await axios.post(
    "http://localhost:8000/budget-prediction",
    { transactions }
  );

  res.json(response.data);

};

exports.predictGoal = async (req, res) => {

  const { goalId } = req.params;

  const goal = await prisma.goal.findUnique({
    where: { id: goalId }
  });

  const transactions = await prisma.transaction.findMany({
    where: {
      userId: req.user.id
    }
  });

  const income = transactions
    .filter(t => t.type === "income")
    .reduce((sum,t)=>sum+t.amount,0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((sum,t)=>sum+t.amount,0);

  const monthlySaving = income - expense;

  const response = await axios.post(
    "http://localhost:8000/goal-prediction",
    {
      target: goal.target,
      monthly_saving: monthlySaving
    }
  );

  res.json(response.data);

};

