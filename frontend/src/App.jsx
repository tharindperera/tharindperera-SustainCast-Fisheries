import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import PredictNetProfit from './pages/PredictNetProfit';
import PredictCatch from './pages/PredictCatch';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<div className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100"><Dashboard /></div>} />
        <Route path="/predict" element={<div className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100"><PredictNetProfit /></div>} />
        <Route path="/predict-catch" element={<div className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100"><PredictCatch /></div>} />
      </Routes>
    </Router>
  );
}

export default App;
