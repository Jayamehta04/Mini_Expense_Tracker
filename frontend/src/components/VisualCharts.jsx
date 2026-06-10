import React, { useState } from 'react';
import { 
  ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid 
} from 'recharts';
import { PieChart as PieIcon, BarChart3 } from 'lucide-react';

const CATEGORY_COLORS = {
  Food: '#8b5cf6',         // Violet
  Transport: '#06b6d4',    // Cyan
  Bills: '#f43f5e',        // Rose
  Entertainment: '#f59e0b',// Amber
  Other: '#64748b'         // Slate
};

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/95 border border-slate-800 backdrop-blur-md px-3 py-2 rounded-xl shadow-2xl">
        <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">{payload[0].name}</p>
        <p className="text-sm font-bold text-white mt-0.5">
          ₹{payload[0].value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </p>
      </div>
    );
  }
  return null;
};

export default function VisualCharts({ expenses }) {
  const [chartType, setChartType] = useState('pie'); // 'pie' or 'bar'

  // Aggregate expenses by category
  const categoryDataMap = {
    Food: 0,
    Transport: 0,
    Bills: 0,
    Entertainment: 0,
    Other: 0
  };

  expenses.forEach(exp => {
    if (categoryDataMap[exp.category] !== undefined) {
      categoryDataMap[exp.category] += exp.amount;
    } else {
      categoryDataMap.Other += exp.amount;
    }
  });

  const chartData = Object.keys(categoryDataMap)
    .map(key => ({
      name: key,
      value: categoryDataMap[key]
    }))
    .filter(item => item.value > 0); // Only show categories with spending

  const hasData = chartData.length > 0;

  return (
    <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-md shadow-xl flex flex-col h-[400px]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-white tracking-tight">Spending Analysis</h3>
          <p className="text-xs text-slate-400">Distribution of your expenses</p>
        </div>
        
        {hasData && (
          <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setChartType('pie')}
              className={`p-1.5 rounded-lg transition-all ${
                chartType === 'pie' 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' 
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Pie Chart"
            >
              <PieIcon className="w-4 h-4" />
            </button>
            <button
              onClick={() => setChartType('bar')}
              className={`p-1.5 rounded-lg transition-all ${
                chartType === 'bar' 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' 
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Bar Chart"
            >
              <BarChart3 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      <div className="flex-1 flex items-center justify-center">
        {!hasData ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-slate-800/40 flex items-center justify-center mx-auto mb-4 border border-slate-700/30">
              <PieIcon className="w-8 h-8 text-slate-500" />
            </div>
            <p className="text-sm font-semibold text-slate-400">No spending data available</p>
            <p className="text-xs text-slate-500 mt-1">Add expenses to see the analysis chart.</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            {chartType === 'pie' ? (
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="45%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[entry.name]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend 
                  verticalAlign="bottom" 
                  height={36}
                  iconType="circle"
                  iconSize={8}
                  formatter={(value) => <span className="text-xs text-slate-300 font-medium ml-1">{value}</span>}
                />
              </PieChart>
            ) : (
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#64748b" 
                  fontSize={11}
                  tickLine={false}
                />
                <YAxis 
                  stroke="#64748b" 
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(val) => `₹${val}`}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[entry.name]} />
                  ))}
                </Bar>
              </BarChart>
            )}
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
