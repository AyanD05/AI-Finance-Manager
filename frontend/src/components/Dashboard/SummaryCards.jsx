import { Wallet, CreditCard, PiggyBank, Activity } from "lucide-react";

const SummaryCards = ({ data }) => {

  if (!data) {
    return <p className="text-gray-500">Loading summary...</p>;
  }

  const cards = [
    {
      title: "Total Income",
      value: `₹${data.totalIncome}`,
      icon: Wallet,
      color: "bg-green-100 text-green-600"
    },
    {
      title: "Total Expenses",
      value: `₹${data.totalExpense}`,
      icon: CreditCard,
      color: "bg-red-100 text-red-600"
    },
    {
      title: "Total Savings",
      value: `₹${data.totalIncome-data.totalExpense}`,
      icon: PiggyBank,
      color: "bg-blue-100 text-blue-600"
    },
    {
      title: "Financial Health",
      value: `${data.healthScore}/100`,
      icon: Activity,
      color: "bg-purple-100 text-purple-600"
    }
  ];

  return (
    <div className="grid grid-cols-4 gap-6 mb-6">

      {cards.map((card, index) => {
        const Icon = card.icon;

        return (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-sm border flex justify-between items-center "
          >

            <div>
              <p className="text-gray-500 text-sm">
                {card.title}
              </p>

              <h2 className="text-1xl font-bold mt-1">
                {card.value}
              </h2>
            </div>

            <div className={`p-3 rounded-lg ${card.color}`}>
              <Icon size={15} />
            </div>

          </div>
        );
      })}

    </div>
  );
};

export default SummaryCards;