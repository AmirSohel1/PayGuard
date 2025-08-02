import React from "react";
import PropTypes from "prop-types";
import { motion } from "framer-motion";
import {
  MdCheckCircleOutline,
  MdErrorOutline,
  MdInfoOutline,
} from "react-icons/md";

const Alert = ({ type = "info", message = "Something happened!" }) => {
  let bgColorClass = "bg-bg-secondary";
  let textColorClass = "text-text-primary";
  let borderColorClass = "border-border-dark";
  let IconComponent = MdInfoOutline;

  switch (type) {
    case "success":
      textColorClass = "text-success";
      borderColorClass = "border-success";
      IconComponent = MdCheckCircleOutline;
      break;
    case "error":
      textColorClass = "text-error";
      borderColorClass = "border-error";
      IconComponent = MdErrorOutline;
      break;
    case "info":
      textColorClass = "text-accent-blue";
      borderColorClass = "border-accent-blue";
      IconComponent = MdInfoOutline;
      break;
    default:
      break;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`p-4 rounded-xl shadow-custom-dark flex items-center space-x-3
                  ${bgColorClass} ${textColorClass} border ${borderColorClass}`}
    >
      <IconComponent size={24} className={`${textColorClass}`} />
      <p className="flex-1 text-lg font-medium">{message}</p>
    </motion.div>
  );
};

Alert.propTypes = {
  type: PropTypes.oneOf(["success", "error", "info"]),
  message: PropTypes.string.isRequired,
};

export default Alert;
