const prisma = require("../config/prisma");
const { createTransactionSchema } = require("../validators/transaction.validator");
const { categorizeExpense } = require("../services/categorization.service");

// GET all user transactions (requires auth)
exports.getTransactions = async (req, res) => {
  const transactions = await prisma.transaction.findMany({
    where: { userId: req.user.id },
    orderBy: { date: "desc" },
  });

  res.json(transactions);
};

// DELETE transaction
exports.deleteTransaction = async (req, res) => {
  const { id } = req.params;

  const transaction = await prisma.transaction.findFirst({
    where: {
      id,
      userId: req.user.id, // 🔥 ensure ownership
    },
  });

  if (!transaction) {
    return res.status(404).json({ message: "Transaction not found" });
  }

  await prisma.transaction.delete({
    where: { id },
  });

  res.json({ message: "Transaction deleted" });
};

exports.updateTransaction = async (req, res) => {

  const { id } = req.params;

  const parsed = createTransactionSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      message: "Invalid input",
      errors: parsed.error.errors
    });
  }

  const existing = await prisma.transaction.findFirst({
    where: {
      id,
      userId: req.user.id
    }
  });

  if (!existing) {
    return res.status(404).json({ message: "Transaction not found" });
  }

  const updated = await prisma.transaction.update({
    where: { id },
    data: parsed.data
  });

  res.json(updated);
};

// CREATE transaction
exports.createTransaction = async (req, res) => {
  const parsed = createTransactionSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      message: "Invalid input",
      errors: parsed.error.errors
    });
  }

  const { amount, type, category, note, merchant, date } = parsed.data;

  let finalCategory = category;

  if (!category && note) {
    finalCategory = await categorizeExpense(note);
  }

  const transaction = await prisma.transaction.create({
    data: {
      amount,
      type,
      category: finalCategory || "Other",
      note,
      merchant,
      date: new Date(date),
      userId: req.user.id
    }
  });

  res.status(201).json(transaction);
};