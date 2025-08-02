import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "../../services/axios"; // Your pre-configured Axios instance
import { useAuth } from "../../context/AuthContext";
import { toast, ToastContainer } from "react-toastify";
import { motion } from "framer-motion";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await axios.post("/auth/login", { email, password });

      localStorage.setItem("token", data.token);
      login(data);

      toast.success(
        `Welcome ${data.role === "merchant" ? "Merchant" : "Customer"}!`,
        { theme: "dark" }
      );

      setTimeout(() => {
        if (data.role === "merchant") {
          navigate("/merchant/dashboard");
        } else {
          navigate("/customer/dashboard");
        }
      }, 1000);
    } catch (err) {
      console.error("Login error:", err);
      toast.error("Invalid email or password. Please try again.", {
        theme: "dark",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center p-4">
      <motion.form
        onSubmit={handleLogin}
        className="bg-bg-secondary p-8 rounded-2xl shadow-custom-dark w-full max-w-md border border-border-dark"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <h2 className="text-3xl font-extrabold text-accent-blue text-center mb-8">
          PayGuard Login
        </h2>

        <div className="mb-5">
          <label htmlFor="email" className="sr-only">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            placeholder="Email Address"
            className="w-full p-3 bg-bg-primary border border-border-dark rounded-lg text-text-primary placeholder-text-secondary
                       focus:outline-none focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all duration-200"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="mb-6">
          <label htmlFor="password" className="sr-only">
            Password
          </label>
          <input
            type="password"
            id="password"
            placeholder="Password"
            className="w-full p-3 bg-bg-primary border border-border-dark rounded-lg text-text-primary placeholder-text-secondary
                       focus:outline-none focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all duration-200"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 rounded-lg font-semibold text-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-blue focus:ring-offset-2 focus:ring-offset-bg-secondary
            ${
              loading
                ? "bg-accent-blue bg-opacity-60 text-white cursor-not-allowed"
                : "bg-accent-blue text-white hover:bg-opacity-80 shadow-md hover:shadow-lg"
            }`}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-center text-text-secondary text-sm mt-6">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-accent-blue hover:underline hover:text-opacity-80 transition-colors duration-200"
          >
            Register
          </Link>
        </p>

        <ToastContainer position="bottom-right" />
      </motion.form>
    </div>
  );
};

export default LoginPage;
