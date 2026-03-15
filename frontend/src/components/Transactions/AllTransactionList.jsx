import React, { useEffect, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import {
  getTransactions,
  deleteTransaction,
} from "../../api/transactionsApi";

const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.abs(amount));
};

const AllTransactionList = ({ refreshTrigger = 0 }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        setLoading(true);
        const response = await getTransactions();
        setTransactions(response.data || []);
      } catch (err) {
        console.error("Failed to load transactions", err);
        setError("Failed to load transactions");
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [refreshTrigger]);

  const handleDelete = async (id) => {
    try {
      await deleteTransaction(id);
      setTransactions((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error("Failed to delete transaction", err);
      // optional: surface error to user later
    }
  };

  const formatDate = (date) => {
    if (!date) return "-";
    const d = new Date(date);
    return d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="bg-white rounded-2xl border mt-8 overflow-hidden">

      {loading && (
        <div className="p-6 text-gray-500">Loading transactions...</div>
      )}

      {!loading && error && (
        <div className="p-6 text-red-500 text-sm">{error}</div>
      )}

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
          {!loading && !error && transactions.length === 0 && (
            <tr>
              <td className="p-5 text-gray-500" colSpan={6}>
                No transactions found.
              </td>
            </tr>
          )}

          {!loading && !error && transactions.map((t) => (
            <tr key={t.id} className="border-b hover:bg-gray-50">
              
              <td className="p-5 text-gray-600">
                {formatDate(t.date)}
              </td>

              <td className="font-medium text-gray-800">
                {t.merchant || "-"}
              </td>

              {/* Category */}
              <td>
                <span className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm">
                  {t.category || "Other"}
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
                  t.type === "income" ? "text-green-600" : "text-gray-900"
                }`}
              >
                {t.type === "income" ? "+" : "-"}
                {formatCurrency(t.type === "income" ? t.amount : Math.abs(t.amount))}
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
                  onClick={() => handleDelete(t.id)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Footer */}
      <div className="flex items-center justify-between p-6 text-gray-500">

        <p>
          Showing {transactions.length} transaction
          {transactions.length === 1 ? "" : "s"}
        </p>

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