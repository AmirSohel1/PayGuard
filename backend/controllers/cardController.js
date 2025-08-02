const Card = require("../models/Card");
const crypto = require("crypto");

// @desc    Add card with tokenization
exports.addCard = async (req, res) => {
  const { cardNumber, expiry, cardHolder, brand } = req.body;

  try {
    const token = crypto.randomBytes(16).toString("hex");
    const masked = `XXXX-XXXX-XXXX-${cardNumber.slice(-4)}`;

    const card = await Card.create({
      user: req.user._id,
      token,
      maskedNumber: masked,
      expiry,
      cardHolder,
      brand,
    });

    res.status(201).json(card);
  } catch (err) {
    res.status(500).json({ message: "Failed to add card", error: err.message });
  }
};

// @desc    Get user's saved cards
exports.getCards = async (req, res) => {
  try {
    const cards = await Card.find({ user: req.user._id });
    // console.log(cards);
    res.json(cards);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to fetch cards", error: err.message });
  }
};
