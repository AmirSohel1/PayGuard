import React, { useEffect, useState } from "react";
import axios from "../utils/api";
import { toast } from "react-toastify";
import moment from "moment";
import { getTransactions } from "../services/transactionService";

const TransactionTable = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTransactions = async () => {
    try {
      const res = await getTransactions();
      setTransactions(res);
    } catch (err) {
      toast.error("Failed to fetch transactions.", { theme: "dark" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  return (
    <div className="bg-bg-secondary text-text-primary p-6 md:p-10 rounded-2xl shadow-custom-dark border border-border-dark">
      <h2 className="text-2xl font-bold mb-6 text-accent-blue">
        Transaction History
      </h2>

      {loading ? (
        <p className="text-text-secondary">Loading...</p>
      ) : transactions.length === 0 ? (
        <p className="text-text-secondary">No transactions found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left table-auto">
            <thead className="bg-bg-primary text-text-secondary border-b border-border-dark">
              <tr>
                <th className="py-3 px-4 font-semibold">#</th>
                <th className="py-3 px-4 font-semibold">Merchant</th>
                <th className="py-3 px-4 font-semibold">Amount</th>
                <th className="py-3 px-4 font-semibold">Method</th>
                <th className="py-3 px-4 font-semibold">Status</th>
                <th className="py-3 px-4 font-semibold">Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((txn, index) => (
                <tr
                  key={txn._id}
                  className="border-b border-border-dark hover:bg-bg-primary transition"
                >
                  <td className="py-3 px-4">{index + 1}</td>
                  <td className="py-3 px-4">{txn?.merchant?.name || "N/A"}</td>
                  <td className="py-3 px-4">₹{txn.amount.toFixed(2)}</td>
                  <td className="py-3 px-4 capitalize">{txn.method}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold
                        ${
                          txn.status === "success"
                            ? "bg-green-600/20 text-green-400"
                            : txn.status === "failed"
                            ? "bg-red-600/20 text-red-400"
                            : "bg-yellow-600/20 text-yellow-300"
                        }`}
                    >
                      {txn.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    {moment(txn.createdAt).format("DD MMM YYYY, h:mm A")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TransactionTable;
