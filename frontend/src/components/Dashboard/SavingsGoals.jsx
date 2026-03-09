const goals = [
  {
    name: "Laptop Fund",
    saved: 32000,
    target: 100000,
  },
  {
    name: "Emergency Fund",
    saved: 165000,
    target: 200000,
  },
  {
    name: "Vacation to Maldives",
    saved: 45000,
    target: 150000,
  },
  {
    name: "Car Down Payment",
    saved: 98000,
    target: 300000,
  },
];

const SavingsGoals = () => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm mt-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Savings Goals</h2>

        <button className="border px-4 py-2 rounded-lg text-sm hover:bg-gray-50">
          + Add Goal
        </button>
      </div>

      <div className="grid grid-cols-4 gap-8">
        {goals.map((goal, i) => {
          const percent = Math.round((goal.saved / goal.target) * 100);

          return (
            <div key={i}>
              <h3 className="font-medium text-lg">{goal.name}</h3>

              <p className="text-gray-500 mb-3">
                ₹{goal.saved.toLocaleString()} / ₹{goal.target.toLocaleString()}
              </p>

              <div className="w-full bg-gray-200 h-2 rounded-full">
                <div
                  className="bg-teal-600 h-2 rounded-full"
                  style={{ width: `${percent}%` }}
                />
              </div>

              <p className="text-teal-600 mt-2 text-sm">
                {percent}% Complete
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SavingsGoals;