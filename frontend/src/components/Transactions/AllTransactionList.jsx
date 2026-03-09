import React from "react";
import { Pencil, Trash2 } from "lucide-react";

const transactions = [
  {
    date: "5 Mar 2026",
    merchant: "Spotify Premium",
    category: "Entertainment",
    type: "expense",
    amount: -149,
  },
  {
    date: "1 Mar 2026",
    merchant: "Salary - Tech Corp",
    category: "Salary",
    type: "income",
    amount: 75000,
  },
  {
    date: "4 Mar 2026",
    merchant: "Amazon",
    category: "Shopping",
    type: "expense",
    amount: -2499,
  },
  {
    date: "3 Mar 2026",
    merchant: "Zomato",
    category: "Food & Dining",
    type: "expense",
    amount: -450,
  },
  {
    date: "2 Mar 2026",
    merchant: "Shell Gas Station",
    category: "Transportation",
    type: "expense",
    amount: -2000,
  },
  {
    date: "1 Mar 2026",
    merchant: "Netflix",
    category: "Entertainment",
    type: "expense",
    amount: -649,
  },
  {
    date: "5 Mar 2026",
    merchant: "Uber",
    category: "Transportation",
    type: "expense",
    amount: -280,
  },
  {
    date: "28 Feb 2026",
    merchant: "Starbucks",
    category: "Food & Dining",
    type: "expense",
    amount: -350,
  },
  {
    date: "27 Feb 2026",
    merchant: "Apollo Pharmacy",
    category: "Health",
    type: "expense",
    amount: -850,
  },
  {
    date: "26 Feb 2026",
    merchant: "Airtel",
    category: "Bills",
    type: "expense",
    amount: -599,
  },
  {
    date: "25 Feb 2026",
    merchant: "Investment Dividend",
    category: "Investment",
    type: "income",
    amount: 2500,
  },
  {
    date: "24 Feb 2026",
    merchant: "BookMyShow",
    category: "Entertainment",
    type: "expense",
    amount: -500,
  },
];

const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.abs(amount));
};

const AllTransactionList = () => {
  return (
    <div className="bg-white rounded-2xl border mt-8 overflow-hidden">

      {/* Table */}
      <table className="w-full text-left">
        <thead className="text-gray-500 border-b">
          <tr>
            <th className="p-5">Date</th>
            <th>Merchant</th>
            <th>Category</th>
            <th>Type</th>
            <th>Amount</th>
            <th className="text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {transactions.map((t, index) => (
            <tr key={index} className="border-b hover:bg-gray-50">
              
              <td className="p-5 text-gray-600">{t.date}</td>

              <td className="font-medium text-gray-800">{t.merchant}</td>

              {/* Category */}
              <td>
                <span className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm">
                  {t.category}
                </span>
              </td>

              {/* Type */}
              <td>
                <span
                  className={`px-3 py-1 rounded-full text-sm capitalize ${
                    t.type === "income"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {t.type}
                </span>
              </td>

              {/* Amount */}
              <td
                className={`font-semibold ${
                  t.amount > 0 ? "text-green-600" : "text-gray-900"
                }`}
              >
                {t.amount > 0 ? "+" : "-"}
                {formatCurrency(t.amount)}
              </td>

              {/* Actions */}
              <td className="flex justify-center gap-4 p-5">
                <Pencil
                  size={18}
                  className="text-gray-500 cursor-pointer hover:text-gray-700"
                />
                <Trash2
                  size={18}
                  className="text-red-500 cursor-pointer hover:text-red-700"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Footer */}
      <div className="flex items-center justify-between p-6 text-gray-500">

        <p>Showing 15 of 15 transactions</p>

        <div className="flex gap-3">
          <button className="border px-4 py-2 rounded-lg hover:bg-gray-100">
            Previous
          </button>

          <button className="border px-4 py-2 rounded-lg hover:bg-gray-100">
            Next
          </button>
        </div>

      </div>
    </div>
  );
};

export default AllTransactionList;