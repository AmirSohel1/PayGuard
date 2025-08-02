import React from "react";
import PropTypes from "prop-types";

const InputField = ({
  label,
  type = "text",
  value,
  onChange,
  placeholder = "",
  name,
  required = false,
  maxLength,
  className = "",
  autoComplete = "off",
  disabled = false,
  error = "", // New optional error message
}) => {
  const inputId = name || label.replace(/\s+/g, "-").toLowerCase();
  const describedBy = error ? `${inputId}-error` : undefined;

  return (
    <div className="flex flex-col mb-5">
      <label
        htmlFor={inputId}
        className="block text-sm text-text-secondary mb-2 font-medium"
      >
        {label}
      </label>
      <input
        type={type}
        id={inputId}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        maxLength={maxLength}
        autoComplete={autoComplete}
        disabled={disabled}
        aria-invalid={!!error}
        aria-describedby={describedBy}
        className={`w-full p-3 bg-bg-primary border rounded-lg text-text-primary placeholder-text-secondary 
                    focus:outline-none focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all duration-200 
                    ${
                      error ? "border-red-500" : "border-border-dark"
                    } ${className}`}
      />
      {error && (
        <p id={describedBy} className="text-sm text-red-500 mt-1">
          {error}
        </p>
      )}
    </div>
  );
};

InputField.propTypes = {
  label: PropTypes.string.isRequired,
  type: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  name: PropTypes.string,
  required: PropTypes.bool,
  maxLength: PropTypes.number,
  className: PropTypes.string,
  autoComplete: PropTypes.string,
  disabled: PropTypes.bool,
  error: PropTypes.string,
};

export default InputField;
