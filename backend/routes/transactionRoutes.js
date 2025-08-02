const express = require("express");
const router = express.Router();
const {
  initiateTransaction,
  verifyTransaction,
  getUserTransactions,
  getAllMerchant,
} = require("../controllers/transactionContrller");

const { getMonthlySales } = require("../controllers/analyticsController");

const { protect } = require("../middleware/authMiddleware");

// @route for getting all the merchant

router.get("/allMerchant", protect, getAllMerchant);

// @route   POST /api/transactions/initiate
router.post("/initiate", protect, initiateTransaction);

// @route   POST /api/transactions/verify // OTP
router.post("/verify", protect, verifyTransaction);

// @route   GET /api/transactions/
router.get("/", protect, getUserTransactions);

// for merchant
router.get("/merchant/monthly-sales", protect, getMonthlySales);

module.exports = router;
