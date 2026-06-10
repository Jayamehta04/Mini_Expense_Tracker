import React, { useState } from 'react';
import { Target, Edit2, Check, X, AlertTriangle } from 'lucide-react';

const CATEGORIES = ['Food', 'Transport', 'Bills', 'Entertainment', 'Other'];

export default function BudgetManager({ expenses, budgets, onBudgetUpdate }) {
  const [editingCategory, setEditingCategory] = useState(null);
  const [editValue, setEditValue] = useState('');
  const [error, setError] = useState('');

  // 1. Calculate spending for the current month per category
  const todayStr = new Date().toLocaleDateString('en-CA');
  const currentMonthStr = todayStr.substring(0, 7); // YYYY-MM
  
  const currentMonthExpenses = expenses.filter(e => e.date.startsWith(currentMonthStr));

  const spentPerCategory = {};
  CATEGORIES.forEach(cat => {
    spentPerCategory[cat] = 0;
  });

  currentMonthExpenses.forEach(exp => {
    if (spentPerCategory[exp.category] !== undefined) {
      spentPerCategory[exp.category] += exp.amount;
    }
  });

  // Handle starting edit mode
  const startEdit = (category) => {
    setEditingCategory(category);
    setEditValue(budgets[category] !== undefined ? budgets[category].toString() : '0');
    setError('');
  };

  // Handle saving budget
  const handleSave = async (category) => {
    const val = parseFloat(editValue);
    if (isNaN(val) || val < 0) {
      setError('Enter a valid positive number.');
      return;
    }
    
    try {
      await onBudgetUpdate(category, val);
      setEditingCategory(null);
      setError('');
    } catch (err) {
      setError('Failed to update.');
    }
  };

  // Format currency
  const formatINR = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-md shadow-xl flex flex-col">
      <div className="flex items-center gap-2.5 mb-5">
        <div className="p-2 rounded-xl bg-violet-600/10 border border-violet-500/20 text-violet-400">
          <Target className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white tracking-tight">Monthly Budgets</h3>
          <p className="text-xs text-slate-400">Manage limits & track spending</p>
        </div>
      </div>

      <div className="space-y-5">
        {CATEGORIES.map(category => {
          const limit = budgets[category] || 0;
          const spent = spentPerCategory[category];
          const isEditing = editingCategory === category;
          
          // Calculate percentage
          const percent = limit > 0 ? Math.round((spent / limit) * 100) : 0;
          const isOverBudget = spent > limit && limit > 0;

          // Determine progress bar color based on percentage
          let progressColor = 'bg-emerald-500';
          if (percent >= 100) {
            progressColor = 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.4)]';
          } else if (percent >= 80) {
            progressColor = 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.4)]';
          } else if (percent > 0) {
            progressColor = 'bg-indigo-500';
          }

          return (
            <div key={category} className="p-3.5 bg-slate-950/40 rounded-xl border border-slate-800/40 hover:border-slate-800 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-slate-200">{category}</span>
                  {isOverBudget && (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-rose-400 bg-rose-950/60 border border-rose-900 px-1.5 py-0.5 rounded-md">
                      <AlertTriangle className="w-3 h-3" /> LIMIT EXCEEDED
                    </span>
                  )}
                </div>

                {/* Budget Editor */}
                <div className="flex items-center gap-1.5">
                  {isEditing ? (
                    <div className="flex items-center gap-1">
                      <div className="relative">
                        <span className="absolute left-1.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-500 font-semibold">₹</span>
                        <input
                          type="number"
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          className="w-20 pl-4 pr-1 py-0.5 bg-slate-900 border border-slate-700 rounded-md text-xs text-white focus:outline-none focus:border-indigo-500 font-medium"
                          placeholder="Limit"
                          autoFocus
                        />
                      </div>
                      <button
                        onClick={() => handleSave(category)}
                        className="p-1 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
                        title="Save"
                      >
                        <Check className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => setEditingCategory(null)}
                        className="p-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                        title="Cancel"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-slate-400 font-medium">
                        Limit: <span className="text-slate-200 font-semibold">{formatINR(limit)}</span>
                      </span>
                      <button
                        onClick={() => startEdit(category)}
                        className="p-1 rounded-md text-slate-500 hover:text-white hover:bg-slate-800 transition-all"
                        title="Edit Limit"
                      >
                        <Edit2 className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Progress and Spending */}
              <div className="space-y-1.5">
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-500 ease-out ${progressColor}`}
                    style={{ width: `${Math.min(percent, 100)}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium">
                  <span>Spent: <span className="text-indigo-400 font-semibold">{formatINR(spent)}</span></span>
                  <span>{percent}% Used</span>
                </div>
              </div>

              {isEditing && error && (
                <p className="text-[10px] text-rose-400 font-medium mt-1">{error}</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
