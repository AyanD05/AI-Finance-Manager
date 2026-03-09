export default function AIInsights() {
  const insights = [
    {
      text: "Food & Dining spending increased 12% this month",
      color: "bg-orange-100 border-orange-200",
    },
    {
      text: "You could save ₹1,500 by reducing dining expenses",
      color: "bg-blue-100 border-blue-200",
    },
    {
      text: "Great job! You saved 15% more than last month",
      color: "bg-green-100 border-green-200",
    },
    {
      text: "Your Entertainment expenses are within budget",
      color: "bg-green-50 border-green-200",
    },
  ];

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
        ✨ AI Insights
      </h2>

      <div className="space-y-4">
        {insights.map((item, i) => (
          <div
            key={i}
            className={`p-4 rounded-lg border text-sm ${item.color}`}
          >
            {item.text}
          </div>
        ))}
      </div>
    </div>
  );
}