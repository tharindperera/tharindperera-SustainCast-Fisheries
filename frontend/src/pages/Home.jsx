import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Anchor, Menu, ArrowRight, TrendingUp, BarChart3, LineChart, Fish } from 'lucide-react';

export default function Home() {
  useEffect(() => {
    document.title = "SustainCast Fisheries | Home";
  }, []);

  return (
    <div className="bg-blue-50 dark:bg-background-dark font-body antialiased text-slate-900 dark:text-slate-100 selection:bg-primary selection:text-white dark">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
        {/* Header */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-border-dark px-4 py-3 md:px-10 sticky top-0 z-50 bg-blue-50/80 dark:bg-background-dark/80 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <Anchor className="text-primary w-8 h-8 font-bold" />
            <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight font-display tracking-tight">
              SustainCast Fisheries
            </h2>
          </div>
          <div className="hidden md:flex flex-1 justify-end gap-8">
            <nav className="flex items-center gap-6">
              <Link to="/" className="text-slate-600 dark:text-text-secondary hover:text-primary dark:hover:text-white transition-colors text-sm font-medium">Home</Link>
              <Link to="/dashboard" className="text-slate-600 dark:text-text-secondary hover:text-primary dark:hover:text-white transition-colors text-sm font-medium">Dashboard</Link>
              <Link to="/predict" className="text-slate-600 dark:text-text-secondary hover:text-primary dark:hover:text-white transition-colors text-sm font-medium">Predict Net Profit</Link>
              <Link to="/predict-catch" className="text-slate-600 dark:text-text-secondary hover:text-primary dark:hover:text-white transition-colors text-sm font-medium">Predict Estimated Catch</Link>
            </nav>
          </div>
          <button className="md:hidden text-slate-900 dark:text-white">
            <Menu className="w-6 h-6" />
          </button>
        </header>

        {/* Main Content */}
        <main className="flex-1">
          {/* Hero Section */}
          <section className="w-full flex justify-center">
            <div className="w-full max-w-[1400px] p-4 md:p-6 lg:px-8 lg:py-6">
              <div
                className="relative flex min-h-[500px] flex-col gap-6 overflow-hidden rounded-2xl bg-cover bg-center bg-no-repeat items-center justify-center p-8 md:p-14 shadow-2xl shadow-primary/10"
                style={{ backgroundImage: `linear-gradient(rgba(16, 26, 34, 0.5) 0%, rgba(16, 26, 34, 0.8) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDF7ikMFrgY3fJBtSZykrsCpsHIL7Faf8-oRNgZ40xlPOBE_F1CraNtppj1vhtp5NNeqNo0VS26bHaTIsoPQaOrYgHT_JPk5vE1oEkAemctGbpRmwyOX5awkktZuO1z-2_nNGMGE-Q6mekKFeSHVxVMkUWXyzHkQuQiZIUz99FPVLo9sSyXVA0KsUaR1NQCJpO8HODx6t30zNAYNUnZEBmQleUl4BvbjUycFprilmGLRCdxg2tVzpCC7jWMYRIzjzCbYlx7-HOFYqs")` }}
              >
                <div className="flex flex-col gap-4 text-center max-w-3xl z-10">
                  <div className="inline-flex items-center justify-center gap-2 px-3 py-1 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30 text-primary text-xs font-bold uppercase tracking-wider mx-auto mb-2">
                    <TrendingUp className="w-4 h-4" /> FISHING PROFIT Analytics
                  </div>
                  <h1 className="text-white text-4xl font-black leading-tight tracking-tight font-display md:text-6xl lg:text-7xl drop-shadow-sm">
                    Predict. Optimize. <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-300">Sustain.</span>
                  </h1>
                  <h2 className="text-slate-200 text-base font-normal leading-relaxed md:text-xl max-w-2xl mx-auto">
                    Revolutionizing fisheries with profitability forecasting and productivity analysis for a sustainable ocean economy.
                  </h2>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 mt-6 z-10 w-full sm:w-auto">
                  <Link to="/predict" className="flex w-full sm:w-auto cursor-pointer items-center justify-center gap-2 rounded-full h-12 px-8 bg-primary hover:bg-blue-600 text-white text-base font-bold leading-normal transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5">
                    <TrendingUp className="w-5 h-5" />
                    <span className="truncate">Predict a Trip</span>
                  </Link>
                  <Link to="/dashboard" className="flex w-full sm:w-auto cursor-pointer items-center justify-center gap-2 rounded-full h-12 px-8 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white text-base font-bold leading-normal transition-all hover:-translate-y-0.5">
                    <BarChart3 className="w-5 h-5" />
                    <span className="truncate">Explore Dashboard</span>
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section className="px-4 py-8 md:px-8 md:py-12 lg:px-8 bg-blue-50 dark:bg-background-dark">
            <div className="max-w-7xl mx-auto flex flex-col gap-12">
              <div className="flex flex-col gap-4 text-center md:text-left">
                <h2 className="text-slate-900 dark:text-white font-display text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">
                  Intelligence for the Open Seas
                </h2>
                <p className="text-slate-600 dark:text-text-secondary text-lg font-normal leading-relaxed max-w-2xl">
                  Leveraging advanced machine learning models to transform raw data into actionable insights for sustainable operations.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Feature 1 */}
                <div className="group flex flex-col gap-6 rounded-2xl border border-slate-200 dark:border-border-dark bg-white dark:bg-surface-dark p-8 hover:scale-105 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10 hover:border-primary/50 transition-all duration-300 shadow-sm dark:shadow-none cursor-pointer">
                  <div className="h-12 w-12 rounded-xl bg-blue-500/10 dark:bg-blue-500/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                    <TrendingUp className="w-8 h-8" />
                  </div>
                  <div className="flex flex-col gap-3">
                    <h3 className="text-slate-900 dark:text-white text-xl font-bold font-display">Net Profit Prediction</h3>
                    <div className="h-1 w-12 bg-primary rounded-full"></div>
                    <p className="text-slate-600 dark:text-text-secondary text-base leading-relaxed">
                      Advanced Regression models forecast potential earnings per trip based on historical catch data, fuel costs, and market trends.
                    </p>
                  </div>
                </div>
                {/* Feature 2 */}
                <div className="group flex flex-col gap-6 rounded-2xl border border-slate-200 dark:border-border-dark bg-white dark:bg-surface-dark p-8 hover:scale-105 hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-500/10 hover:border-cyan-500/50 transition-all duration-300 shadow-sm dark:shadow-none cursor-pointer">
                  <div className="h-12 w-12 rounded-xl bg-cyan-500/10 dark:bg-cyan-500/20 flex items-center justify-center text-cyan-500 group-hover:scale-110 transition-transform duration-300">
                    <Fish className="w-8 h-8" />
                  </div>
                  <div className="flex flex-col gap-3">
                    <h3 className="text-slate-900 dark:text-white text-xl font-bold font-display leading-tight">Estimated Fish Catch Prediction</h3>
                    <div className="h-1 w-12 bg-cyan-500 rounded-full"></div>
                    <p className="text-slate-600 dark:text-text-secondary text-base leading-relaxed">
                      Advanced ML models predict the estimated total volume of fish catch based on weather conditions, vessel capacity, and selected active fishing zones.
                    </p>
                  </div>
                </div>
                {/* Feature 3 */}
                <div className="group flex flex-col gap-6 rounded-2xl border border-slate-200 dark:border-border-dark bg-white dark:bg-surface-dark p-8 hover:scale-105 hover:-translate-y-2 hover:shadow-xl hover:shadow-indigo-500/10 hover:border-indigo-500/50 transition-all duration-300 shadow-sm dark:shadow-none cursor-pointer">
                  <div className="h-12 w-12 rounded-xl bg-indigo-500/10 dark:bg-indigo-500/20 flex items-center justify-center text-indigo-500 group-hover:scale-110 transition-transform duration-300">
                    <LineChart className="w-8 h-8" />
                  </div>
                  <div className="flex flex-col gap-3">
                    <h3 className="text-slate-900 dark:text-white text-xl font-bold font-display">Interactive Analytics</h3>
                    <div className="h-1 w-12 bg-indigo-500 rounded-full"></div>
                    <p className="text-slate-600 dark:text-text-secondary text-base leading-relaxed">
                      Deep dive into your operational data with intuitive, interactive charts and graphs designed for better strategic decision-making.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Stat/CTA Section */}
          <section className="py-10 md:py-14 bg-[#101a22] border-y border-slate-800 mt-2">
            <div className="px-4 md:px-8 lg:px-12 mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-10">
              <div className="flex-1 space-y-6">
                <h2 className="text-white font-display text-3xl md:text-4xl font-bold">Ready to optimize your fleet?</h2>
                <p className="text-text-secondary text-lg">Join forward-thinking fisheries using data to drive sustainability and profitability.</p>
                <div className="flex gap-4 pt-2">
                  <div className="flex flex-col">
                    <span className="text-3xl font-bold text-primary">93%</span>
                    <span className="text-sm text-text-secondary">Accuracy Rate</span>
                  </div>
                  <div className="w-px bg-border-dark"></div>
                  <div className="flex flex-col">
                    <span className="text-3xl font-bold text-primary">12k+</span>
                    <span className="text-sm text-text-secondary">Trips Analyzed</span>
                  </div>
                </div>
              </div>
              <div className="flex-shrink-0">
                <Link to="/predict" className="flex flex-row items-center justify-center gap-2 rounded-lg h-14 px-8 bg-white text-background-dark hover:bg-slate-100 text-lg font-bold transition-colors">
                  Get Started Now
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
