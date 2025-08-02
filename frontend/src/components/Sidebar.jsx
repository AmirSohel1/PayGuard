import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  MdOutlineDashboard,
  MdCreditCard,
  MdPayment,
  MdOutlineReceiptLong,
  MdHelpOutline,
  MdSettings,
} from "react-icons/md";

const Sidebar = () => {
  const location = useLocation();
  const { user } = useAuth();

  const isActive = (path) => location.pathname === path;

  if (!user) return null;

  const isCustomer = user.role === "customer";
  const isMerchant = user.role === "merchant";

  return (
    <aside className="hidden md:block w-64 bg-bg-secondary shadow-custom-dark min-h-screen p-6 rounded-2xl animate-fade-in-left">
      <h2 className="text-2xl font-bold text-accent-blue mb-6">Menu</h2>
      <ul className="space-y-4 text-text-primary">
        {/* Common Dashboard Link */}
        <li>
          <Link
            to={isCustomer ? "/customer/dashboard" : "/merchant/dashboard"}
            className={`flex items-center space-x-3 p-3 rounded-lg font-medium transition-colors duration-200 ${
              isActive(
                isCustomer ? "/customer/dashboard" : "/merchant/dashboard"
              )
                ? "bg-accent-blue text-white shadow-md"
                : "hover:bg-bg-primary hover:text-accent-blue"
            }`}
          >
            <MdOutlineDashboard size={20} />
            <span>Dashboard</span>
          </Link>
        </li>

        {/* Customer-specific links */}
        {isCustomer && (
          <>
            <li>
              <Link
                to="/add-card"
                className={`flex items-center space-x-3 p-3 rounded-lg font-medium transition-colors duration-200 ${
                  isActive("/add-card")
                    ? "bg-accent-blue text-white shadow-md"
                    : "hover:bg-bg-primary hover:text-accent-blue"
                }`}
              >
                <MdCreditCard size={20} />
                <span>Add Card</span>
              </Link>
            </li>
            <li>
              <Link
                to="/payment"
                className={`flex items-center space-x-3 p-3 rounded-lg font-medium transition-colors duration-200 ${
                  isActive("/payment")
                    ? "bg-accent-blue text-white shadow-md"
                    : "hover:bg-bg-primary hover:text-accent-blue"
                }`}
              >
                <MdPayment size={20} />
                <span>Make Payment</span>
              </Link>
            </li>
          </>
        )}

        {/* Merchant-specific links */}
        {isMerchant && (
          <li>
            <Link
              to="/transactions"
              className={`flex items-center space-x-3 p-3 rounded-lg font-medium transition-colors duration-200 ${
                isActive("/transactions")
                  ? "bg-accent-blue text-white shadow-md"
                  : "hover:bg-bg-primary hover:text-accent-blue"
              }`}
            >
              <MdOutlineReceiptLong size={20} />
              <span>Transactions</span>
            </Link>
          </li>
        )}

        {/* Optional: Common links */}
        <li className="pt-4 border-t border-border-dark mt-4">
          <Link
            to="/settings"
            className={`flex items-center space-x-3 p-3 rounded-lg font-medium transition-colors duration-200 ${
              isActive("/settings")
                ? "bg-accent-blue text-white shadow-md"
                : "hover:bg-bg-primary hover:text-accent-blue"
            }`}
          >
            <MdSettings size={20} />
            <span>Settings</span>
          </Link>
        </li>
        <li>
          <Link
            to="/help"
            className={`flex items-center space-x-3 p-3 rounded-lg font-medium transition-colors duration-200 ${
              isActive("/help")
                ? "bg-accent-blue text-white shadow-md"
                : "hover:bg-bg-primary hover:text-accent-blue"
            }`}
          >
            <MdHelpOutline size={20} />
            <span>Help</span>
          </Link>
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
