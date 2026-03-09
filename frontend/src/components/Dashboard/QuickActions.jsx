const QuickActions = () => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm mt-8">
      <h2 className="text-xl font-semibold mb-6">Quick Actions</h2>

      <div className="flex gap-4">
        <button className="bg-teal-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-teal-700">
          + Add Transaction
        </button>

        <button className="border px-6 py-3 rounded-lg hover:bg-gray-50">
          ✨ Generate AI Financial Report
        </button>

        <button className="border px-6 py-3 rounded-lg hover:bg-gray-50">
          💬 Ask AI Advisor
        </button>
      </div>
    </div>
  );
};

export default QuickActions;