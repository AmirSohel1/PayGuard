import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import TransactionTable from "../../components/TransactionTable";
import { motion } from "framer-motion";
import {
  MdAttachMoney,
  MdOutlineReceiptLong,
  MdCheckCircleOutline,
} from "react-icons/md";
import {
  getTransactions,
  getMerchantAnalytics,
} from "../../services/transactionService";

const chartData = [
  { month: "Jan", sales: 4000 },
  { month: "Feb", sales: 3200 },
  { month: "Mar", sales: 5000 },
  { month: "Apr", sales: 4200 },
  { month: "May", sales: 6100 },
  { month: "Jun", sales: 7300 },
];

const transactions = [
  {
    transactionId: "TXN01",
    amount: 2499.0,
    method: "Card",
    status: "success",
  },
  {
    transactionId: "TXN02",
    amount: 1450.0,
    method: "UPI",
    status: "failed",
  },
  {
    transactionId: "TXN03",
    amount: 900.0,
    method: "Card",
    status: "pending",
  },
  {
    transactionId: "TXN04",
    amount: 550.0,
    method: "UPI",
    status: "success",
  },
  {
    transactionId: "TXN05",
    amount: 3200.0,
    method: "Card",
    status: "success",
  },
];

const MerchantDashboard = () => {
  // const [transactions, setTransactions] = useState([]);
  // const [chartData, setChartData] = useState([]);

  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const trans = await getTransactions();
  //       const analyts = await getMerchantAnalytics();
  //       // console.log("Transactions:", trans);
  //       console.log("Analytics:", analyts);

  //       const normalizedTransactions = Array.isArray(trans.data)
  //         ? res.map((txn) => ({
  //             transactionId: txn._id,
  //             amount: txn.amount,
  //             method: txn.method,
  //             status: txn.status,
  //           }))
  //         : [];

  //       setTransactions(normalizedTransactions);

  //       const normalizedSales = Array.isArray(analyts.data)
  //         ? t.map((sale) => ({
  //             month: sale.month,
  //             sales: sale.sales,
  //           }))
  //         : [];

  //       setChartData(normalizedSales);
  //     } catch (err) {
  //       console.error("Failed to fetch transactions:", err);
  //     }
  //   };

  //   fetchData();
  // }, []);
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      <div className="container mx-auto p-4 md:p-8 space-y-10 animate-fade-in-up">
        <h1 className="text-4xl font-extrabold text-accent-blue mb-8 text-center sm:text-left">
          Merchant Dashboard
        </h1>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
          {/* Total Earnings */}
          <motion.div
            className="bg-bg-secondary p-6 rounded-2xl shadow-custom-dark flex items-center space-x-4 hover:scale-[1.01] transition-transform"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="p-3 rounded-full bg-accent-blue bg-opacity-20 text-accent-blue">
              <MdAttachMoney size={28} />
            </div>
            <div>
              <p className="text-text-secondary text-lg">Total Earnings</p>
              <h2 className="text-3xl font-bold text-success">₹ 25,300</h2>
            </div>
          </motion.div>

          {/* Total Transactions */}
          <motion.div
            className="bg-bg-secondary p-6 rounded-2xl shadow-custom-dark flex items-center space-x-4 hover:scale-[1.01] transition-transform"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="p-3 rounded-full bg-accent-blue bg-opacity-20 text-accent-blue">
              <MdOutlineReceiptLong size={28} />
            </div>
            <div>
              <p className="text-text-secondary text-lg">Transactions</p>
              <h2 className="text-3xl font-bold text-accent-blue">89</h2>
            </div>
          </motion.div>

          {/* Success Rate */}
          <motion.div
            className="bg-bg-secondary p-6 rounded-2xl shadow-custom-dark flex items-center space-x-4 hover:scale-[1.01] transition-transform"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="p-3 rounded-full bg-accent-blue bg-opacity-20 text-accent-blue">
              <MdCheckCircleOutline size={28} />
            </div>
            <div>
              <p className="text-text-secondary text-lg">Success Rate</p>
              <h2 className="text-3xl font-bold text-success">94%</h2>
            </div>
          </motion.div>
        </div>

        {/* Monthly Sales Chart */}
        <section>
          <div className="bg-bg-secondary p-6 rounded-2xl shadow-custom-dark">
            <h2 className="text-2xl font-semibold mb-6">
              Monthly Sales Overview
            </h2>
            <div style={{ width: "100%", height: "300px" }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartData}
                  margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#2f2f2f" />
                  <XAxis dataKey="month" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1f2937",
                      borderColor: "#374151",
                      color: "#fff",
                      borderRadius: "0.5rem",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                    }}
                    labelStyle={{ color: "#3b82f6" }}
                    itemStyle={{ color: "#f9fafb" }}
                  />
                  <Bar
                    dataKey="sales"
                    fill="#3b82f6"
                    radius={[8, 8, 0, 0]}
                    barSize={30}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* Transactions Table */}
        <section>
          <div className="bg-bg-secondary p-6 rounded-2xl shadow-custom-dark">
            <h2 className="text-2xl font-semibold mb-4">Recent Transactions</h2>
            <TransactionTable transactions={transactions} />
          </div>
        </section>
      </div>
    </div>
  );
};

export default MerchantDashboard;
