
import Analytics from "./components/Analytics";

import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Wallet,
  ArrowLeftRight,
  ChartNoAxesCombined,
  Settings,
  Bell,
  Search,
  Plus,
  TrendingUp,
  TrendingDown,
  IndianRupee,
  Utensils,
  ShoppingBag,
  Car,
  Home,
  GraduationCap,
  Trash2,
} from "lucide-react";

import { getTransactions, addTransaction, deleteTransaction } from "./services/api";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Food");

  useEffect(() => {
    loadTransactions();
  }, []);

  async function loadTransactions() {
    try {
      setError("");
      const data = await getTransactions();
      setTransactions(data);
    } catch (err) {
      setError("Unable to load transactions. Check your Python backend.");
    } finally {
      setLoading(false);
    }
  }

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const balance = income - expenses;

  async function handleAddTransaction(e) {
    e.preventDefault();

    try {
      const newTransaction = await addTransaction({
        title,
        amount: Number(amount),
        category,
        type,
      });

      setTransactions((previous) => [newTransaction, ...previous]);

      setTitle("");
      setAmount("");
      setType("expense");
      setCategory("Food");
      setShowForm(false);
      setError("");
    } catch (err) {
      setError("Unable to save transaction. Please try again.");
    }
  }

  async function handleDelete(id) {
    try {
      await deleteTransaction(id);
      setTransactions((previous) => previous.filter((t) => t.id !== id));
    } catch (err) {
      setError("Unable to delete transaction.");
    }
  }

  const categoryIcons = {
    Food: <Utensils size={19} />,
    Shopping: <ShoppingBag size={19} />,
    Transport: <Car size={19} />,
    Bills: <Home size={19} />,
    Education: <GraduationCap size={19} />,
  };

  return (
    <div className="app">

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"><Wallet /></div>
          <h2>SpendWise</h2>
        </div>

        <p className="menu-title">MENU</p>

        <nav>
          <a className="active"><LayoutDashboard /> Dashboard</a>
          <a><Wallet /> My Wallet</a>
          <a><ArrowLeftRight /> Transactions</a>
          <a><ChartNoAxesCombined /> Analytics</a>
        </nav>

        <div className="sidebar-bottom">
          <a><Settings /> Settings</a>
          <div className="profile">
            <div className="avatar">U</div>
            <div>
              <strong>My Account</strong>
              <small>Personal Finance</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main">

        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Here's your financial overview.</p>
          </div>

          <div className="header-actions">
            <button className="icon-button"><Search /></button>
            <button className="icon-button"><Bell /></button>
            <div className="avatar">U</div>
          </div>
        </header>

        {error && <p className="error-message">{error}</p>}

        <section className="summary-grid">

          <div className="summary-card balance-card">
            <div className="card-top">
              <span>Total Balance</span>
              <Wallet />
            </div>
            <h2>₹{balance.toLocaleString("en-IN")}</h2>
            <p>Your current net balance</p>
          </div>

          <div className="summary-card">
            <div className="card-top">
              <span>Total Income</span>
              <div className="icon-green"><TrendingUp /></div>
            </div>
            <h2>₹{income.toLocaleString("en-IN")}</h2>
            <p className="green-text">Money received</p>
          </div>

          <div className="summary-card">
            <div className="card-top">
              <span>Total Expenses</span>
              <div className="icon-red"><TrendingDown /></div>
            </div>
            <h2>₹{expenses.toLocaleString("en-IN")}</h2>
            <p className="red-text">Money spent</p>
          </div>

        </section>

        <section className="content-grid">

          <div className="panel transactions-panel">
            <div className="panel-heading">
              <div>
                <h3>Recent Transactions</h3>
                <p>Track your latest money activity</p>
              </div>

              <button className="add-button" onClick={() => setShowForm(!showForm)}>
                <Plus size={18} /> Add New
              </button>
            </div>

            {showForm && (
              <form className="expense-form" onSubmit={handleAddTransaction}>
                <input
                  placeholder="Transaction name"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />

                <input
                  type="number"
                  placeholder="Amount in ₹"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  min="0.01"
                  step="0.01"
                  required
                />

                <select value={type} onChange={(e) => setType(e.target.value)}>
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>

                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option>Food</option>
                  <option>Shopping</option>
                  <option>Transport</option>
                  <option>Bills</option>
                  <option>Education</option>
                </select>

                <button className="add-button" type="submit">
                  Save Transaction
                </button>
              </form>
            )}

            {loading ? (
              <p>Loading transactions...</p>
            ) : transactions.length === 0 ? (
              <p>No transactions yet. Add your first transaction!</p>
            ) : (
              <div className="transaction-list">
                {transactions.map((t) => (
                  <div className="transaction" key={t.id}>
                    <div className="transaction-icon">
                      {categoryIcons[t.category] || <IndianRupee />}
                    </div>

                    <div className="transaction-info">
                      <strong>{t.title}</strong>
                      <small>
                        {t.category} • {new Date(t.date).toLocaleDateString("en-IN")}
                      </small>
                    </div>

                    <strong className={t.type === "income" ? "green-text" : "red-text"}>
                      {t.type === "income" ? "+" : "-"}₹{Number(t.amount).toLocaleString("en-IN")}
                    </strong>

                    <button
                      className="icon-button"
                      onClick={() => handleDelete(t.id)}
                      title="Delete transaction"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="panel overview-panel">
            <h3>Expense Overview</h3>
            <p>Your spending distribution</p>

            <div className="expense-total">
              <span>Total Spent</span>
              <h2>₹{expenses.toLocaleString("en-IN")}</h2>
            </div>

            {["Food", "Shopping", "Bills", "Transport", "Education"].map((cat) => {
              const total = transactions
                .filter((t) => t.type === "expense" && t.category === cat)
                .reduce((sum, t) => sum + Number(t.amount), 0);

              const percent = expenses ? (total / expenses) * 100 : 0;

              return (
                <div className="category" key={cat}>
                  <div className="category-label">
                    <span>{cat}</span>
                    <strong>₹{total.toLocaleString("en-IN")}</strong>
                  </div>
                  <div className="progress">
                    <div style={{ width: `${percent}%` }} />
                  </div>
                </div>
              );
            })}
          </div>

        </section>
         <Analytics transactions={transactions} />
        <footer>
          SpendWise © 2026 | Smart Personal Expense Tracker
        </footer>

      </main>
    </div>
  );
}

export default App;
