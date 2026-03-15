import { useEffect, useState } from "react";
import { Card, CardContent } from "@mui/material";
import { LineChart } from "@mui/x-charts/LineChart";
import { chartsTooltipClasses } from "@mui/x-charts/ChartsTooltip";
import { getMonthly } from "../../api/analyticsApi";

const SavingsRateTrendChart = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        setLoading(true);
        const res = await getMonthly();
        const withSavingsRate = res.data.map((item) => {
          const income = item.income || 0;
          const expense = item.expense || 0;
          const rate =
            income > 0 ? Math.max(0, ((income - expense) / income) * 100) : 0;
          return { ...item, savingsRate: rate };
        });
        setData(withSavingsRate);
      } catch (err) {
        console.error("Failed to fetch savings rate trend", err);
        setError(err.message || "Failed to load");
      } finally {
        setLoading(false);
      }
    };

    fetch();
  }, []);

  return (
    <Card sx={{ borderRadius: 4 }}>
      <CardContent>
        {loading ? (
          <p className="text-gray-500 text-center">Loading savings rate...</p>
        ) : error ? (
          <p className="text-red-500 text-center">Error: {error}</p>
        ) : (
          <LineChart
            dataset={data}
            xAxis={[{ dataKey: "month", scaleType: "point" }]}
            series={[
              {
                dataKey: "savingsRate",
                label: "Savings Rate (%)",
                valueFormatter: (value) =>
                  `${(value ?? 0).toFixed(1)}%`
              }
            ]}
            height={300}
            axisHighlight={{ x: "line" }}
            slotProps={{
              tooltip: {
                sx: {
                  [`&.${chartsTooltipClasses.root} .${chartsTooltipClasses.valueCell}`]:
                    {
                      color: "red"
                    }
                }
              }
            }}
          />
        )}
      </CardContent>
    </Card>
  );
};

export default SavingsRateTrendChart;
