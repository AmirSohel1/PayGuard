const express = require("express");
const router = express.Router();
const { addCard, getCards } = require("../controllers/cardController");
const { protect } = require("../middleware/authMiddleware");

// @route   POST /api/cards/add
router.post("/add", protect, addCard);

// @route   GET /api/cards/
router.get("/", protect, getCards);

module.exports = router;
