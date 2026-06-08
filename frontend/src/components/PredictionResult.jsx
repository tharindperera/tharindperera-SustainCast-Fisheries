import React from 'react';
import { AlertCircle, TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function PredictionResult({ result, loading, error }) {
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
        <p className="text-slate-500 max-w-[200px]">Fill the form and click Predict to see your estimated net profit.</p>
      </div>
    );
  }

  // Assuming max possible profit around 5,000,000 LKR for progress bar scaling 
  const MAX_PROFIT = 5000000; 
  const progressPercentage = result ? Math.min(100, Math.max(0, (result / MAX_PROFIT) * 100)) : 0;
  
  // Categorization
  let status = 'Moderate medium net profit.';
  let colorClass = 'text-yellow-500';
  let bgClass = 'bg-yellow-50';
  let barColor = 'bg-yellow-400';
  let Icon = Minus;

  if (result < 0) {
    status = 'Costs are higher than the profit which leads to negative income, so not advised to go to that fishing trip.';
    colorClass = 'text-red-500';
    bgClass = 'bg-red-50';
    barColor = 'bg-red-500';
    Icon = TrendingDown;
  } else if (result >= 150000) {
    status = 'Good net profit value, so strongly advised to go to that fishing trip.';
    colorClass = 'text-green-500';
    bgClass = 'bg-green-50';
    barColor = 'bg-green-500';
    Icon = TrendingUp;
  }

  return (
    <div className={`p-6 rounded-2xl border transition-all duration-500 ${bgClass} border-transparent shadow-sm`}>
      <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Estimated Net Profit</h3>
      
      <div className="flex items-baseline mb-6 space-x-2">
        <span className={`text-4xl font-extrabold tracking-tight ${colorClass}`}>
          {result !== null ? result.toLocaleString('en-US', { style: 'currency', currency: 'LKR' }) : '---'}
        </span>
      </div>

      <div className="mb-6">
        <div className="flex justify-between text-xs font-semibold text-slate-500 mb-2">
          <span>0 LKR</span>
          <span>5M+ LKR</span>
        </div>
        <div className="h-4 w-full bg-white rounded-full overflow-hidden shadow-inner flex">
          <div 
            className={`h-full ${barColor} transition-all duration-1000 ease-out`}
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-xl p-4 flex items-start shadow-sm flex-col gap-2">
        <div className="flex items-center gap-3 w-full">
          <div className={`p-2 rounded-full ${bgClass} ${colorClass}`}>
            <Icon className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Trip Assessment</p>
            <p className={`text-lg font-bold ${colorClass}`}>
              {result < 0 ? 'Not Advised' : (result >= 150000 ? 'Strongly Advised' : 'Moderate')}
            </p>
          </div>
        </div>
        <div className={`text-sm mt-1 px-1 ${colorClass} opacity-90`}>
          {status}
        </div>
      </div>
    </div>
  );
}
