import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Anchor } from 'lucide-react';
import { Link } from 'react-router-dom';
import PredictionForm from '../components/PredictionForm';
import PredictionResult from '../components/PredictionResult';

export default function PredictNetProfit() {
  useEffect(() => {
    document.title = "SustainCast Fisheries | Predict Net Profit";
  }, []);

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handlePredict = async (data) => {
    setLoading(true);
    setError('');
    setResult(null);
    
    try {
      const response = await axios.post('http://localhost:8000/predict', data);
      setResult(response.data.result);
    } catch (err) {
      if (err.response) {
        setError(err.response.data.detail || 'Server error occurred');
      } else {
        setError(err.message || 'Failed to connect to the prediction server');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="bg-primary p-3 rounded-xl shadow-lg shadow-primary/30">
              <Anchor className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight font-display">SustainCast <span className="text-primary">Fisheries</span></h1>
              <p className="text-slate-500 font-medium mt-1">Machine Learning Net Profit Prediction Engine</p>
            </div>
          </div>
          <div className="md:flex flex-1 justify-end pr-4">
            <nav className="flex flex-wrap items-center gap-6">
              <Link to="/" className="text-slate-600 hover:text-primary transition-colors text-sm font-medium">Home</Link>
              <Link to="/dashboard" className="text-slate-600 hover:text-primary transition-colors text-sm font-medium">Dashboard</Link>
              <Link to="/predict" className="text-primary hover:text-blue-700 transition-colors text-sm font-medium">Predict Net Profit</Link>
              <Link to="/predict-catch" className="text-slate-600 hover:text-primary transition-colors text-sm font-medium">Predict Estimated Catch</Link>
            </nav>
          </div>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 relative">
             {loading && (
               <div className="absolute inset-0 bg-white/50 backdrop-blur-sm z-10 rounded-2xl flex items-center justify-center border border-slate-200 shadow-sm">
                 <div className="flex flex-col items-center">
                   <div className="w-12 h-12 border-4 border-blue-200 border-t-primary rounded-full animate-spin"></div>
                   <p className="mt-4 text-primary font-medium">Running prediction model...</p>
                 </div>
               </div>
             )}
             <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
               <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center font-display">
                 <span className="bg-slate-100 rounded-full p-2 mr-3 text-slate-600 text-sm">01</span>
                 Input Features
               </h2>
               <PredictionForm onSubmit={handlePredict} loading={loading} />
             </div>
          </div>
          
          <div className="lg:col-span-1">
             <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sticky top-8">
               <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center font-display">
                 <span className="bg-slate-100 rounded-full p-2 mr-3 text-slate-600 text-sm">02</span>
                 Prediction Result
               </h2>
               <PredictionResult result={result} error={error} loading={loading} />
             </div>
          </div>
        </main>
      </div>
    </div>
  );
}
