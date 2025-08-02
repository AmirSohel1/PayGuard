const Transaction = require("../models/Transaction");
const User = require("../models/User");
const Card = require("../models/Card");
const { v4: uuidv4 } = require("uuid");
const sendOTPEmail = require("../utils/sendEmail");

// ✅ Initiate a new transaction
exports.initiateTransaction = async (req, res) => {
  const { merchantId, amount, method, cardToken } = req.body;
  try {
    const merchant = await User.findById(merchantId);
    if (!merchant || merchant.role !== "merchant") {
      return res.status(400).json({ message: "Invalid merchant" });
    }

    const customer = await User.findById(req.user._id);
    if (!customer) {
      return res.status(401).json({ message: "Invalid user" });
    }

    // 🔐 Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Create transaction
    const transaction = await Transaction.create({
      transactionId: uuidv4(),
      user: req.user._id,
      merchant: merchantId,
      amount,
      method,
      cardToken,
      otp,
      otpVerified: false,
      status: "pending",
    });

    // const email = "sohelamir1199@gmail.com";

    // Send OTP to user's email
    await sendOTPEmail(customer.email, otp);

    res.status(201).json({
      message: "Transaction initiated. OTP sent to your email.",
      transactionId: transaction.transactionId,

      otp,
    });
  } catch (err) {
    console.error("Transaction initiation failed:", err);
    res.status(500).json({
      message: "Failed to initiate transaction",
      error: err.message,
    });
  }
};

exports.verifyTransaction = async (req, res) => {
  const { transactionId, otp } = req.body;

  try {
    const transaction = await Transaction.findOne({ transactionId });

    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    if (transaction.otp === otp) {
      transaction.status = "success";
      transaction.otpVerified = true;
      await transaction.save();

      res.json({ message: "Payment successful", transaction });
    } else {
      transaction.status = "failed";
      transaction.reason = "Invalid OTP";
      await transaction.save();

      res.status(400).json({ message: "Invalid OTP. Payment failed." });
    }
  } catch (err) {
    console.error("Transaction verification error:", err);
    res
      .status(500)
      .json({ message: "Verification failed", error: err.message });
  }
};

exports.getUserTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user._id })
      .populate("merchant", "name email")
      .sort({ createdAt: -1 });

    res.json(transactions);
  } catch (err) {
    console.error("Fetch transactions error:", err);
    res
      .status(500)
      .json({ message: "Failed to fetch transactions", error: err.message });
  }
};

exports.getAllMerchant = async (req, res) => {
  try {
    const merchants = await User.find({ role: "merchant" }).select("-password");

    const formatted = merchants.map((merchant) => ({
      merchantId: merchant._id,
      name: merchant.name,
    }));

    res.status(200).json(formatted);
  } catch (err) {
    console.error("Error fetching merchants:", err);
    res.status(500).json({ message: "Failed to fetch merchants" });
  }
};
