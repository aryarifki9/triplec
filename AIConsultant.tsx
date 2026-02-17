import React from 'react';
import { DollarSign, TrendingUp } from 'lucide-react';
import { useProduct } from '../App';

export const PricingAnalysis: React.FC = () => {
  const { state, setProfitMargin, calculations } = useProduct();

  return (
    <div className="bg-slate-800/50 backdrop-blur-md rounded-xl p-6 border border-slate-700 shadow-xl h-full flex flex-col">
      <h2 className="text-xl font-bold text-indigo-400 mb-6 flex items-center gap-2">
        <span className="p-2 bg-indigo-500/10 rounded-lg">2</span> Pricing Strategy
      </h2>

      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <label className="text-sm font-medium text-slate-300">Desired Margin</label>
          <span className="text-2xl font-bold text-indigo-400">{state.profitMargin}%</span>
        </div>
        <input
          type="range"
          min="10"
          max="90"
          step="5"
          value={state.profitMargin}
          onChange={(e) => setProfitMargin(parseInt(e.target.value))}
          className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
        />
        <div className="flex justify-between text-xs text-slate-500 mt-2 px-1">
          <span>Low (10%)</span>
          <span>Standard (30-50%)</span>
          <span>Premium (90%)</span>
        </div>
      </div>

      <div className="space-y-4 flex-grow">
        
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-5 rounded-xl border border-slate-700 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <DollarSign size={48} className="text-emerald-500" />
          </div>
          <p className="text-sm text-slate-400 mb-1">Recommended Selling Price</p>
          <p className="text-3xl font-bold text-emerald-400">
            {calculations.sellingPrice.toLocaleString()} <span className="text-sm font-normal text-slate-500">IDR</span>
          </p>
          <p className="text-xs text-slate-500 mt-2">
            Based on {state.profitMargin}% margin logic
          </p>
        </div>

        <div className="bg-slate-900 p-5 rounded-xl border border-slate-700 flex items-center justify-between">
           <div>
              <p className="text-sm text-slate-400 mb-1">Net Profit / Portion</p>
              <p className="text-2xl font-bold text-indigo-400">
                {calculations.netProfit.toLocaleString()} <span className="text-sm font-normal text-slate-500">IDR</span>
              </p>
           </div>
           <div className="bg-indigo-500/10 p-3 rounded-full">
              <TrendingUp className="text-indigo-500" size={24} />
           </div>
        </div>
      </div>
    </div>
  );
};