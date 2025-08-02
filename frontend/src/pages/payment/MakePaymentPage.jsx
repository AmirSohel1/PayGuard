import React, { useState, useEffect } from "react";
import OTPInput from "../../components/OTPInput";
import { motion, AnimatePresence } from "framer-motion";
import { toast, ToastContainer } from "react-toastify";
import api from "../../utils/api"; // Axios instance
import { getAllMerchant } from "../../services/transactionService";

const MakePaymentPage = () => {
  const [method, setMethod] = useState("card");
  const [step, setStep] = useState("payment");
  const [transactionId, setTransactionId] = useState(null);
  const [processing, setProcessing] = useState(false);

  const [details, setDetails] = useState({
    cardNumber: "",
    expiry: "",
    cvv: "",
    upiId: "",
    amount: "",
    merchantId: "",
  });

  const [merchants, setMerchants] = useState([]);

  useEffect(() => {
    const loadMerchant = async () => {
      try {
        const res = await getAllMerchant();
        setMerchants(res);
      } catch (err) {
        console.error("Error loading merchants", err);
      }
    };
    loadMerchant();
  }, []);

  // Clear card/upi fields when method changes
  useEffect(() => {
    setDetails((prev) => ({
      ...prev,
      cardNumber: "",
      expiry: "",
      cvv: "",
      upiId: "",
    }));
  }, [method]);

  const formatCardNumber = (value) => {
    const cleaned = value.replace(/\s/g, "");
    return cleaned.match(/.{1,4}/g)?.join(" ") || "";
  };

  const formatExpiry = (value) => {
    const cleaned = value.replace(/\D/g, "");
    return cleaned.length > 2
      ? `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}`
      : cleaned;
  };

  const handleChange = (e) => {
    let { name, value } = e.target;

    if (name === "cardNumber") value = formatCardNumber(value);
    if (name === "expiry") value = formatExpiry(value);

    setDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    if (processing) return;
    setProcessing(true);
    if (!details.amount || parseFloat(details.amount) <= 0)
      return toast.error("Please enter a valid amount.", { theme: "dark" });

    if (!details.merchantId)
      return toast.error("Please select a merchant.", { theme: "dark" });

    try {
      const payload = {
        merchantId: details.merchantId,
        amount: details.amount,
        method,
        cardToken: method === "card" ? "mock-token" : undefined,
        upiId: method === "upi" ? details.upiId : undefined,
      };

      const res = await api.post("/transactions/initiate", payload);

      if (res.data?.transactionId) {
        setTransactionId(res.data.transactionId);
        toast.success("OTP sent to your email.", { theme: "dark" });
        setStep("otp");
      } else {
        toast.error("Transaction initiation failed.", { theme: "dark" });
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Something went wrong", {
        theme: "dark",
      });
    } finally {
      setProcessing(false); // ✅ restore after complete
    }
  };

  const verifyOtp = async (otp) => {
    if (!transactionId)
      return toast.error("Transaction ID missing.", { theme: "dark" });

    try {
      const res = await api.post("/transactions/verify", {
        transactionId,
        otp,
      });

      if (res.data?.message === "Payment successful") {
        toast.success("Payment successful!", { theme: "dark" });
        setTimeout(() => {
          window.location.href = "/customer/dashboard";
        }, 1500);
      } else {
        toast.error(res.data.message || "Invalid OTP", { theme: "dark" });
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "OTP verification failed", {
        theme: "dark",
      });
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      <div className="container mx-auto p-4 md:p-8 space-y-8 animate-fade-in-up">
        <h1 className="text-4xl font-extrabold text-accent-blue mb-8 text-center sm:text-left">
          Make a Payment
        </h1>

        <AnimatePresence mode="wait">
          {step === "payment" && (
            <motion.form
              key="paymentForm"
              onSubmit={handlePayment}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.4 }}
              className="bg-bg-secondary max-w-xl mx-auto p-6 md:p-8 rounded-2xl shadow-custom-dark space-y-6 border border-border-dark"
            >
              {/* Merchant Select */}
              <div className="space-y-2">
                <label htmlFor="merchant" className="block text-sm font-medium">
                  Select Merchant
                </label>
                <select
                  id="merchant"
                  name="merchantId"
                  value={details.merchantId}
                  onChange={(e) =>
                    setDetails({ ...details, merchantId: e.target.value })
                  }
                  className="w-full p-3 rounded-lg bg-bg-primary border border-border-dark text-text-dark"
                  required
                >
                  <option value="">-- Choose Merchant --</option>
                  {merchants.map((merchant) => (
                    <option
                      className="font-black bg-blue-950"
                      key={merchant.merchantId}
                      value={merchant.merchantId}
                    >
                      {merchant.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Amount */}
              <div>
                <label htmlFor="amount" className="text-sm block mb-2">
                  Amount (₹)
                </label>
                <input
                  type="number"
                  id="amount"
                  name="amount"
                  placeholder="500"
                  className="w-full p-3 rounded-lg bg-bg-primary border border-border-dark text-text-primary"
                  value={details.amount}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Method Toggle */}
              <div className="flex justify-center gap-4">
                {["card", "upi"].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMethod(m)}
                    className={`px-6 py-2 rounded-md font-medium ${
                      method === m
                        ? "bg-accent-blue text-white"
                        : "bg-bg-primary border border-border-dark text-text-secondary"
                    }`}
                  >
                    {m.toUpperCase()}
                  </button>
                ))}
              </div>

              {/* Card Fields */}
              {method === "card" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-4"
                >
                  <input
                    type="text"
                    name="cardNumber"
                    placeholder="Card Number"
                    maxLength={19}
                    value={details.cardNumber}
                    onChange={handleChange}
                    className="w-full p-3 rounded-lg bg-bg-primary border border-border-dark text-text-primary"
                    required
                  />
                  <div className="flex gap-4">
                    <input
                      type="text"
                      name="expiry"
                      placeholder="MM/YY"
                      maxLength={5}
                      value={details.expiry}
                      onChange={handleChange}
                      className="w-1/2 p-3 rounded-lg bg-bg-primary border border-border-dark text-text-primary"
                      required
                    />
                    <input
                      type="password"
                      name="cvv"
                      placeholder="CVV"
                      maxLength={3}
                      value={details.cvv}
                      onChange={handleChange}
                      className="w-1/2 p-3 rounded-lg bg-bg-primary border border-border-dark text-text-primary"
                      required
                    />
                  </div>
                </motion.div>
              )}

              {/* UPI Field */}
              {method === "upi" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-4"
                >
                  <input
                    type="text"
                    name="upiId"
                    placeholder="example@upi"
                    value={details.upiId}
                    onChange={handleChange}
                    className="w-full p-3 rounded-lg bg-bg-primary border border-border-dark text-text-primary"
                    required
                  />
                </motion.div>
              )}

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-accent-blue text-white py-3 rounded-lg hover:bg-opacity-80 font-semibold transition-all"
              >
                Proceed to OTP
              </button>
            </motion.form>
          )}

          {/* OTP Page */}
          {step === "otp" && (
            <motion.div
              key="otpForm"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="max-w-md mx-auto bg-bg-secondary p-6 md:p-8 rounded-2xl shadow-custom-dark border border-border-dark text-center"
            >
              <h2 className="text-2xl font-semibold mb-4">Enter OTP</h2>
              <OTPInput onVerify={verifyOtp} length={6} />
              <button
                type="button"
                onClick={() => setStep("payment")}
                className="mt-6 text-text-secondary hover:text-accent-blue"
              >
                ← Back to payment details
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <ToastContainer position="bottom-right" />
    </div>
  );
};

export default MakePaymentPage;
