import { useEffect, useState } from "react";
import { BarChart } from '@mui/x-charts';
import { getMonthly } from "../../api/analyticsApi";
const COLORS = [
    "#0ea5e9",
    "#22c55e",
    "#ec4899",
    "#6366f1",
    "#14b8a6",
    "#f59e0b",
    "#8b5cf6"
];

const BarChartCard = () => {
    const [monthlyData, setMonthlyData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // formatter for currency values displayed on chart
    const valueFormatter = (value) => `₹${value}`;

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
    const chartSetting = {
        yAxis: [
            {
                label: 'amount (Rs.)',
                width: 80,
            },
        ],
        height: 300,
    };
    return (
        <div>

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
                    <BarChart
                        dataset={monthlyData}
                        xAxis={[{ dataKey: 'month' }]}
                        series={[
                            { dataKey: 'income', label: 'income', valueFormatter },
                            { dataKey: 'expense', label: 'expense', valueFormatter },
                        ]}
                        {...chartSetting}
                    />
                )}

            </div>
        </div>)

};

export default BarChartCard;