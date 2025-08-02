import React, { useState, useRef, useEffect } from "react";

const OTPInput = ({ onVerify, length = 6, isVerifying = false }) => {
  const [otp, setOtp] = useState(new Array(length).fill(""));
  const inputRefs = useRef([]);

  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleChange = (element, index) => {
    const value = element.value.replace(/[^0-9]/g, "");
    const newOtp = [...otp];

    if (value.length > 1) {
      for (let i = 0; i < value.length && index + i < length; i++) {
        newOtp[index + i] = value[i];
      }
      setOtp(newOtp);
      const nextIndex = Math.min(index + value.length, length - 1);
      inputRefs.current[nextIndex]?.focus();
      return;
    }

    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalOtp = otp.join("");
    if (finalOtp.length === length) {
      onVerify(finalOtp);
    } else {
      alert("Please enter the complete OTP.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col space-y-6">
      <label
        htmlFor="otp-input-0"
        className="text-xl font-semibold text-text-primary text-center mb-4"
      >
        Enter OTP
      </label>

      <div className="flex justify-center space-x-3 sm:space-x-4">
        {otp.map((digit, index) => (
          <input
            key={index}
            id={`otp-input-${index}`}
            type="text"
            inputMode="numeric"
            aria-label={`OTP digit ${index + 1}`}
            maxLength="1"
            value={digit}
            onChange={(e) => handleChange(e.target, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            ref={(el) => (inputRefs.current[index] = el)}
            disabled={isVerifying}
            className="w-10 h-12 sm:w-12 sm:h-14 border-2 border-border-dark bg-bg-primary rounded-lg text-center font-bold text-2xl sm:text-3xl text-text-primary
                       focus:outline-none focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all duration-200 disabled:opacity-50"
          />
        ))}
      </div>

      <button
        type="submit"
        disabled={isVerifying}
        className="w-full bg-accent-blue text-white py-3 rounded-lg hover:bg-opacity-80 transition-all duration-300 font-semibold text-lg
                   shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-accent-blue focus:ring-offset-2 focus:ring-offset-bg-secondary mt-6
                   disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isVerifying ? "Verifying..." : "Verify"}
      </button>
    </form>
  );
};

export default OTPInput;
