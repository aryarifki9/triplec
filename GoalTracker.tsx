import React, { useState } from 'react';
import { Plus, Trash2, Info, Save, RotateCcw } from 'lucide-react';
import { useProduct } from '../App';

export const Calculator: React.FC = () => {
  const { state, setName, addIngredient, removeIngredient, updateIngredient, setWastePercentage, saveCurrentMenu, createNewMenu, calculations } = useProduct();
  const [newIng, setNewIng] = useState({ name: '', unitPrice: 0, quantity: 0, unit: 'g' });
  const [isSaved, setIsSaved] = useState(false);

  const handleAdd = () => {
    if (newIng.name && newIng.unitPrice > 0 && newIng.quantity > 0) {
      addIngredient(newIng);
      setNewIng({ name: '', unitPrice: 0, quantity: 0, unit: 'g' });
      setIsSaved(false);
    }
  };

  const handleSave = () => {
    if (!state.name.trim()) {
      alert("Mohon isi nama menu terlebih dahulu.");
      return;
    }
    saveCurrentMenu();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Menu Header Input */}
      <div className="bg-slate-800/50 backdrop-blur-md rounded-xl p-6 border border-slate-700 shadow-xl flex flex-col md:flex-row gap-4 items-end md:items-center justify-between">
        <div className="w-full">
          <label className="block text-xs text-slate-400 mb-1 uppercase tracking-wider font-bold">Nama Menu</label>
          <input 
            type="text" 
            value={state.name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: Nasi Goreng Spesial"
            className="w-full bg-transparent border-b-2 border-slate-700 focus:border-emerald-500 outline-none text-2xl font-bold text-white placeholder-slate-600 transition-colors py-1"
          />
        </div>
        <div className="flex gap-2 shrink-0">
           <button 
            onClick={createNewMenu}
            className="px-4 py-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors flex items-center gap-2 text-sm"
            title="Reset / New"
          >
            <RotateCcw size={16} />
            <span className="hidden md:inline">Reset</span>
          </button>
          <button 
            onClick={handleSave}
            className={`px-6 py-2 rounded-lg font-bold text-white transition-all flex items-center gap-2 ${
              isSaved ? 'bg-green-500' : 'bg-emerald-600 hover:bg-emerald-500'
            }`}
          >
            <Save size={18} />
            {isSaved ? 'Tersimpan!' : 'Simpan Menu'}
          </button>
        </div>
      </div>

      <div className="bg-slate-800/50 backdrop-blur-md rounded-xl p-6 border border-slate-700 shadow-xl">
        <h2 className="text-xl font-bold text-emerald-400 mb-4 flex items-center gap-2">
          <span className="p-2 bg-emerald-500/10 rounded-lg">1</span> Biaya Resep (COGS)
        </h2>

        {/* Input Form */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 mb-6 items-end">
          <div className="md:col-span-4">
            <label className="block text-xs text-slate-400 mb-1">Nama Bahan</label>
            <input
              type="text"
              value={newIng.name}
              onChange={(e) => setNewIng({ ...newIng, name: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none transition-colors"
              placeholder="e.g., Beras"
            />
          </div>
          <div className="md:col-span-3">
            <label className="block text-xs text-slate-400 mb-1">Harga Satuan (IDR)</label>
            <input
              type="number"
              value={newIng.unitPrice || ''}
              onChange={(e) => setNewIng({ ...newIng, unitPrice: parseFloat(e.target.value) || 0 })}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none transition-colors"
              placeholder="0"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs text-slate-400 mb-1">Jumlah</label>
            <input
              type="number"
              value={newIng.quantity || ''}
              onChange={(e) => setNewIng({ ...newIng, quantity: parseFloat(e.target.value) || 0 })}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none transition-colors"
              placeholder="0"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs text-slate-400 mb-1">Unit</label>
            <select
              value={newIng.unit}
              onChange={(e) => setNewIng({ ...newIng, unit: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none transition-colors"
            >
              <option value="g">grams</option>
              <option value="ml">ml</option>
              <option value="pcs">pcs</option>
              <option value="kg">kg</option>
              <option value="L">L</option>
              <option value="sdm">sdm</option>
              <option value="sdt">sdt</option>
            </select>
          </div>
          <div className="md:col-span-1">
             <button
              onClick={handleAdd}
              className="w-full h-[38px] flex items-center justify-center bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition-colors"
            >
              <Plus size={20} />
            </button>
          </div>
        </div>

        {/* List */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="bg-slate-900/50 text-slate-400 font-medium">
              <tr>
                <th className="p-3 rounded-tl-lg">Bahan</th>
                <th className="p-3">Harga/Unit</th>
                <th className="p-3">Qty</th>
                <th className="p-3">Total</th>
                <th className="p-3 rounded-tr-lg text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {state.ingredients.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-4 text-center text-slate-500 italic">
                    Belum ada bahan ditambahkan.
                  </td>
                </tr>
              ) : (
                state.ingredients.map((ing) => (
                  <tr key={ing.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="p-3">{ing.name}</td>
                    <td className="p-3">{ing.unitPrice.toLocaleString()}</td>
                    <td className="p-3">{ing.quantity} {ing.unit}</td>
                    <td className="p-3 font-medium text-emerald-400">
                      {(ing.unitPrice * ing.quantity).toLocaleString()}
                    </td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => removeIngredient(ing.id)}
                        className="text-slate-500 hover:text-red-400 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Waste Slider */}
        <div className="mt-8 pt-6 border-t border-slate-700">
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
              Persentase Terbuang (Waste)
              <div className="group relative">
                <Info size={14} className="text-slate-500 cursor-help" />
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-slate-900 text-xs text-slate-300 rounded border border-slate-700 hidden group-hover:block z-10">
                  Estimasi penyusutan bahan saat dimasak atau basi.
                </div>
              </div>
            </label>
            <span className="text-sm font-bold text-orange-400">{state.wastePercentage}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="20"
            step="1"
            value={state.wastePercentage}
            onChange={(e) => setWastePercentage(parseInt(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-orange-500"
          />
        </div>

        {/* Summary Card */}
        <div className="mt-6 grid grid-cols-2 gap-4">
           <div className="p-4 bg-slate-900 rounded-lg border border-slate-700">
             <p className="text-xs text-slate-500 uppercase">Biaya Mentah</p>
             <p className="text-lg font-bold text-slate-200">{calculations.baseCost.toLocaleString()}</p>
           </div>
           <div className="p-4 bg-slate-900 rounded-lg border border-orange-500/30">
             <p className="text-xs text-orange-400 uppercase">HPP (Net)</p>
             <p className="text-lg font-bold text-orange-400">{calculations.costWithWaste.toLocaleString()}</p>
           </div>
        </div>

      </div>
    </div>
  );
};