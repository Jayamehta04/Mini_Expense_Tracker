import React, { useState, useEffect } from 'react';
import { PlusCircle, Save, XCircle, DollarSign, Calendar, Tag, FileText } from 'lucide-react';

const CATEGORIES = ['Food', 'Transport', 'Bills', 'Entertainment', 'Other'];

export default function ExpenseForm({ onSubmit, editingExpense, onCancelEdit }) {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingExpense) {
      setAmount(editingExpense.amount.toString());
      setCategory(editingExpense.category);
      setDate(editingExpense.date);
      setNote(editingExpense.note || '');
    } else {
      // Default to today
      setAmount('');
      setCategory('');
      setDate(new Date().toLocaleDateString('en-CA'));
      setNote('');
    }
    setErrors({});
  }, [editingExpense]);

  const validate = () => {
    const tempErrors = {};
    const parsedAmount = parseFloat(amount);
    
    // Amount validation
    if (!amount) {
      tempErrors.amount = 'Amount is required.';
    } else if (isNaN(parsedAmount) || parsedAmount <= 0) {
      tempErrors.amount = 'Amount must be greater than 0.';
    }

    // Category validation
    if (!category) {
      tempErrors.category = 'Category is required.';
    } else if (!CATEGORIES.includes(category)) {
      tempErrors.category = 'Please select a valid category.';
    }

    // Date validation
    if (!date) {
      tempErrors.date = 'Date is required.';
    } else {
      const todayStr = new Date().toLocaleDateString('en-CA');
      if (date > todayStr) {
        tempErrors.date = 'Date cannot be in the future.';
      }
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const expenseData = {
      amount: parseFloat(amount),
      category,
      date,
      note: note.trim()
    };

    onSubmit(expenseData);

    if (!editingExpense) {
      // Clear form after successful submit (only if adding new)
      setAmount('');
      setCategory('');
      setDate(new Date().toLocaleDateString('en-CA'));
      setNote('');
    }
  };

  return (
    <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-md shadow-xl flex flex-col">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-lg font-bold text-white tracking-tight">
          {editingExpense ? 'Edit Expense' : 'Add New Expense'}
        </h3>
        {editingExpense && (
          <button
            onClick={onCancelEdit}
            className="flex items-center gap-1 text-xs text-rose-400 hover:text-rose-300 font-medium transition-colors"
          >
            <XCircle className="w-3.5 h-3.5" /> Cancel Edit
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Amount */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Amount (INR)</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500 font-semibold">
              ₹
            </div>
            <input
              type="number"
              step="any"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className={`w-full pl-8 pr-4 py-2.5 bg-slate-950 border rounded-xl text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all ${
                errors.amount ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-indigo-500'
              }`}
              placeholder="0.00"
            />
          </div>
          {errors.amount && (
            <p className="text-xs text-rose-400 font-medium mt-1">{errors.amount}</p>
          )}
        </div>

        {/* Category */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Category</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
              <Tag className="w-4 h-4" />
            </div>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={`w-full pl-9 pr-4 py-2.5 bg-slate-950 border rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all appearance-none cursor-pointer ${
                errors.category ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-indigo-500'
              }`}
            >
              <option value="" className="text-slate-600">Select Category</option>
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat} className="bg-slate-950 text-white">{cat}</option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-500">
              ▼
            </div>
          </div>
          {errors.category && (
            <p className="text-xs text-rose-400 font-medium mt-1">{errors.category}</p>
          )}
        </div>

        {/* Date */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Date</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
              <Calendar className="w-4 h-4" />
            </div>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              max={new Date().toLocaleDateString('en-CA')}
              className={`w-full pl-9 pr-4 py-2.5 bg-slate-950 border rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all cursor-pointer ${
                errors.date ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-indigo-500'
              }`}
            />
          </div>
          {errors.date && (
            <p className="text-xs text-rose-400 font-medium mt-1">{errors.date}</p>
          )}
        </div>

        {/* Note */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Note (Optional)</label>
          <div className="relative">
            <div className="absolute top-3 left-3 pointer-events-none text-slate-500">
              <FileText className="w-4 h-4" />
            </div>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all min-h-[80px] max-h-[140px]"
              placeholder="Add optional note..."
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/35 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
        >
          {editingExpense ? (
            <>
              <Save className="w-4 h-4" /> Update Expense
            </>
          ) : (
            <>
              <PlusCircle className="w-4 h-4" /> Add Expense
            </>
          )}
        </button>
      </form>
    </div>
  );
}
