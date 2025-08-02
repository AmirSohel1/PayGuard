import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { motion } from "framer-motion";
import { isValidCardNumber } from "../../utils/validateCard";
import { useAuth } from "../../context/AuthContext";
import API from "../../utils/api";

const AddCardPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [card, setCard] = useState({
    cardNumber: "",
    expiry: "",
    cvv: "",
    cardHolder: "",
    brand: "Visa",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user?.role !== "customer") {
      navigate(`/${user?.role}/dashboard`);
    }
  }, [user, navigate]);

  // Format card number as XXXX XXXX XXXX XXXX
  const formatCardNumber = (value) => {
    const cleaned = value.replace(/[^\d]/g, "");
    const parts = [];
    for (let i = 0; i < cleaned.length; i += 4) {
      parts.push(cleaned.substring(i, i + 4));
    }
    return parts.join(" ").trim();
  };

  // Format expiry as MM/YY
  const formatExpiry = (value) => {
    const cleaned = value.replace(/\D/g, "");
    if (cleaned.length > 2) {
      return `${cleaned.substring(0, 2)}/${cleaned.substring(2, 4)}`;
    }
    return cleaned;
  };

  const isValidExpiry = (expiry) => /^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry);
  const isValidCVV = (cvv) => /^\d{3}$/.test(cvv);

  const handleChange = (e) => {
    let value = e.target.value;
    if (e.target.name === "cardNumber") {
      value = formatCardNumber(value);
    } else if (e.target.name === "expiry") {
      value = formatExpiry(value);
    }
    setCard({ ...card, [e.target.name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const plainCardNumber = card.cardNumber.replace(/\s/g, "");

    // if (!isValidCardNumber(plainCardNumber)) {
    //   toast.error("Invalid card number", { theme: "dark" });
    //   return;
    // }

    if (!isValidExpiry(card.expiry)) {
      toast.error("Invalid expiry date (MM/YY)", { theme: "dark" });
      return;
    }

    if (!isValidCVV(card.cvv)) {
      toast.error("Invalid CVV", { theme: "dark" });
      return;
    }

    try {
      setLoading(true);
      const payload = {
        cardNumber: plainCardNumber,
        expiry: card.expiry,
        cardHolder: card.cardHolder,
        brand: card.brand || "Unknown",
      };

      const res = await API.post("/cards/add", payload);
      console.log(res.data);

      toast.success("Card added successfully!", { theme: "dark" });
      setTimeout(() => navigate("/customer/dashboard"), 1500);
    } catch (err) {
      console.error("Failed to add card:", err);
      toast.error("Failed to add card. Please try again.", { theme: "dark" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      <motion.div
        className="flex items-center justify-center p-4 md:p-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="bg-bg-secondary shadow-custom-dark rounded-2xl p-6 md:p-8 w-full max-w-lg border border-border-dark animate-fade-in">
          <h2 className="text-3xl font-bold text-accent-blue text-center mb-6">
            Add New Card
          </h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="cardHolder"
                className="block text-sm text-text-secondary mb-2 font-medium"
              >
                Cardholder Name
              </label>
              <input
                type="text"
                id="cardHolder"
                name="cardHolder"
                value={card.cardHolder}
                onChange={handleChange}
                required
                placeholder="John Doe"
                className="w-full p-3 bg-bg-primary border border-border-dark rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all duration-200"
              />
            </div>
            <div>
              <label
                htmlFor="cardNumber"
                className="block text-sm text-text-secondary mb-2 font-medium"
              >
                Card Number
              </label>
              <input
                type="text"
                id="cardNumber"
                name="cardNumber"
                maxLength={19}
                value={card.cardNumber}
                onChange={handleChange}
                required
                placeholder="1234 5678 9012 3456"
                className="w-full p-3 bg-bg-primary border border-border-dark rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all duration-200"
              />
            </div>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <div className="flex-1">
                <label
                  htmlFor="expiry"
                  className="block text-sm text-text-secondary mb-2 font-medium"
                >
                  Expiry (MM/YY)
                </label>
                <input
                  type="text"
                  id="expiry"
                  name="expiry"
                  maxLength={5}
                  value={card.expiry}
                  onChange={handleChange}
                  required
                  placeholder="MM/YY"
                  className="w-full p-3 bg-bg-primary border border-border-dark rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all duration-200"
                />
              </div>
              <div className="flex-1">
                <label
                  htmlFor="cvv"
                  className="block text-sm text-text-secondary mb-2 font-medium"
                >
                  CVV
                </label>
                <input
                  type="password"
                  id="cvv"
                  name="cvv"
                  maxLength={3}
                  value={card.cvv}
                  onChange={handleChange}
                  required
                  placeholder="123"
                  className="w-full p-3 bg-bg-primary border border-border-dark rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all duration-200"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-lg font-semibold text-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-blue focus:ring-offset-2 focus:ring-offset-bg-secondary
                ${
                  loading
                    ? "bg-opacity-60 bg-accent-blue text-white cursor-not-allowed"
                    : "bg-accent-blue text-white hover:bg-opacity-80 shadow-md hover:shadow-lg"
                }`}
            >
              {loading ? "Saving..." : "Save Card"}
            </button>
          </form>
          <div className="text-center mt-6">
            <Link
              to="/customer/dashboard"
              className="text-text-secondary hover:text-accent-blue transition-colors duration-200"
            >
              ← Back to Dashboard
            </Link>
          </div>
        </div>
      </motion.div>
      <ToastContainer position="bottom-right" />
    </div>
  );
};

export default AddCardPage;
