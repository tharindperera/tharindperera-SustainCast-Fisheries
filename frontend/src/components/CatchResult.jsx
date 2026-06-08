import React from 'react';
import { AlertCircle, TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function CatchResult({ result, loading, error }) {
  if (error) {
    return (
      <div className="bg-red-50 text-red-700 p-4 rounded-xl border border-red-200 flex items-start gap-3">
        <AlertCircle className="shrink-0 mt-0.5" />
        <div>
          <h3 className="font-bold">Prediction Error</h3>
          <p className="text-sm mt-1">{error}</p>
        </div>
      </div>
    );
  }

  if (result === null && !loading) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-8 bg-slate-50 border border-slate-100 rounded-xl h-64">
        <div className="bg-white p-3 rounded-full mb-3 shadow-sm text-slate-400">
          <TrendingUp className="w-8 h-8" />
        </div>
        <p className="text-slate-500 max-w-[200px]">Fill the form and click Predict to see your estimated catch.</p>
      </div>
    );
  }

  const MAX_CATCH = 1000; 
  const progressPercentage = result ? Math.min(100, Math.max(0, (result / MAX_CATCH) * 100)) : 0;
  
  // Categorization
  let status = 'Medium Target';
  let colorClass = 'text-yellow-500';
  let bgClass = 'bg-yellow-50';
  let barColor = 'bg-yellow-400';
  let Icon = Minus;

  if (result < 200) {
    status = 'Low Target';
    colorClass = 'text-red-500';
    bgClass = 'bg-red-50';
    barColor = 'bg-red-500';
    Icon = TrendingDown;
  } else if (result > 600) {
    status = 'High Target';
    colorClass = 'text-green-500';
    bgClass = 'bg-green-50';
    barColor = 'bg-green-500';
    Icon = TrendingUp;
  }

  return (
    <div className={`p-6 rounded-2xl border transition-all duration-500 ${bgClass} border-transparent shadow-sm`}>
      <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Estimated Total Catch</h3>
      
      <div className="flex items-baseline mb-6 space-x-2">
        <span className={`text-4xl font-extrabold tracking-tight ${colorClass}`}>
          {result ? `${result.toLocaleString('en-US', { maximumFractionDigits: 1 })} kg` : '---'}
        </span>
      </div>

      <div className="mb-6">
        <div className="flex justify-between text-xs font-semibold text-slate-500 mb-2">
          <span>0 kg</span>
          <span>1000+ kg</span>
        </div>
        <div className="h-4 w-full bg-white rounded-full overflow-hidden shadow-inner flex">
          <div 
            className={`h-full ${barColor} transition-all duration-1000 ease-out`}
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-xl p-4 flex items-center shadow-sm">
        <div className={`p-2 rounded-full mr-3 ${bgClass} ${colorClass}`}>
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <p className="text-sm text-slate-500 font-medium">Estimated Yield</p>
          <p className={`text-lg font-bold ${colorClass}`}>
            {status} 
            {status === 'Low Target' && ' 🔴'}
            {status === 'Medium Target' && ' 🟡'}
            {status === 'High Target' && ' 🟢'}
          </p>
        </div>
      </div>
    </div>
  );
}
