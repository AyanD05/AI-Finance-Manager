import { useEffect, useState } from "react";
import { PieChart } from '@mui/x-charts/PieChart';
import { BarChart } from '@mui/x-charts/BarChart';

import { getMonthly, getCategories } from "../../api/analyticsApi";

const COLORS = [
  "#0ea5e9",
  "#22c55e",
  "#ec4899",
  "#6366f1",
  "#14b8a6",
  "#f59e0b",
  "#8b5cf6"
];

const Analytics = () => {
  const [monthlyData, setMonthlyData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categoryData, setCategoryData] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [errorCategories, setErrorCategories] = useState(null);

  useEffect(() => {
    const fetchMonthlyData = async () => {
      try {
        setLoading(true);
        const response = await getMonthly();
        setMonthlyData(response.data);
      } catch (err) {
        console.error("Failed to fetch monthly data:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMonthlyData();
  }, []);

  useEffect(() => {
    const fetchCategoryData = async () => {
      try {
        setLoadingCategories(true);
        const response = await getCategories();
        const formattedData = response.data.map((item, index) => ({
          id: index,
          value: item.amount,
          label: item.category

        }));
        setCategoryData(formattedData);
      } catch (err) {
        console.error("Failed to fetch category data:", err);
        setErrorCategories(err.message);
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategoryData();
  }, []);

  const settings = {
    margin: { right: 5 },
    width: 200,
    height: 200,
    hideLegend: false,
  };
  const chartSetting = {
    yAxis: [
      {
        label: 'amount (Rs.)',
        width: 80,
      },
    ],
    height: 300,
  };
  const valueFormatter = (value) => `₹${value}`;
  return (
    <div className="grid grid-cols-2 gap-6 mt-6">

      {/* Income vs Expense */}
      <div className="bg-white p-6 rounded-xl shadow-sm border">
        <h2 className="text-lg font-semibold mb-6">
          Monthly Income vs Expense
        </h2>

        {loading ? (
          <div className="flex items-center justify-center h-[300px]">
            <p className="text-gray-500">Loading monthly data...</p>
          </div>
        ) : error ? (
          <div className="flex items-center justify-center h-[300px]">
            <p className="text-red-500">Error loading data: {error}</p>
          </div>
        ) : (
          // <ResponsiveContainer width="100%" height={300}>
          //   <BarChart data={monthlyData}>
          //     <XAxis dataKey="month" />
          //     <YAxis />
          //     <Tooltip />

          //     <Bar dataKey="income" fill="#06b6d4" radius={[4, 4, 0, 0]} />
          //     <Bar dataKey="expense" fill="#ec4899" radius={[4, 4, 0, 0]} />
          //   </BarChart>
          // </ResponsiveContainer>
          <BarChart
            dataset={monthlyData}
            xAxis={[{ dataKey: 'month' }]}
            series={[
              { dataKey: 'income', label: 'income', valueFormatter},
              { dataKey: 'expense', label: 'expense', valueFormatter },
            ]}
            {...chartSetting}
          />
        )}

      </div>

      {/* Spending by Category */}
      <div className="bg-white p-6 rounded-xl shadow-sm border">
        <h2 className="text-lg font-semibold mb-12">
          Spending by Category
        </h2>

        {loadingCategories ? (
          <div className="flex items-center justify-center h-[300px]">
            <p className="text-gray-500">Loading category data...</p>
          </div>
        ) : errorCategories ? (
          <div className="flex items-center justify-center h-[300px]">
            <p className="text-red-500">Error loading data: {errorCategories}</p>
          </div>
        ) : (
          <PieChart
            series={[{ innerRadius: 50, outerRadius: 100, data: categoryData }]}
            {...settings}
          />
        )}

      </div>

    </div>
  );
};

export default Analytics;