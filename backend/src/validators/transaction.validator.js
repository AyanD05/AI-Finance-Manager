const { z } = require("zod");

exports.createTransactionSchema = z.object({
  amount: z.number().positive(),
  type: z.enum(["income", "expense"]),
  category: z.string().min(1),
  note: z.string().optional(),
  merchant: z.string().optional(),
  date: z.string()
});