const Transaction = require("../models/Transaction");
const moment = require("moment");

// @desc    Get merchant's monthly sales summary
exports.getMonthlySales = async (req, res) => {
  try {
    if (req.user.role !== "merchant") {
      return res.status(403).json({ message: "Access denied" });
    }

    const salesData = await Transaction.aggregate([
      {
        $match: {
          merchant: req.user._id,
          status: "success",
        },
      },
      {
        $group: {
          _id: { $month: "$createdAt" },
          totalSales: { $sum: "$amount" },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]);

    // Format data for frontend chart
    const chartData = Array.from({ length: 12 }, (_, i) => {
      const monthSales = salesData.find((d) => d._id === i + 1);
      return {
        month: moment().month(i).format("MMM"), // Jan, Feb, ...
        sales: monthSales ? monthSales.totalSales : 0,
      };
    });

    res.json(chartData);
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ message: "Failed to fetch sales data", error: err.message });
  }
};
