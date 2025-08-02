import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FaWallet } from "react-icons/fa";

const NavLinkItem = ({ to, label }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link
      to={to}
      className={`text-text-secondary hover:text-accent-blue font-medium transition-colors duration-200 ${
        isActive ? "text-accent-blue" : ""
      }`}
    >
      {label}
    </Link>
  );
};

const Navbar = () => {
  const { user, logout } = useAuth();

  if (!user) return null;

  const isCustomer = user.role === "customer";
  const isMerchant = user.role === "merchant";
  const firstLetter = user.name?.charAt(0)?.toUpperCase() || "U";

  return (
    <nav className="bg-bg-secondary shadow-custom-dark px-4 md:px-6 py-3 md:py-4 flex justify-between items-center">
      {/* Logo + Brand */}
      <div className="flex items-center space-x-2">
        <FaWallet className="text-accent-blue text-xl" />
        <span className="text-xl font-extrabold text-accent-blue tracking-wide">
          PayGuard
        </span>
      </div>

      {/* Navigation + User Info */}
      <div className="flex items-center space-x-6">
        {isCustomer && (
          <>
            <NavLinkItem to="/customer/dashboard" label="Dashboard" />
            <NavLinkItem to="/add-card" label="Add Card" />
            <NavLinkItem to="/payment" label="Make Payment" />
          </>
        )}

        {isMerchant && (
          <NavLinkItem to="/merchant/dashboard" label="Dashboard" />
        )}

        {/* User Info + Logout */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div
              className="w-9 h-9 rounded-full bg-accent-blue text-white flex items-center justify-center font-semibold"
              title={user.name}
            >
              {firstLetter}
            </div>
            <span className="text-sm text-text-primary truncate max-w-[120px]">
              {user.name || "User"}
            </span>
          </div>

          <button
            onClick={logout}
            className="bg-error hover:bg-opacity-80 text-white px-3 py-1.5 rounded text-sm transition-colors duration-200"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
