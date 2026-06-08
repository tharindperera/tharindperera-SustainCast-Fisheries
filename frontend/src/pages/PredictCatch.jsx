import React, { useEffect } from 'react';
import { Anchor, Wrench, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PredictCatch() {
  useEffect(() => {
    document.title = "SustainCast Fisheries | Future Improvements";
  }, []);

  return (
    <div className="min-h-screen bg-blue-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header - Kept for navigation consistency */}
        <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="bg-primary p-3 rounded-xl shadow-lg shadow-primary/30">
              <Anchor className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight font-display">
                SustainCast <span className="text-primary">Fisheries</span>
              </h1>
              <p className="text-slate-500 font-medium mt-1">Predict Estimated Catch Engine</p>
            </div>
          </div>
          <div className="md:flex flex-1 justify-end pr-4">
            <nav className="flex flex-wrap items-center gap-6">
              <Link to="/" className="text-slate-600 hover:text-primary transition-colors text-sm font-medium">Home</Link>
              <Link to="/dashboard" className="text-slate-600 hover:text-primary transition-colors text-sm font-medium">Dashboard</Link>
              <Link to="/predict" className="text-slate-600 hover:text-primary transition-colors text-sm font-medium">Predict Net Profit</Link>
              <Link to="/predict-catch" className="text-primary hover:text-blue-700 transition-colors text-sm font-medium">Predict Estimated Catch</Link>
            </nav>
          </div>
        </header>

        {/* New "Coming Soon" Main Content */}
        <main className="mt-16 flex flex-col items-center justify-center text-center px-4">
          <div className="bg-white p-10 md:p-16 rounded-3xl shadow-sm border border-slate-200 max-w-2xl w-full relative overflow-hidden">

            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-400 via-primary to-blue-600"></div>

            <div className="flex justify-center mb-8">
              <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100">
                <Wrench className="w-12 h-12 text-primary animate-pulse" />
              </div>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4 font-display">
              Models Undergoing Upgrades
            </h2>

            <p className="text-lg text-slate-500 mb-10 leading-relaxed max-w-xl mx-auto">
              We are currently fine-tuning our machine learning models to provide you with even more accurate, data-driven catch estimates. This feature will be available in a future update.
            </p>

            <div className="inline-flex items-center space-x-2 bg-blue-50 text-primary px-6 py-3 rounded-full font-semibold border border-blue-100 shadow-sm">
              <Sparkles className="w-5 h-5" />
              <span>Stay Tuned!</span>
            </div>

            <div className="mt-10">
              <Link
                to="/dashboard"
                className="text-slate-500 hover:text-primary font-medium text-sm transition-colors underline underline-offset-4"
              >
                Return to Dashboard
              </Link>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}