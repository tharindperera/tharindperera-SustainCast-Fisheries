import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Papa from 'papaparse';
import {
  Anchor, TrendingUp, Fish, Activity, ShieldCheck,
  BarChart2, Filter, Settings2, Loader2, Map as MapIcon,
  CloudLightning
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
  ResponsiveContainer, BarChart, Bar, Legend, PieChart, Pie, Cell,
  ScatterChart, Scatter, ZAxis, Treemap
} from 'recharts';

// Oceanic Theme Colors
const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#d946ef'];
const SPECIES_COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#64748b'];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function Dashboard() {
  const [rawData, setRawData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters state
  const [filters, setFilters] = useState({
    vessel_choice: 'All',
    trip_type: 'All',
    safetyCategory: 'All',
    allowedOffshoreDays: 'All',
    tripAge: 'All', // 1, 2, 3, 4
    fishingZone: 'All', // cross-filtering
  });

  const [fuelAdjustment, setFuelAdjustment] = useState(0); // Percentage: -10 to 10

  useEffect(() => {
    document.title = "Fisheries Intelligence | Dashboard";

    // Using PapaParse to fetch and parse the CSV from public folder
    Papa.parse("/train_data.csv", {
      download: true,
      header: true,
      dynamicTyping: true,
      skipEmptyLines: true,
      complete: (results) => {
        const cleanedData = results.data.filter(r => r["netProfit(LKR)"] != null).map(row => {
          const yellowfin = Number(row["catchWeightOfYellowfinTuna(kg)"]) || 0;
          const skipjack = Number(row["catchWeightOfSkipjack(kg)"]) || 0;
          const marlin = Number(row["catchWeightOfMarlin(kg)"]) || 0;
          const other = Number(row["catchWeightOfOtherFish(kg)"]) || 0;
          const totalCatch = yellowfin + skipjack + marlin + other;

          return {
            ...row,
            MonthOfDeparture: row["MonthOfDeparture"] || 1, // Fallback if 0 or null
            totalCatch,
            safetyCategory: String(row["safetyCategory"]).trim(),
            fuelCostLKR: Number(row["fuelCostLKR"]) || 0,
            netProfitOriginal: Number(row["netProfit(LKR)"]) || 0,
            variable_cost_LKR: Number(row["variable_cost_LKR"]) || 0,
            total_cost_LKR: Number(row["total_cost_LKR"]) || 0,
            revenue_LKR: Number(row["revenue_LKR"]) || 0,
            vessel_choice: String(row["vessel_choice"]),
            fishingZone: String(row["fishingZone"]),
            tripAge: Number(row["tripAge"]),
            wind_kph: Number(row["wind_kph"]) || 0
          };
        });
        setRawData(cleanedData);
        setLoading(false);
      },
      error: (err) => {
        console.error("Error loading CSV:", err);
        setLoading(false);
      }
    });
  }, []);

  // Compute filtered dataset
  const filteredData = useMemo(() => {
    return rawData.filter(row => {
      if (filters.vessel_choice !== 'All' && row.vessel_choice !== filters.vessel_choice) return false;
      if (filters.trip_type !== 'All' && row.trip_type !== filters.trip_type) return false;
      if (filters.safetyCategory !== 'All' && row.safetyCategory !== filters.safetyCategory) return false;
      if (filters.allowedOffshoreDays !== 'All' && String(row.allowedOffshoreDays) !== filters.allowedOffshoreDays) return false;
      if (filters.tripAge !== 'All' && row.tripAge !== Number(filters.tripAge)) return false;
      if (filters.fishingZone !== 'All' && row.fishingZone !== filters.fishingZone) return false;
      return true;
    }).map(row => {
      // Apply Fuel Cost Adjustment simulation
      // If fuel cost goes up by 10%, we subtract that extra cost from net profit
      const fuelCostDiff = row.fuelCostLKR * (fuelAdjustment / 100);
      return {
        ...row,
        simulatedFuelCost: row.fuelCostLKR + fuelCostDiff,
        simulatedNetProfit: row.netProfitOriginal - fuelCostDiff
      };
    });
  }, [rawData, filters, fuelAdjustment]);

  // Generate Dropdown options
  const uniqueOptions = useMemo(() => {
    return {
      vessel_choice: [...new Set(rawData.map(r => r.vessel_choice))].filter(Boolean),
      trip_type: [...new Set(rawData.map(r => r.trip_type))].filter(Boolean),
      safetyCategory: [...new Set(rawData.map(r => r.safetyCategory))].filter(Boolean),
      allowedOffshoreDays: [...new Set(rawData.map(r => String(r.allowedOffshoreDays)))].filter(Boolean).sort(),
      tripAge: [1, 2, 3, 4], // Hardcoded mostly based on specs
      fishingZone: [...new Set(rawData.map(r => r.fishingZone))].filter(Boolean)
    };
  }, [rawData]);

  // Compute KPIs
  const kpis = useMemo(() => {
    if (filteredData.length === 0) return { netProfit: 0, catchVol: 0, avgProfit: 0, fuelEff: 0, totalRevenue: 0 };

    let totalProfit = 0;
    let totalCatch = 0;
    let totalFuel = 0;
    let totalRevenue = 0;

    filteredData.forEach(r => {
      totalProfit += r.simulatedNetProfit;
      totalCatch += r.totalCatch;
      totalFuel += r.simulatedFuelCost;
      totalRevenue += r.revenue_LKR;
    });

    return {
      netProfit: totalProfit,
      catchVol: totalCatch,
      avgProfit: totalProfit / filteredData.length,
      fuelEff: totalFuel > 0 ? totalCatch / totalFuel : 0,
      totalRevenue: totalRevenue
    };
  }, [filteredData]);

  // 1. Annual Net Profit Trend + Monthly Total Catch
  const temporalData = useMemo(() => {
    // Array size 12 for months
    const monthly = Array.from({ length: 12 }, (_, i) => ({
      month: MONTHS[i],
      totalCatch: 0,
      Age1: 0, Age2: 0, Age3: 0, Age4: 0,
    }));

    filteredData.forEach(r => {
      const mIdx = r.MonthOfDeparture - 1;
      if (mIdx >= 0 && mIdx < 12) {
        monthly[mIdx].totalCatch += r.totalCatch;

        if (r.tripAge === 1) monthly[mIdx].Age1 += r.simulatedNetProfit;
        else if (r.tripAge === 2) monthly[mIdx].Age2 += r.simulatedNetProfit;
        else if (r.tripAge === 3) monthly[mIdx].Age3 += r.simulatedNetProfit;
        else if (r.tripAge === 4) monthly[mIdx].Age4 += r.simulatedNetProfit;
      }
    });
    return monthly;
  }, [filteredData]);

  // 2. Catch by Species
  const speciesData = useMemo(() => {
    let yf = 0, sj = 0, ml = 0, ot = 0;
    filteredData.forEach(r => {
      yf += Number(r["catchWeightOfYellowfinTuna(kg)"]) || 0;
      sj += Number(r["catchWeightOfSkipjack(kg)"]) || 0;
      ml += Number(r["catchWeightOfMarlin(kg)"]) || 0;
      ot += Number(r["catchWeightOfOtherFish(kg)"]) || 0;
    });
    return [
      { name: 'Yellowfin', value: yf },
      { name: 'Skipjack', value: sj },
      { name: 'Marlin', value: ml },
      { name: 'Other', value: ot }
    ];
  }, [filteredData]);

  // 3. Profit by Fishing Zone (Treemap logic)
  const zoneData = useMemo(() => {
    const map = {};
    filteredData.forEach(r => {
      const key = `${r.fishingZone}|${r.departurePortLocation}`;
      if (!map[key]) map[key] = { name: key, size: 0, profit: 0, zone: r.fishingZone, port: r.departurePortLocation };
      map[key].profit += r.simulatedNetProfit;
    });

    // Formatting for Treemap
    const formatted = Object.values(map)
      .filter(d => d.profit > 0)
      .map(d => ({ name: `${Math.round(d.profit / 1000000)}M (${d.zone})`, size: d.profit, realName: d.zone }));

    // Treemap requires [{ name, children: [...] }]
    return [{ name: "Fishing Zones", children: formatted }];
  }, [filteredData]);

  // 4. Cost vs Revenue (Sampled so UI doesn't crash)
  const costRevData = useMemo(() => {
    // Only take top 200 items for scatter by shuffling to avoid freezing
    const randomSample = [...filteredData].sort(() => 0.5 - Math.random()).slice(0, 300);
    return randomSample.map(r => ({
      cost: r.total_cost_LKR,
      revenue: r.revenue_LKR,
      vessel: r.vessel_choice
    }));
  }, [filteredData]);

  // 5. Catch-to-Cost Efficiency
  const efficiencyData = useMemo(() => {
    const map = {};
    filteredData.forEach(r => {
      if (!map[r.vessel_choice]) map[r.vessel_choice] = { cost: 0, catch: 0 };
      map[r.vessel_choice].cost += r.variable_cost_LKR;
      map[r.vessel_choice].catch += r.totalCatch;
    });

    return Object.entries(map).map(([vessel, d]) => ({
      vessel,
      costPerKg: d.catch > 0 ? d.cost / d.catch : 0
    })).sort((a, b) => a.costPerKg - b.costPerKg);
  }, [filteredData]);

  // 6. fuelCost Impact
  const fuelImpactData = useMemo(() => {
    return filteredData.slice(0, 300).map(r => ({
      fuel: r.simulatedFuelCost,
      profit: r.simulatedNetProfit
    }));
  }, [filteredData]);


  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-800 border border-slate-700 p-3 rounded-lg shadow-xl outline-none">
          <p className="text-slate-200 font-semibold mb-2">{label}</p>
          {payload.map((entry, index) => (
            <div key={`item-${index}`} className="flex items-center gap-2 text-sm text-slate-300">
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
              <span className="capitalize">{entry.name}:</span>
              <span className="font-bold">
                {entry.name.includes('Profit') || entry.name.includes('Age') || entry.name.includes('Revenue') || entry.name.includes('Cost')
                  ? `${(entry.value / 1000000).toFixed(2)}M LKR`
                  : entry.value.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-blue-400 animate-spin mx-auto mb-4" />
          <p className="text-blue-200 text-lg">Processing Fisheries Intelligence Data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans pb-10">
      {/* Navbar Overlay */}
      <div className="bg-slate-950/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-800">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <header className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2.5 rounded-xl shadow-lg shadow-blue-900/40">
                <Anchor className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                  SustainCast <span className="text-blue-400">Fisheries</span>
                </h1>
              </div>
            </div>
            <nav className="flex flex-wrap items-center gap-6">
              <Link to="/" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">Home</Link>
              <Link to="/dashboard" className="text-blue-400 bg-blue-400/10 px-3 py-1.5 rounded-lg border border-blue-400/20 text-sm font-medium">Dashboard</Link>
              <Link to="/predict" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">Predict Net Profit</Link>
              <Link to="/predict-catch" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">Predict Estimated Catch</Link>
            </nav>
          </header>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Sidebar Controls */}
        <aside className="lg:col-span-3 space-y-6">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/60 rounded-2xl p-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-teal-400"></div>
            <div className="flex items-center gap-2 mb-6">
              <Filter className="w-5 h-5 text-blue-400" />
              <h2 className="text-lg font-bold text-white tracking-wide">Command Parameters</h2>
            </div>

            <div className="space-y-5">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1.5">Vessel Class</label>
                <select name="vessel_choice" value={filters.vessel_choice} onChange={handleFilterChange} className="w-full bg-slate-900/80 border border-slate-700 text-slate-200 rounded-lg py-2.5 px-3 focus:ring-2 focus:ring-blue-500 outline-none text-sm transition-all hover:border-slate-600">
                  <option value="All">All Operations</option>
                  {uniqueOptions.vessel_choice.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1.5">Trip Type</label>
                <select name="trip_type" value={filters.trip_type} onChange={handleFilterChange} className="w-full bg-slate-900/80 border border-slate-700 text-slate-200 rounded-lg py-2.5 px-3 focus:ring-2 focus:ring-blue-500 outline-none text-sm transition-all hover:border-slate-600">
                  <option value="All">All Regions</option>
                  {uniqueOptions.trip_type.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1.5">Safety Classification</label>
                <select name="safetyCategory" value={filters.safetyCategory} onChange={handleFilterChange} className="w-full bg-slate-900/80 border border-slate-700 text-slate-200 rounded-lg py-2.5 px-3 focus:ring-2 focus:ring-blue-500 outline-none text-sm transition-all hover:border-slate-600">
                  <option value="All">All Conditions</option>
                  {uniqueOptions.safetyCategory.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1.5">Offshore Days</label>
                <select name="allowedOffshoreDays" value={filters.allowedOffshoreDays} onChange={handleFilterChange} className="w-full bg-slate-900/80 border border-slate-700 text-slate-200 rounded-lg py-2.5 px-3 focus:ring-2 focus:ring-blue-500 outline-none text-sm transition-all hover:border-slate-600">
                  <option value="All">Any Duration</option>
                  {uniqueOptions.allowedOffshoreDays.map(o => <option key={o} value={o}>{o} Days</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/60 rounded-2xl p-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-500 to-emerald-400"></div>
            <div className="flex items-center gap-2 mb-6">
              <Settings2 className="w-5 h-5 text-teal-400" />
              <h2 className="text-lg font-bold text-white tracking-wide">Predictive Scenarios</h2>
            </div>

            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Trip Age Filter</label>
                  <span className="text-xs bg-slate-700 px-2 py-0.5 rounded text-slate-300 font-mono">{filters.tripAge}</span>
                </div>
                <input
                  type="range"
                  name="tripAge"
                  min="0" max="4" step="1"
                  value={filters.tripAge === 'All' ? 0 : filters.tripAge}
                  onChange={(e) => setFilters({ ...filters, tripAge: e.target.value === "0" ? 'All' : Number(e.target.value) })}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-teal-400"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-2 font-mono">
                  <span>ALL</span><span>1Y</span><span>2Y</span><span>3Y</span><span>4Y</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Fuel Cost Modifier</label>
                  <span className={`text-xs px-2 py-0.5 rounded font-mono font-bold ${fuelAdjustment > 0 ? 'text-rose-400 bg-rose-400/10' : fuelAdjustment < 0 ? 'text-emerald-400 bg-emerald-400/10' : 'text-slate-300 bg-slate-700'}`}>
                    {fuelAdjustment > 0 ? '+' : ''}{fuelAdjustment}%
                  </span>
                </div>
                <input
                  type="range"
                  min="-20" max="20" step="5"
                  value={fuelAdjustment}
                  onChange={(e) => setFuelAdjustment(Number(e.target.value))}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-rose-400"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-2 font-mono">
                  <span>-20%</span><span>0%</span><span>+20%</span>
                </div>
                <p className="text-xs text-slate-500 mt-2 italic flex gap-1.5 items-start">
                  <Activity className="w-3.5 h-3.5 inline mt-0.5 text-blue-400 shrink-0" />
                  Adjust fuel costs to instantly simulate impact on overarching net profit.
                </p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Interface */}
        <div className="lg:col-span-9 space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">

            <div className="bg-slate-800/40 hover:bg-slate-800/60 transition-colors border border-slate-700/50 p-4 rounded-xl flex flex-col justify-between">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider">Gross Revenue</h3>
                <BarChart2 className="w-4 h-4 text-blue-400" />
              </div>
              <p className="text-2xl font-bold text-white font-mono break-all leading-tight">
                {(kpis.totalRevenue / 1000000).toFixed(2)}
                <span className="text-sm font-medium text-slate-500 ml-1">M LKR</span>
              </p>
            </div>

            <div className="bg-slate-800/40 hover:bg-slate-800/60 transition-colors border border-slate-700/50 p-4 rounded-xl flex flex-col justify-between">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider">Total Net Profit</h3>
                <TrendingUp className="w-4 h-4 text-emerald-400" />
              </div>
              <p className="text-2xl font-bold text-white font-mono break-all leading-tight">
                {(kpis.netProfit / 1000000).toFixed(2)}<span className="text-sm font-medium text-slate-500 ml-1">M LKR</span>
              </p>
            </div>

            <div className="bg-slate-800/40 hover:bg-slate-800/60 transition-colors border border-slate-700/50 p-4 rounded-xl flex flex-col justify-between">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider">Total Catch Vol</h3>
                <Fish className="w-4 h-4 text-blue-400" />
              </div>
              <p className="text-2xl font-bold text-white font-mono leading-tight">
                {(kpis.catchVol / 1000).toFixed(1)}<span className="text-sm font-medium text-slate-500 ml-1">Tons</span>
              </p>
            </div>

            <div className="bg-slate-800/40 hover:bg-slate-800/60 transition-colors border border-slate-700/50 p-4 rounded-xl flex flex-col justify-between">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider">Avg Profit / Trip</h3>
                <Activity className="w-4 h-4 text-purple-400" />
              </div>
              <p className="text-2xl font-bold text-white font-mono leading-tight">
                {(kpis.avgProfit / 1000).toFixed(1)}<span className="text-sm font-medium text-slate-500 ml-1">K LKR</span>
              </p>
            </div>

            <div className="bg-slate-800/40 hover:bg-slate-800/60 transition-colors border border-slate-700/50 p-4 rounded-xl flex flex-col justify-between">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1" title="Catch Weight per LKR of Fuel Cost">Fuel Eff <span className="text-[10px] bg-slate-700 px-1 rounded">i</span></h3>
                <Settings2 className="w-4 h-4 text-amber-400" />
              </div>
              <p className="text-2xl font-bold text-white font-mono leading-tight">
                {(kpis.fuelEff * 1000).toFixed(2)}<span className="text-xs font-medium text-slate-500 ml-1 block">kg / 1K LKR</span>
              </p>
            </div>

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Annual Net Profit Trend */}
            <div className="bg-slate-800/50 border border-slate-700/60 p-5 rounded-2xl col-span-1 lg:col-span-2">
              <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2 mb-6">
                <TrendingUp className="w-5 h-5 text-blue-400" /> Profit Timelines by Trip Age
              </h3>
              <p className="text-xs text-slate-400 mb-6 flex items-center gap-1.5 italic">
                <Activity className="w-3.5 h-3.5 text-blue-500/70" />
                Trip Age represents the longevity of the operation, calculated as the current year minus the trip's departure year.
              </p>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={temporalData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorA1" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={COLORS[0]} stopOpacity={0.8} />
                        <stop offset="95%" stopColor={COLORS[0]} stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorA2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={COLORS[1]} stopOpacity={0.8} />
                        <stop offset="95%" stopColor={COLORS[1]} stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorA3" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={COLORS[2]} stopOpacity={0.8} />
                        <stop offset="95%" stopColor={COLORS[2]} stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorA4" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={COLORS[3]} stopOpacity={0.8} />
                        <stop offset="95%" stopColor={COLORS[3]} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="month"
                      stroke="#64748b"
                      tick={{ fill: '#94a3b8', fontSize: 12 }}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      stroke="#64748b"
                      tickFormatter={(v) => `${(v / 1000000).toFixed(0)}M`}
                      tick={{ fill: '#94a3b8', fontSize: 12 }}
                      tickLine={false}
                      axisLine={false}
                    />
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                    <RechartsTooltip content={<CustomTooltip />} />
                    <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '12px' }} />

                    <Area
                      type="monotone"
                      stackId="1"
                      dataKey="Age1"
                      name="Age 1 Profit"
                      stroke={COLORS[0]}
                      fill="url(#colorA1)"
                    />
                    <Area
                      type="monotone"
                      stackId="1"
                      dataKey="Age2"
                      name="Age 2 Profit"
                      stroke={COLORS[1]}
                      fill="url(#colorA2)"
                    />
                    <Area
                      type="monotone"
                      stackId="1"
                      dataKey="Age3"
                      name="Age 3 Profit"
                      stroke={COLORS[2]}
                      fill="url(#colorA3)"
                    />
                    <Area
                      type="monotone"
                      stackId="1"
                      dataKey="Age4"
                      name="Age 4 Profit"
                      stroke={COLORS[3]}
                      fill="url(#colorA4)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Monthly Total Catch */}
            <div className="bg-slate-800/50 border border-slate-700/60 p-5 rounded-2xl">
              <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2 mb-6">
                <Fish className="w-5 h-5 text-teal-400" /> Harvest Volumes
              </h3>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={temporalData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                    <XAxis dataKey="month" stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 12 }} tickLine={false} axisLine={false} />
                    <YAxis stroke="#64748b" tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} tick={{ fill: '#94a3b8', fontSize: 12 }} tickLine={false} axisLine={false} />
                    <RechartsTooltip cursor={{ fill: '#334155', opacity: 0.4 }} content={<CustomTooltip />} />
                    <Bar dataKey="totalCatch" name="Total Catch (kg)" fill="#0d9488" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Species Composition */}
            <div className="bg-slate-800/50 border border-slate-700/60 p-5 rounded-2xl">
              <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2 mb-6">
                <PieChart className="w-5 h-5 text-purple-400" /> Species Breakdown
              </h3>
              <div className="h-[250px] w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={speciesData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80} // Slightly reduced to give labels more room
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                      // Added label logic here
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      labelLine={{ stroke: '#64748b', strokeWidth: 1 }}
                    >
                      {speciesData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={SPECIES_COLORS[index % SPECIES_COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <RechartsTooltip content={<CustomTooltip />} />
                    <Legend
                      layout="horizontal"
                      verticalAlign="bottom"
                      align="center"
                      wrapperStyle={{ fontSize: '12px', paddingTop: '20px' }}
                      iconType="circle"
                    />
                  </PieChart>
                </ResponsiveContainer>

              </div>
            </div>

            {/* Geographical Zones (Interactive) */}
            <div className="bg-slate-800/50 border border-slate-700/60 p-5 rounded-2xl">
              <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2 mb-2">
                <MapIcon className="w-5 h-5 text-indigo-400" /> Zone Yield Operations
              </h3>
              <p className="text-xs text-slate-400 mb-4">Clicking a region below directly updates the dashboard's holistic data feed.</p>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <Treemap
                    data={zoneData}
                    dataKey="size"
                    aspectRatio={4 / 3}
                    stroke="#1e293b"
                    fill="#2563eb"
                    onClick={(e) => {
                      if (e.realName) setFilters({ ...filters, fishingZone: e.realName });
                    }}
                    style={{ cursor: 'pointer' }}
                  >
                    <RechartsTooltip content={<CustomTooltip />} />
                  </Treemap>
                </ResponsiveContainer>
              </div>
              {filters.fishingZone !== 'All' && (
                <div className="mt-3 flex justify-end">
                  <button onClick={() => setFilters({ ...filters, fishingZone: 'All' })} className="text-xs bg-slate-700 hover:bg-slate-600 text-white px-3 py-1.5 rounded-md transition-colors">
                    Clear Zone Filter
                  </button>
                </div>
              )}
            </div>

            {/* Cost vs Revenue Scatter */}
            <div className="bg-slate-800/50 border border-slate-700/60 p-5 rounded-2xl">
              <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2 mb-6">
                <BarChart2 className="w-5 h-5 text-rose-400" /> Cost/Revenue Quadrants
              </h3>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart margin={{ top: 10, right: 20, bottom: 0, left: -20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis type="number" dataKey="cost" name="Total Cost" stroke="#64748b" tickFormatter={v => `${(v / 1000).toFixed(0)}k`} tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis type="number" dataKey="revenue" name="Revenue" stroke="#64748b" tickFormatter={v => `${(v / 1000000).toFixed(1)}M`} tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <ZAxis type="category" dataKey="vessel" name="Vessel" />
                    <RechartsTooltip cursor={{ strokeDasharray: '3 3', stroke: '#cbd5e1' }} content={<CustomTooltip />} />
                    <Scatter name="Operations" data={costRevData} fill="#f43f5e" fillOpacity={0.6} >
                      {costRevData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Scatter>
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Weather Impact Correllation */}
            <div className="bg-slate-800/50 border border-slate-700/60 p-5 rounded-2xl">
              <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2 mb-6">
                <CloudLightning className="w-5 h-5 text-amber-300" /> Fuel Cost vs. Net Profit Correlation
              </h3>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart margin={{ top: 10, right: 20, bottom: 0, left: -20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis
                      type="number"
                      dataKey="fuel"
                      name="Fuel Cost"
                      stroke="#64748b"
                      tickFormatter={v => `${(v / 1000).toFixed(0)}k`} // Format as Thousands
                      tick={{ fill: '#94a3b8', fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      type="number"
                      dataKey="profit"
                      name="Net Profit"
                      stroke="#64748b"
                      tickFormatter={v => `${(v / 1000000).toFixed(1)}M`}
                      tick={{ fill: '#94a3b8', fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <RechartsTooltip cursor={{ strokeDasharray: '3 3' }} content={<CustomTooltip />} />
                    <Scatter
                      name="Trips"
                      data={fuelImpactData}
                      fill="#fcd34d"
                      fillOpacity={0.5}
                    />
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
