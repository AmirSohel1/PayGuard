import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

// Pages
import LoginPage from "./pages/login/LoginPage";
import Register from "./pages/register/Register";
import CustomerDashboard from "./pages/customer/CustomerDashboard";
import MerchantDashboard from "./pages/merchant/MerchantDashboard";
import MakePaymentPage from "./pages/payment/MakePaymentPage";
import AddCardPage from "./pages/customer/AddCardPage";
import TransactionHistoryPage from "./pages/transactions/TransactionHistoryPage";
import NotFound from "./components/NotFound";

// Layouts & Components
import ProtectiveLayout from "./components/ProtectedLayout";
import Footer from "./components/Footer";
import ProtectedRoute from "./routes/ProtectedRoute";

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <div className="flex flex-col min-h-screen justify-between">
          <div className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Navigate to="/login" />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<Register />} />

              {/* Protected Routes */}
              <Route
                element={
                  <ProtectedRoute>
                    <ProtectiveLayout />
                  </ProtectedRoute>
                }
              >
                {/* Customer Routes */}
                <Route
                  path="/customer/dashboard"
                  element={
                    <ProtectedRoute allowedRole="customer">
                      <CustomerDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/add-card"
                  element={
                    <ProtectedRoute allowedRole="customer">
                      <AddCardPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/payment"
                  element={
                    <ProtectedRoute allowedRole="customer">
                      <MakePaymentPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/transactions"
                  element={
                    <ProtectedRoute allowedRole="customer">
                      <TransactionHistoryPage />
                    </ProtectedRoute>
                  }
                />

                {/* Merchant Route */}
                <Route
                  path="/merchant/dashboard"
                  element={
                    <ProtectedRoute allowedRole="merchant">
                      <MerchantDashboard />
                    </ProtectedRoute>
                  }
                />
              </Route>

              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </AuthProvider>
    </Router>
  );
};

export default App;
