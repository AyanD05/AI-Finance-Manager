import { DollarSign, TrendingUp, Calendar } from "lucide-react";

const AnalyticsCards = () => {
  return (
    <div className=" bg-gray-50">

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Avg Monthly Spending */}
        <div className="bg-white border rounded-2xl p-6 flex justify-between items-center shadow-sm">
          
          <div>
            <p className="text-gray-500 text-sm">Avg. Monthly Spending</p>
            <h2 className="text-3xl font-bold mt-2">₹44,500</h2>

            <p className="text-green-600 text-sm mt-2 flex items-center gap-1">
              ↘ -8% from last period
            </p>
          </div>

          <div className="bg-blue-100 p-4 rounded-xl">
            <DollarSign className="text-blue-600" size={28} />
          </div>

        </div>


        {/* Savings Rate */}
        <div className="bg-white border rounded-2xl p-6 flex justify-between items-center shadow-sm">
          
          <div>
            <p className="text-gray-500 text-sm">Savings Rate</p>
            <h2 className="text-3xl font-bold mt-2">57.5%</h2>

            <p className="text-green-600 text-sm mt-2 flex items-center gap-1">
              ↗ +5.2% improvement
            </p>
          </div>

          <div className="bg-green-100 p-4 rounded-xl">
            <TrendingUp className="text-green-600" size={28} />
          </div>

        </div>


        {/* Days Until Payday */}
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