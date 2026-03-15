import { useEffect, useState } from "react";
import { DollarSign, TrendingUp, Calendar } from "lucide-react";
import { getSummary } from "../../api/analyticsApi";

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value || 0);

const AnalyticsCards = () => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        setLoading(true);
        const res = await getSummary();
        setSummary(res.data);
      } catch (err) {
        console.error("Failed to fetch analytics summary", err);
        setError(err.message || "Failed to load");
      } finally {
        setLoading(false);
      }
    };
    
    fetchSummary();
  }, []);
  
  console.log(summary);
  const totalIncome = summary?.totalIncome || 0;
  const totalExpense = summary?.totalExpense || 0;
  const balance = summary?.balance || 0;

  const savingsRate =
    totalIncome > 0 ? Math.max(0, ((totalIncome - totalExpense) / totalIncome) * 100) : 0;

  return (
    <div className="bg-gray-50">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border rounded-2xl p-6 flex justify-between items-center shadow-sm">
          <div>
            <p className="text-gray-500 text-sm">
              {loading
                ? "Loading spending..."
                : error
                ? "Avg. Monthly Spending"
                : "Total Spending"}
            </p>
            <h2 className="text-3xl font-bold mt-2">
              {loading
                ? "—"
                : formatCurrency(totalExpense)}
            </h2>

            {!loading && !error && (
              <p className="text-green-600 text-sm mt-2 flex items-center gap-1">
                Balance: {formatCurrency(balance)}
              </p>
            )}
            {error && !loading && (
              <p className="text-red-500 text-sm mt-2">Failed to load data</p>
            )}
          </div>

          <div className="bg-blue-100 p-4 rounded-xl">
            <DollarSign className="text-blue-600" size={28} />
          </div>
        </div>

        <div className="bg-white border rounded-2xl p-6 flex justify-between items-center shadow-sm">
          <div>
            <p className="text-gray-500 text-sm">Savings Rate</p>
            <h2 className="text-3xl font-bold mt-2">
              {loading ? "—" : `${savingsRate.toFixed(1)}%`}
            </h2>

            {!loading && !error && (
              <p className="text-green-600 text-sm mt-2 flex items-center gap-1">
                Income: {formatCurrency(totalIncome)}
              </p>
            )}
            {error && !loading && (
              <p className="text-red-500 text-sm mt-2">Failed to load data</p>
            )}
          </div>

          <div className="bg-green-100 p-4 rounded-xl">
            <TrendingUp className="text-green-600" size={28} />
          </div>
        </div>

        <div className="bg-white border rounded-2xl p-6 flex justify-between items-center shadow-sm">
          <div>
            <p className="text-gray-500 text-sm">Days Until Payday</p>
            <h2 className="text-3xl font-bold mt-2">24 days</h2>
            <p className="text-gray-500 text-sm mt-2">
              Next: April 1, 2026
            </p>
          </div>

          <div className="bg-purple-100 p-4 rounded-xl">
            <Calendar className="text-purple-600" size={28} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsCards;
