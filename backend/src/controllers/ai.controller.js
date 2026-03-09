const prisma = require("../config/prisma");
const OpenAI = require("openai");
const { getFinancialContext } = require("../services/financialcontext.service");
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

exports.chatAdvisor = async (req, res) => {

    const { message } = req.body;

    const context = await getFinancialContext(req.user.id);

    const prompt = `
You are a personal finance advisor.

User financial summary:

Total Income: ${context.totalIncome}
Total Expense: ${context.totalExpense}
Balance: ${context.balance}

Top Spending Categories:
${context.topCategories.map(c => `${c[0]}: ${c[1]}`).join("\n")}

User question:
${message}

Provide helpful financial advice.
`;

    const response = await openai.chat.completions.create({
        model: "gpt-4.1-mini",
        messages: [
            { role: "system", content: "You are a helpful financial advisor." },
            { role: "user", content: prompt }
        ]
    });

    res.json({
        reply: response.choices[0].message.content
    });

};