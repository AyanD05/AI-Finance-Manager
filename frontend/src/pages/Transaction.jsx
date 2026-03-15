import React, { useState, useCallback } from "react";
import TransactionsHeader from "../components/Transactions/TransactionsHeader";
import AllTransactionList from "../components/Transactions/AllTransactionList";

const Transactions = () => {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleTransactionAdded = useCallback(() => {
    setRefreshTrigger((c) => c + 1);
  }, []);

  return (
    <div className="p-8">
      <TransactionsHeader onTransactionAdded={handleTransactionAdded} />
      <AllTransactionList refreshTrigger={refreshTrigger} />
    </div>
  );
};

export default Transactions;