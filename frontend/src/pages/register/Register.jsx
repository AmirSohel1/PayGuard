import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../../services/authService"; // Service to call backend
import { useAuth } from "../../context/AuthContext";
import { toast, ToastContainer } from "react-toastify";
import { motion } from "framer-motion";

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth(); // Custom context hook
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "customer",
  });

  const [loading, setLoading] = useState(false); // ✅ Loading state

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      return toast.error("Enter a valid email address.", { theme: "dark" });
    }

    if (formData.password.length < 6) {
      return toast.error("Password must be at least 6 characters long.", {
        theme: "dark",
      });
    }

    setLoading(true);
    try {
      const res = await registerUser(formData);
      login(res.token, res.user);
      toast.success("Registration successful! Redirecting...", {
        theme: "dark",
      });

      setTimeout(() => {
        navigate(`/${res.user.role}/dashboard`);
      }, 1000);
    } catch (error) {
      console.error("Registration error:", error.response?.data || error);
      toast.error(
        error.response?.data?.message ||
          "Registration failed. Please try again.",
        { theme: "dark" }
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center p-4">
      <motion.div
        className="bg-bg-secondary p-8 rounded-2xl shadow-custom-dark w-full max-w-md border border-border-dark"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <h2 className="text-3xl font-extrabold text-accent-blue text-center mb-8">
          Register on PayGuard
        </h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="name"
              className="block text-sm text-text-secondary mb-2 font-medium"
            >
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Full Name"
              className="w-full p-3 bg-bg-primary border border-border-dark rounded-lg text-text-primary placeholder-text-secondary
                         focus:outline-none focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all duration-200"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm text-text-secondary mb-2 font-medium"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full p-3 bg-bg-primary border border-border-dark rounded-lg text-text-primary placeholder-text-secondary
                         focus:outline-none focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all duration-200"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm text-text-secondary mb-2 font-medium"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              required
              value={formData.password}
              onChange={handleChange}
              placeholder="Strong password"
              className="w-full p-3 bg-bg-primary border border-border-dark rounded-lg text-text-primary placeholder-text-secondary
                         focus:outline-none focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all duration-200"
            />
          </div>

          <div className="pt-2">
            <label className="block text-sm text-text-secondary mb-2 font-medium">
              Register as
            </label>
            <div className="flex space-x-6">
              <label className="flex items-center cursor-pointer group">
                <input
                  type="radio"
                  name="role"
                  value="customer"
                  checked={formData.role === "customer"}
                  onChange={handleChange}
                  className="hidden"
                />
                <span
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-2 transition-all duration-200
                    ${
                      formData.role === "customer"
                        ? "border-accent-blue bg-accent-blue"
                        : "border-border-dark group-hover:border-accent-blue"
                    }`}
                >
                  {formData.role === "customer" && (
                    <span className="w-2.5 h-2.5 rounded-full bg-white"></span>
                  )}
                </span>
                <span className="text-text-primary text-lg group-hover:text-accent-blue transition-colors duration-200">
                  Customer
                </span>
              </label>

              <label className="flex items-center cursor-pointer group">
                <input
                  type="radio"
                  name="role"
                  value="merchant"
                  checked={formData.role === "merchant"}
                  onChange={handleChange}
                  className="hidden"
                />
                <span
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-2 transition-all duration-200
                    ${
                      formData.role === "merchant"
                        ? "border-accent-blue bg-accent-blue"
                        : "border-border-dark group-hover:border-accent-blue"
                    }`}
                >
                  {formData.role === "merchant" && (
                    <span className="w-2.5 h-2.5 rounded-full bg-white"></span>
                  )}
                </span>
                <span className="text-text-primary text-lg group-hover:text-accent-blue transition-colors duration-200">
                  Merchant
                </span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-accent-blue text-white py-3 rounded-lg hover:bg-opacity-80 transition-all duration-300 font-semibold text-lg
                       shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-accent-blue focus:ring-offset-2 focus:ring-offset-bg-secondary"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="text-center text-text-secondary text-sm mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-accent-blue hover:underline hover:text-opacity-80 transition-colors duration-200"
          >
            Login here
          </Link>
        </p>

        <ToastContainer position="bottom-right" />
      </motion.div>
    </div>
  );
};

export default Register;
