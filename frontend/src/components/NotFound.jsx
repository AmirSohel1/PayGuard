import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { MdOutlineBrokenImage } from "react-icons/md";
import { useAuth } from "../context/AuthContext";

const NotFound = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleRedirect = () => {
    if (user?.role === "merchant") {
      navigate("/merchant/dashboard");
    } else if (user?.role === "customer") {
      navigate("/customer/dashboard");
    } else {
      navigate("/login");
    }
  };

  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center bg-bg-primary p-6 text-center text-text-primary"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <MdOutlineBrokenImage className="w-40 h-40 text-accent-blue mb-6 animate-pulse-subtle" />

      <h1 className="text-5xl font-extrabold text-accent-blue mb-4">
        404 - Page Not Found
      </h1>
      <p className="text-xl text-text-secondary mb-8 max-w-lg">
        Oops! The page you're looking for doesn't exist or has been moved.
        Please check the URL or head back to your dashboard.
      </p>

      <button
        onClick={handleRedirect}
        className="bg-accent-blue text-white px-8 py-3 rounded-lg hover:bg-opacity-80 transition-all duration-300 font-semibold text-lg
                   shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-accent-blue focus:ring-offset-2 focus:ring-offset-bg-primary"
      >
        Go to Dashboard
      </button>
    </motion.div>
  );
};

export default NotFound;
