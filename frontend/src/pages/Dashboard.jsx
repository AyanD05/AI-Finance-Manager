import Analytics from "../components/Dashboard/Analytics";
import { useEffect, useState } from "react";
import { getSummary } from "../api/analyticsApi"
import SummaryCards from "../components/Dashboard/SummaryCards";
import TransactionList from "../components/Dashboard/TransactionList";
import AIInsights from "../components/Dashboard/AIInsights";
import SavingsGoals from "../components/Dashboard/SavingsGoals";
import QuickActions from "../components/Dashboard/QuickActions";

const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        setLoading(true);
        const response = await getSummary();
        console.log(response.data);
        const data = response.data;
        setSummary(data);
      } catch (err) {
        console.error("Failed to fetch summary:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSummary();
  }, []);
  if (loading) {
    return (
      <div className="p-8">
        <div className="text-center">Loading dashboard data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8">
        <div className="text-center text-red-500">Error loading dashboard: {error}</div>
      </div>
    );
  }

  return (
    <div className="p-8">

      <h1 className="text-2xl font-semibold">
        Dashboard
      </h1>

      <p className="text-gray-500 mb-6">
        Welcome back! Here's your financial overview
      </p>
      <SummaryCards data={summary} />

      <Analytics />
      <div className="grid grid-cols-3 gap-6 mt-8">
        <div className="col-span-2">
          <TransactionList />
        </div>

        <div>
          <AIInsights />
        </div>
        
      </div>
      <div className="mt-8">
          <SavingsGoals />
        </div>

        <div className="mt-6">
          <QuickActions />
        </div>

    </div>

  );
};

export default Dashboard;