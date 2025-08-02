const mongoose = require("mongoose");

const cardSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    token: {
      type: String,
      required: true,
      unique: true,
    },
    maskedNumber: {
      type: String,
      required: true,
    },
    expiry: {
      type: String,
      required: true,
    },
    cardHolder: {
      type: String,
      required: true,
    },
    brand: {
      type: String, // Visa, MasterCard, etc.
    },
    lastUsed: {
      type: Date,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Card", cardSchema);
