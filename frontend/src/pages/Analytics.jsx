import React from "react";
import SpendingTrendChart from "../components/Analytics/SpendingTrendChart";
import SavingsRateTrendChart from "../components/Analytics/SavingsRateTrendChart";
import AnalyticsCards from "../components/Analytics/AnalyticsCards";
import BarChartCard from "../components/Analytics/BarChartCard";
import CategoryDetails from "../components/Analytics/CategoryDetails";


const Analytics = () => {
    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-semibold text-gray-900">Analytics</h1>
                <p className="text-gray-500 mt-1">
                    Deep dive into your financial data and trends
                </p>
            </div>
            <AnalyticsCards />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                <SpendingTrendChart />
                <SavingsRateTrendChart />
            </div>
            <div className="grid grid-cols-2  gap-6 mt-6">

                <BarChartCard />
                <BarChartCard />

            </div>
            <div>
                <CategoryDetails />
            </div>
        </div>
    );
};

export default Analytics;