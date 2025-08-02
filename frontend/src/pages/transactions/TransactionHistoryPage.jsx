import React, { useState, useEffect } from "react";
import TransactionTable from "../../components/TransactionTable";
import { motion } from "framer-motion";
import { MdHistory } from "react-icons/md";
import { toast } from "react-toastify";
import { getTransactions } from "../../services/transactionService";

const TransactionHistoryPage = () => {
  const [allTransactions, setAllTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Transaction History";

    const fetchTransactions = async () => {
      try {
        const res = await getTransactions();
        setAllTransactions(res || []);
      } catch (error) {
        toast.error(
          error?.response?.data?.message ||
            "Failed to fetch transaction history.",
          { theme: "dark" }
        );
        console.error("API Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  return (
    <motion.div
      className="space-y-8 animate-fade-in-up"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <h1 className="text-4xl font-extrabold text-accent-blue mb-8 flex items-center gap-4">
        <MdHistory size={40} /> Transaction History
      </h1>

      {loading ? (
        <p className="text-center text-text-secondary text-lg">Loading...</p>
      ) : allTransactions.length === 0 ? (
        <p className="text-center text-text-secondary text-lg">
          No transactions found.
        </p>
      ) : (
        <TransactionTable transactions={allTransactions} />
      )}
    </motion.div>
  );
};

export default TransactionHistoryPage;
