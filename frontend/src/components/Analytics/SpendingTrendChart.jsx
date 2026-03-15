import { useEffect, useState } from "react";
import { Card, CardContent } from "@mui/material";
import { LineChart } from "@mui/x-charts/LineChart";
import { chartsTooltipClasses } from "@mui/x-charts/ChartsTooltip";
import { getMonthly } from "../../api/analyticsApi";

const SpendingTrendChart = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        setLoading(true);
        const res = await getMonthly();
        setData(res.data || []);
      } catch (err) {
        console.error("Failed to fetch spending trend", err);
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
          <p className="text-gray-500 text-center">Loading spending trend...</p>
        ) : error ? (
          <p className="text-red-500 text-center">Error: {error}</p>
        ) : (
          <LineChart
            dataset={data}
            xAxis={[{ dataKey: "month", scaleType: "point" }]}
            series={[
              {
                dataKey: "expense",
                label: "Expenses",
                valueFormatter: (value) =>
                  new Intl.NumberFormat("en-IN", {
                    style: "currency",
                    currency: "INR",
                    maximumFractionDigits: 0
                  }).format(value || 0)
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

export default SpendingTrendChart;
