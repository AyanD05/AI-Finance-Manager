export default function TransactionList() {
  const transactions = [
    {
      merchant: "Spotify Premium",
      category: "Entertainment",
      amount: -149,
      date: "5 Mar",
      type: "expense",
    },
    {
      merchant: "Salary - Tech Corp",
      category: "Salary",
      amount: 75000,
      date: "1 Mar",
      type: "income",
    },
    {
      merchant: "Amazon",
      category: "Shopping",
      amount: -2499,
      date: "4 Mar",
      type: "expense",
    },
    {
      merchant: "Zomato",
      category: "Food & Dining",
      amount: -450,
      date: "3 Mar",
      type: "expense",
    },
    {
      merchant: "Shell Gas Station",
      category: "Transportation",
      amount: -2000,
      date: "2 Mar",
      type: "expense",
    },
    {
      merchant: "Netflix",
      category: "Entertainment",
      amount: -649,
      date: "1 Mar",
      type: "expense",
    },
  ];

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold">Recent Transactions</h2>
        <button className="text-sm text-gray-500 hover:text-black">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {transactions.map((t, i) => (
          <div
            key={i}
            className="grid grid-cols-5 items-center 0 border-b last:border-b-0 pb-3 text-sm"
          >
            <span className="font-medium">{t.merchant}</span>
            <span className="text-gray-500">{t.category}</span>

            <span
              className={`font-medium ${
                t.type === "income" ? "text-green-600" : "text-black"
              }`}
            >
              {t.amount > 0 ? `+₹${t.amount}` : `-₹${Math.abs(t.amount)}`}
            </span>

            <span className="text-gray-500">{t.date}</span>

            <span
              className={`px-3 py-1 text-xs rounded-full w-fit ${
                t.type === "income"
                  ? "bg-green-100 text-green-600"
                  : "bg-red-100 text-red-600"
              }`}
            >
              {t.type}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}