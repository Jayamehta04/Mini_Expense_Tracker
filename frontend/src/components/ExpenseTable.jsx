import React, { useState, useMemo } from 'react';
import Papa from 'papaparse';
import { 
  Search, Download, Edit3, Trash2, Calendar, 
  ChevronRight, Filter, AlertTriangle 
} from 'lucide-react';

const CATEGORIES = ['Food', 'Transport', 'Bills', 'Entertainment', 'Other'];

export default function ExpenseTable({ expenses, onEdit, onDelete }) {
  // Filter states
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [dateFilter, setDateFilter] = useState('All'); // 'All', 'This Month', 'Last Month', 'Custom'
  const [customStartDate, setCustomStartDate] = useState('');
  const [customEndDate, setCustomEndDate] = useState('');

  // Delete modal confirmation states
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  // Currency Formatter (INR)
  const formatINR = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2
    }).format(val);
  };

  // Helper to calculate previous month YYYY-MM
  const getLastMonthStr = () => {
    const d = new Date();
    d.setMonth(d.getMonth() - 1);
    const year = d.getFullYear();
    const month = (d.getMonth() + 1).toString().padStart(2, '0');
    return `${year}-${month}`;
  };

  const getThisMonthStr = () => {
    const d = new Date();
    const year = d.getFullYear();
    const month = (d.getMonth() + 1).toString().padStart(2, '0');
    return `${year}-${month}`;
  };

  // Filter implementation
  const filteredExpenses = useMemo(() => {
    return expenses.filter(exp => {
      // 1. Category Filter
      if (selectedCategory !== 'All' && exp.category !== selectedCategory) {
        return false;
      }

      // 2. Date Range Filter
      if (dateFilter === 'This Month') {
        const thisMonth = getThisMonthStr();
        return exp.date.startsWith(thisMonth);
      } else if (dateFilter === 'Last Month') {
        const lastMonth = getLastMonthStr();
        return exp.date.startsWith(lastMonth);
      } else if (dateFilter === 'Custom') {
        if (customStartDate && exp.date < customStartDate) return false;
        if (customEndDate && exp.date > customEndDate) return false;
      }

      return true;
    });
  }, [expenses, selectedCategory, dateFilter, customStartDate, customEndDate]);

  // CSV Export trigger
  const handleCSVExport = () => {
    if (filteredExpenses.length === 0) return;
    
    // Structure data for CSV
    const dataToExport = filteredExpenses.map((exp, index) => ({
      SNo: index + 1,
      Date: exp.date,
      Category: exp.category,
      Amount: exp.amount,
      Note: exp.note || ''
    }));

    const csvString = Papa.unparse(dataToExport);
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    
    const dateStamp = new Date().toISOString().substring(0, 10);
    link.setAttribute('href', url);
    link.setAttribute('download', `mini_expense_report_${dateStamp}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Category tags colors
  const categoryBadges = {
    Food: 'bg-violet-950/50 text-violet-300 border-violet-800/40',
    Transport: 'bg-cyan-950/50 text-cyan-300 border-cyan-800/40',
    Bills: 'bg-rose-950/50 text-rose-300 border-rose-800/40',
    Entertainment: 'bg-amber-950/50 text-amber-300 border-amber-800/40',
    Other: 'bg-slate-800/50 text-slate-300 border-slate-700/40'
  };

  return (
    <div className="space-y-4">
      {/* Filters Area */}
      <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 backdrop-blur-md shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-md font-bold text-white tracking-tight flex items-center gap-2">
              <Filter className="w-4 h-4 text-indigo-400" /> Filter Expenses
            </h3>
            <p className="text-xs text-slate-400">Instantly refine history list</p>
          </div>

          {/* Export Button */}
          {filteredExpenses.length > 0 && (
            <button
              onClick={handleCSVExport}
              className="flex items-center justify-center gap-2 bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 hover:bg-indigo-600 hover:text-white transition-all px-4 py-2 rounded-xl text-xs font-semibold shadow-md cursor-pointer hover:shadow-indigo-600/10"
            >
              <Download className="w-3.5 h-3.5" /> Export Filtered CSV
            </button>
          )}
        </div>

        {/* Category Pills & Date Dropdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          {/* Category Selector */}
          <div className="lg:col-span-7 space-y-1.5">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Category</span>
            <div className="flex flex-wrap gap-1.5">
              {['All', ...CATEGORIES].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/20'
                      : 'bg-slate-950/60 text-slate-400 border-slate-800/80 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Date Selector */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Date Period</span>
              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800/80 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                <option value="All">All Time</option>
                <option value="This Month">This Month</option>
                <option value="Last Month">Last Month</option>
                <option value="Custom">Custom Range</option>
              </select>
            </div>

            {/* Empty space or Custom Range Date Inputs */}
            {dateFilter === 'Custom' && (
              <div className="col-span-2 sm:col-span-1 grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <span className="text-[9px] font-bold text-slate-500 uppercase">From</span>
                  <input
                    type="date"
                    value={customStartDate}
                    onChange={(e) => setCustomStartDate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-1.5 text-[11px] text-slate-300 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] font-bold text-slate-500 uppercase">To</span>
                  <input
                    type="date"
                    value={customEndDate}
                    onChange={(e) => setCustomEndDate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-1.5 text-[11px] text-slate-300 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Expenses Table */}
      <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl overflow-hidden backdrop-blur-md shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800/80 bg-slate-950/40 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Note</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/40">
              {filteredExpenses.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center">
                    <div className="max-w-xs mx-auto">
                      <div className="w-12 h-12 rounded-full bg-slate-800/30 border border-slate-700/20 flex items-center justify-center mx-auto mb-3 text-slate-500">
                        <Search className="w-5 h-5" />
                      </div>
                      <h4 className="text-sm font-semibold text-slate-300">No expenses found</h4>
                      <p className="text-xs text-slate-500 mt-1">
                        {expenses.length === 0 
                          ? "Get started by adding your first expense." 
                          : "Try adjusting your filters to see more results."}
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredExpenses.map((exp) => (
                  <tr key={exp.id} className="hover:bg-white/[0.01] transition-colors group">
                    {/* Date */}
                    <td className="px-6 py-4 text-xs font-semibold text-slate-300 whitespace-nowrap">
                      {new Date(exp.date).toLocaleDateString('en-IN', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </td>
                    
                    {/* Category Badge */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2.5 py-0.5 text-[10px] font-bold border rounded-full ${categoryBadges[exp.category] || categoryBadges.Other}`}>
                        {exp.category}
                      </span>
                    </td>

                    {/* Amount */}
                    <td className="px-6 py-4 text-xs font-bold text-emerald-400 whitespace-nowrap">
                      {formatINR(exp.amount)}
                    </td>

                    {/* Note */}
                    <td className="px-6 py-4 text-xs text-slate-400 max-w-[200px] truncate" title={exp.note}>
                      {exp.note || <span className="text-slate-600 italic">No note</span>}
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => onEdit(exp)}
                          className="p-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-900 transition-all cursor-pointer"
                          title="Edit"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(exp.id)}
                          className="p-1.5 rounded-lg bg-rose-950/20 border border-rose-950 text-rose-400 hover:text-white hover:bg-rose-600 hover:border-rose-600 transition-all cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {filteredExpenses.length > 0 && (
          <div className="bg-slate-950/20 px-6 py-3 border-t border-slate-800/40 flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Showing {filteredExpenses.length} of {expenses.length} expenses</span>
            <span className="text-slate-400 font-semibold">
              Total Filtered: {formatINR(filteredExpenses.reduce((sum, e) => sum + e.amount, 0))}
            </span>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 max-w-sm w-full rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-rose-400">
              <div className="p-2.5 bg-rose-500/10 rounded-xl border border-rose-500/20">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-md font-bold text-white">Delete Expense?</h4>
                <p className="text-xs text-slate-400">This action cannot be undone.</p>
              </div>
            </div>
            
            <p className="text-xs text-slate-300 leading-relaxed">
              Are you sure you want to permanently delete this expense from your tracker?
            </p>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 border border-transparent hover:border-slate-700 transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onDelete(deleteConfirmId);
                  setDeleteConfirmId(null);
                }}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold rounded-xl shadow-lg shadow-rose-600/25 hover:shadow-rose-600/35 transition-all cursor-pointer"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
