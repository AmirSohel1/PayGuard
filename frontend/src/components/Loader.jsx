import React from "react";
import PropTypes from "prop-types";

const Loader = ({ size = 48, label = "Loading...", className = "" }) => {
  const spinnerStyle = {
    height: `${size}px`,
    width: `${size}px`,
    borderWidth: `${Math.max(2, size * 0.08)}px`,
  };

  return (
    <div
      className={`flex flex-col items-center justify-center w-full min-h-[200px] bg-bg-primary text-text-primary ${className}`}
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <div
        style={spinnerStyle}
        className="animate-spin rounded-full border-solid border-border-dark border-t-accent-blue"
      ></div>
      {label && <p className="mt-3 text-sm text-text-secondary">{label}</p>}
    </div>
  );
};

Loader.propTypes = {
  size: PropTypes.number,
  label: PropTypes.string,
  className: PropTypes.string,
};

export default Loader;
