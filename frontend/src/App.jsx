import React, { useState, useEffect, useMemo } from 'react';
import { 
  fetchExpenses, createExpense, updateExpense, 
  deleteExpense, fetchBudgets, saveBudget 
} from './services/api';
import ExpenseForm from './components/ExpenseForm';
import ExpenseTable from './components/ExpenseTable';
import BudgetManager from './components/BudgetManager';
import VisualCharts from './components/VisualCharts';
import Toast from './components/Toast';
import { 
  Wallet, TrendingUp, Sparkles, DollarSign, 
  Activity, ArrowUpRight, ShieldAlert, CheckCircle2 
} from 'lucide-react';

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [budgets, setBudgets] = useState({});
  const [editingExpense, setEditingExpense] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);

  // Load initial data
  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const [expensesData, budgetsData] = await Promise.all([
          fetchExpenses(),
          fetchBudgets()
        ]);
        setExpenses(expensesData);
        setBudgets(budgetsData);
      } catch (err) {
        console.error(err);
        setError('Could not connect to the backend server. Please check if it is running.');
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Display toast helper
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  // Form submission handler (Add or Edit)
  const handleFormSubmit = async (expenseData) => {
    try {
      if (editingExpense) {
        // Edit flow
        const updated = await updateExpense(editingExpense.id, expenseData);
        setExpenses(prev => prev.map(e => e.id === updated.id ? updated : e));
        showToast('Expense updated successfully!');
        setEditingExpense(null);
      } else {
        // Add flow
        const created = await createExpense(expenseData);
        setExpenses(prev => [created, ...prev]);
        showToast('Expense added successfully!');
      }
    } catch (err) {
      showToast(err.message || 'Operation failed.', 'error');
    }
  };

  // Delete expense handler
  const handleDeleteExpense = async (id) => {
    try {
      await deleteExpense(id);
      setExpenses(prev => prev.filter(e => e.id !== id));
      showToast('Expense deleted successfully!');
      if (editingExpense && editingExpense.id === id) {
        setEditingExpense(null);
      }
    } catch (err) {
      showToast(err.message || 'Failed to delete expense.', 'error');
    }
  };

  // Budget update handler
  const handleBudgetUpdate = async (category, limitAmount) => {
    try {
      const updated = await saveBudget(category, limitAmount);
      setBudgets(prev => ({
        ...prev,
        [updated.category]: updated.limit_amount
      }));
      showToast(`${category} budget updated to ₹${limitAmount.toLocaleString('en-IN')}!`);
    } catch (err) {
      showToast(err.message || 'Failed to set budget.', 'error');
      throw err;
    }
  };

  // --- Dashboard Summary Calculations (Client Side) ---
  const todayStr = new Date().toLocaleDateString('en-CA');
  const currentMonthStr = todayStr.substring(0, 7); // YYYY-MM
  const currentMonthName = new Date().toLocaleString('en-IN', { month: 'long', year: 'numeric' });

  // 1. Total spent this month
  const totalSpentThisMonth = useMemo(() => {
    return expenses
      .filter(exp => exp.date.startsWith(currentMonthStr))
      .reduce((sum, exp) => sum + exp.amount, 0);
  }, [expenses, currentMonthStr]);

  // 2. Highest single expense
  const highestExpense = useMemo(() => {
    if (expenses.length === 0) return null;
    return expenses.reduce((max, exp) => exp.amount > max.amount ? exp : max, expenses[0]);
  }, [expenses]);

  // 3. Global Budget Status
  const globalBudgetData = useMemo(() => {
    const totalBudget = Object.values(budgets).reduce((sum, val) => sum + val, 0);
    const percent = totalBudget > 0 ? Math.round((totalSpentThisMonth / totalBudget) * 100) : 0;
    return {
      limit: totalBudget,
      percent,
      isExceeded: totalSpentThisMonth > totalBudget && totalBudget > 0
    };
  }, [budgets, totalSpentThisMonth]);

  // Currency Formatter
  const formatINR = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2
    }).format(val);
  };

  return (
    <div className="min-h-screen bg-[#070b13] text-slate-100 flex flex-col font-sans antialiased pb-12 selection:bg-indigo-500/30 selection:text-white">
      {/* Background Gradient Orbs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-40 right-1/4 w-[400px] h-[400px] bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 bg-[#070b13]/80 border-b border-slate-900 backdrop-blur-md px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-600/30 flex items-center justify-center">
              <Wallet className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-extrabold text-lg text-white tracking-tight flex items-center gap-1.5">
                MiniExpense<span className="text-indigo-400">Tracker</span>
              </span>
              <span className="text-[10px] text-slate-500 font-semibold block uppercase tracking-widest mt-[-2px]">
                Personal Ledger
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Status Pill */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-950/40 border border-emerald-900/60 rounded-full text-xs font-semibold text-emerald-400 shadow-inner">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Connected
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 mt-8 flex-1 space-y-8 relative z-10">
        {error && (
          <div className="bg-rose-950/40 border border-rose-900 rounded-2xl p-5 flex items-start gap-4 max-w-4xl mx-auto">
            <ShieldAlert className="w-6 h-6 text-rose-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="font-bold text-white text-sm">Server Connection Lost</h4>
              <p className="text-xs text-rose-300/80 leading-relaxed">{error}</p>
              <button 
                onClick={() => window.location.reload()}
                className="mt-2.5 text-xs font-bold text-white bg-rose-600 hover:bg-rose-500 px-3.5 py-1.5 rounded-lg transition-all"
              >
                Retry Connection
              </button>
            </div>
          </div>
        )}

        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 space-y-4">
            <div className="w-12 h-12 rounded-full border-4 border-slate-800 border-t-indigo-500 animate-spin" />
            <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Loading Dashboard...</p>
          </div>
        ) : (
          <>
            {/* Dashboard Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Card 1: Spent This Month */}
              <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-md shadow-xl relative overflow-hidden group hover:border-slate-700/60 transition-colors">
                <div className="absolute right-6 top-6 p-2 rounded-xl bg-indigo-600/10 border border-indigo-500/20 text-indigo-400">
                  <Activity className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
                  Spent This Month
                </span>
                <h2 className="text-3xl font-extrabold text-white tracking-tight">
                  {formatINR(totalSpentThisMonth)}
                </h2>
                <div className="flex items-center gap-1 text-[11px] text-slate-500 font-medium mt-3.5">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Cycle: {currentMonthName}</span>
                </div>
              </div>

              {/* Card 2: Highest Single Expense */}
              <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-md shadow-xl relative overflow-hidden group hover:border-slate-700/60 transition-colors">
                <div className="absolute right-6 top-6 p-2 rounded-xl bg-cyan-600/10 border border-cyan-500/20 text-cyan-400">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
                  Highest Single Expense
                </span>
                {highestExpense ? (
                  <>
                    <h2 className="text-3xl font-extrabold text-white tracking-tight">
                      {formatINR(highestExpense.amount)}
                    </h2>
                    <div className="flex items-center gap-2 mt-3">
                      <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-950 border border-slate-800 rounded-md text-slate-300">
                        {highestExpense.category}
                      </span>
                      <span className="text-[10px] text-slate-500 font-medium">
                        {new Date(highestExpense.date).toLocaleDateString('en-IN', {
                          month: 'short',
                          day: 'numeric'
                        })}
                      </span>
                    </div>
                  </>
                ) : (
                  <>
                    <h2 className="text-2xl font-extrabold text-slate-600 tracking-tight">
                      ₹0.00
                    </h2>
                    <p className="text-xs text-slate-500 font-medium mt-3.5">No expenses recorded yet.</p>
                  </>
                )}
              </div>

              {/* Card 3: Global Budget Status */}
              <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-md shadow-xl relative overflow-hidden group hover:border-slate-700/60 transition-colors">
                <div className="absolute right-6 top-6 p-2 rounded-xl bg-violet-600/10 border border-violet-500/20 text-violet-400">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
                  Total Budget Progress
                </span>
                <h2 className="text-3xl font-extrabold text-white tracking-tight">
                  {formatINR(globalBudgetData.limit)}
                </h2>
                <div className="mt-3.5 space-y-1">
                  <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-800/80">
                    <div 
                      className={`h-full transition-all duration-500 ${
                        globalBudgetData.isExceeded 
                          ? 'bg-rose-500 shadow-[0_0_6px_rgba(244,63,94,0.4)]' 
                          : 'bg-indigo-500'
                      }`}
                      style={{ width: `${Math.min(globalBudgetData.percent, 100)}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-semibold text-slate-500">
                    <span>{globalBudgetData.percent}% Limit Used</span>
                    {globalBudgetData.isExceeded && (
                      <span className="text-rose-400 font-bold">OVER LIMIT</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Dashboard Workspace Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column (Charts and History Table) - 8/12 wide */}
              <div className="lg:col-span-8 space-y-8">
                {/* Visual Charts widget */}
                <VisualCharts expenses={expenses} />

                {/* Expenses History Table widget */}
                <ExpenseTable 
                  expenses={expenses} 
                  onEdit={(exp) => {
                    setEditingExpense(exp);
                    // Smooth scroll to form on mobile
                    document.getElementById('expense-form-container')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  onDelete={handleDeleteExpense} 
                />
              </div>

              {/* Right Column (Add/Edit Form and Budgets Manager) - 4/12 wide */}
              <div className="lg:col-span-4 space-y-8">
                {/* Add/Edit Expense Form widget */}
                <div id="expense-form-container">
                  <ExpenseForm 
                    onSubmit={handleFormSubmit}
                    editingExpense={editingExpense}
                    onCancelEdit={() => setEditingExpense(null)}
                  />
                </div>

                {/* Budgets Management widget */}
                <BudgetManager 
                  expenses={expenses}
                  budgets={budgets}
                  onBudgetUpdate={handleBudgetUpdate}
                />
              </div>
            </div>
          </>
        )}
      </main>

      {/* Toast notifications handler */}
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  );
}
