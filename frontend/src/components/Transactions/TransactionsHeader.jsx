import React, { useState } from "react";
import { Search, ChevronDown, Filter, Download, Plus } from "lucide-react";
import AddTransactionModal from "./AddTransactionModal";

const TransactionsHeader = ({ onTransactionAdded }) => {
  const [addModalOpen, setAddModalOpen] = useState(false);

  const handleTransactionAdded = () => {
    onTransactionAdded?.();
    setAddModalOpen(false);
  };

  return (
    <div>
      {/* Page Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-semibold text-gray-800">
            Transactions
          </h1>
          <p className="text-gray-500 mt-1">
            Manage and track all your transactions
          </p>
        </div>

        <button
          type="button"
          onClick={() => setAddModalOpen(true)}
          className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-5 py-3 rounded-xl font-medium"
        >
          <Plus size={18} />
          Add Transaction
        </button>
      </div>

      {addModalOpen && (
        <AddTransactionModal
          onClose={() => setAddModalOpen(false)}
          onSuccess={handleTransactionAdded}
        />
      )}

      {/* Filters Container */}
      <div className="bg-white rounded-2xl border p-6 space-y-6">

        {/* Search + Dropdowns */}
        <div className="flex gap-4">

          {/* Search */}
          <div className="flex items-center gap-2 border rounded-xl px-4 py-3 w-full max-w-xl">
            <Search className="text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search transactions..."
              className="outline-none w-full"
            />
          </div>

          {/* Type Filter */}
          <button className="flex items-center justify-between border rounded-xl px-4 py-3 min-w-[180px]">
            <span>All Types</span>
            <ChevronDown size={16} className="text-gray-500" />
          </button>

          {/* Category Filter */}
          <button className="flex items-center justify-between border rounded-xl px-4 py-3 min-w-[200px]">
            <span>All Categories</span>
            <ChevronDown size={16} className="text-gray-500" />
          </button>

        </div>

        {/* Secondary Actions */}
        <div className="flex gap-4">
          <button className="flex items-center gap-2 border rounded-xl px-4 py-2 hover:bg-gray-50">
            <Filter size={16} />
            More Filters
          </button>

          <button className="flex items-center gap-2 border rounded-xl px-4 py-2 hover:bg-gray-50">
            <Download size={16} />
            Export CSV
          </button>
        </div>

      </div>
    </div>
  );
};

export default TransactionsHeader;