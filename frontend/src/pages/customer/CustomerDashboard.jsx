import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MdOutlineAddCard, MdPayment } from "react-icons/md";
import CardView from "../../components/CardView";
import TransactionTable from "../../components/TransactionTable";
import Loader from "../../components/Loader";
import Alert from "../../components/Alert";
import { useAuth } from "../../context/AuthContext";
import axios from "axios";
import { getCards } from "../../services/cardService";
import { getTransactions } from "../../services/transactionService";
const CustomerDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // const [card, setCard] = useState({
  //     cardNumber: "",
  //     expiry: "",
  //     cvv: "",
  //     cardHolder: "",
  //     brand: "",
  //   });
  const [cards, setCards] = useState([]);

  // Redirect merchant to their dashboard
  useEffect(() => {
    if (user?.role !== "customer") {
      navigate(`/${user?.role}/dashboard`);
    }
  }, [user, navigate]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const cardRes = await getCards();
        // console.log(cardRes);

        const normalizedCards = Array.isArray(cardRes)
          ? cardRes.map((card) => ({
              id: card._id,
              maskedNumber: card.maskedNumber,
              expiry: card.expiry,
              brand: card.brand,
              cardHolder: card.cardHolder,
            }))
          : [];
        setCards(normalizedCards);
      } catch (err) {
        console.error("Dashboard fetch error:", err);
        setError("Failed to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <Loader />;
  if (error) return <Alert type="error" message={error} />;

  return (
    <main className="min-h-screen bg-bg-primary text-text-primary">
      <div className="container mx-auto p-4 md:p-8 space-y-8 animate-fade-in-up">
        <h1 className="text-4xl font-extrabold text-accent-blue mb-8 text-center sm:text-left">
          Customer Dashboard
        </h1>

        {/* Quick Payment */}
        <section className="animate-slide-in-right">
          <div className="bg-bg-secondary p-6 rounded-2xl shadow-custom-dark flex flex-col sm:flex-row items-center justify-between gap-4 transition-transform duration-300 hover:scale-[1.01]">
            <div>
              <h2 className="text-2xl font-semibold mb-1">Make a Payment</h2>
              <p className="text-text-secondary">
                Securely send money using your cards or UPI.
              </p>
            </div>
            <Link
              to="/payment"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-lg bg-accent-blue px-6 py-3 font-medium text-white shadow-lg transition-all duration-300 ease-out hover:scale-105 hover:shadow-xl"
            >
              <span className="relative z-10 flex items-center gap-2">
                <MdPayment size={24} /> Pay Now
              </span>
            </Link>
          </div>
        </section>

        {/* Saved Cards */}
        <section className="animate-fade-in">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold">Your Cards</h2>
            <Link
              to="/add-card"
              className="inline-flex items-center space-x-2 text-accent-blue hover:underline transition"
            >
              <MdOutlineAddCard size={20} />
              <span>Add New Card</span>
            </Link>
          </div>
          {Array.isArray(cards) && cards.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {cards.map((card, idx) => (
                <CardView key={card.id} {...card} index={idx} />
              ))}
            </div>
          ) : (
            <Alert type="info" message="No cards added yet." />
          )}
        </section>

        {/* Transactions */}
        <section className="animate-fade-in-up-delay">
          <h2 className="text-2xl font-semibold mb-4">Recent Transactions</h2>
          {/* {transactions.length ? (
            <TransactionTable transactions={transactions.slice(0, 5)} />
          ) : (
            <Alert type="info" message="No transactions found." />
          )} */}
          <TransactionTable />
        </section>
      </div>
    </main>
  );
};

export default CustomerDashboard;
