import React from "react";
import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { FaCcVisa, FaCcMastercard, FaCcAmex } from "react-icons/fa";

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const getCardIcon = (brand = "") => {
  switch (brand.toLowerCase()) {
    case "visa":
      return <FaCcVisa size={30} className="text-white" />;
    case "mastercard":
      return <FaCcMastercard size={30} className="text-white" />;
    case "amex":
      return <FaCcAmex size={30} className="text-white" />;
    default:
      return null;
  }
};

const CardView = ({
  maskedNumber = "**** **** **** 1234",
  brand = "Visa",
  expiry = "MM/YY",
  index = 0,
}) => {
  return (
    <motion.div
      className="relative bg-gradient-to-br from-bg-secondary to-gray-800 text-text-primary p-6 rounded-2xl shadow-custom-dark
                 hover:shadow-xl transition-all duration-300 ease-in-out transform hover:scale-[1.02] cursor-pointer
                 border border-border-dark overflow-hidden"
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={cardVariants}
    >
      <div className="absolute inset-0 bg-white opacity-[0.03] rounded-2xl pointer-events-none"></div>

      <div className="flex justify-between items-start mb-4">
        <div className="text-sm font-medium text-text-secondary capitalize">
          {brand}
        </div>
        {getCardIcon(brand)}
      </div>

      <div className="text-2xl md:text-3xl font-bold tracking-wider my-4 text-white">
        {maskedNumber}
      </div>

      <div className="flex justify-between items-center text-sm">
        <div className="text-text-secondary">Valid Thru</div>
        <div className="text-white font-semibold">{expiry}</div>
      </div>
    </motion.div>
  );
};

CardView.propTypes = {
  maskedNumber: PropTypes.string.isRequired,
  brand: PropTypes.string.isRequired,
  expiry: PropTypes.string.isRequired,
  index: PropTypes.number,
};

export default CardView;
