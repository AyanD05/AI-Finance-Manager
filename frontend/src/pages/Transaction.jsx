import React from "react";
import TransactionsHeader from "../components/Transactions/TransactionsHeader";
import AllTransactionList from "../components/Transactions/AllTransactionList";

const Transactions = () => {
  return (
    <div className="p-8">
      <TransactionsHeader />
      <AllTransactionList />
    </div>
  );
};

export default Transactions;