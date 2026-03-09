const OpenAI = require("openai");
const { getFinancialSummary } = require("../services/report.service");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

exports.generateReport = async (req,res)=>{

  const summary = await getFinancialSummary(req.user.id);

  const prompt = `
Generate a monthly financial report.

Income: ${summary.income}
Expenses: ${summary.expense}
Savings: ${summary.savings}

Category spending:
${Object.entries(summary.categories)
  .map(([c,v])=>`${c}: ${v}`)
  .join("\n")}

Provide:
1. Key insights
2. Spending trends
3. Financial advice
`;

  const response = await openai.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [
      { role: "system", content: "You are a financial analyst." },
      { role: "user", content: prompt }
    ]
  });

  res.json({
    report: response.choices[0].message.content
  });

};