import React from 'react';
import { Target, Calendar, Clock } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useProduct } from '../App';

export const GoalTracker: React.FC = () => {
  const { state, setMonthlyTarget, calculations } = useProduct();

  // Calculations for goals
  const profitPerUnit = calculations.netProfit;
  const unitsNeededMonthly = profitPerUnit > 0 ? Math.ceil(state.monthlyTarget / profitPerUnit) : 0;
  const unitsNeededDaily = Math.ceil(unitsNeededMonthly / 30); // Assuming 30 days

  // Chart Data
  const data = [
    { name: 'Cost', value: calculations.costWithWaste },
    { name: 'Profit', value: calculations.netProfit },
  ];
  const COLORS = ['#94a3b8', '#10b981']; // slate-400, emerald-500

  return (
    <div className="bg-slate-800/50 backdrop-blur-md rounded-xl p-6 border border-slate-700 shadow-xl flex flex-col h-full">
      <h2 className="text-xl font-bold text-pink-400 mb-6 flex items-center gap-2">
        <span className="p-2 bg-pink-500/10 rounded-lg">3</span> Monthly Targets
      </h2>

      <div className="mb-6">
        <label className="block text-xs text-slate-400 mb-2 uppercase tracking-wider">Target Net Profit (Monthly)</label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-bold">IDR</span>
          <input
            type="number"
            value={state.monthlyTarget || ''}
            onChange={(e) => setMonthlyTarget(parseFloat(e.target.value) || 0)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-12 pr-4 py-3 text-lg font-bold text-white focus:border-pink-500 focus:outline-none transition-colors"
            placeholder="10,000,000"
          />
        </div>
      </div>

      <div className="flex-grow grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Stats */}
        <div className="space-y-4">
          <div className="bg-slate-900/80 p-4 rounded-lg border border-slate-700">
            <div className="flex items-center gap-2 text-pink-400 mb-1">
              <Calendar size={16} />
              <span className="text-xs uppercase font-bold">Monthly Sales</span>
            </div>
            <p className="text-2xl font-bold text-white">
              {unitsNeededMonthly.toLocaleString()} <span className="text-sm font-normal text-slate-500">portions</span>
            </p>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-lg border border-slate-700">
            <div className="flex items-center gap-2 text-blue-400 mb-1">
              <Clock size={16} />
              <span className="text-xs uppercase font-bold">Daily Target</span>
            </div>
            <p className="text-2xl font-bold text-white">
              {unitsNeededDaily.toLocaleString()} <span className="text-sm font-normal text-slate-500">portions</span>
            </p>
          </div>
        </div>

        {/* Mini Chart */}
        <div className="h-full min-h-[150px] relative">
           <p className="absolute top-0 left-0 w-full text-center text-xs text-slate-500">Unit Economics</p>
           <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={30}
                outerRadius={50}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px', color: '#fff' }}
                itemStyle={{ color: '#fff' }}
                formatter={(value: number) => value.toLocaleString()}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};