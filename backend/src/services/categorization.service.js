const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

exports.categorizeExpense = async (text) => {

  const prompt = `
Classify this expense into one of these categories:

Food
Transport
Shopping
Entertainment
Bills
Health
Travel
Other

Expense: "${text}"

Respond with only the category name.
`;

  const response = await openai.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [
      { role: "system", content: "You categorize expenses." },
      { role: "user", content: prompt }
    ]
  });

  return response.choices[0].message.content.trim();
};