import React, { useState } from 'react';

const INITIAL_STATE = {
  fuelCostLKR: 150000,
  allowedOffshoreDays: 7,
  crew_size: 5,
  boat_length_ft: 35,
  distance_km: 50,
  engine_hp: 150,
  vessel_choice: 'class',
  wave_m: 2.0,
  estimatedRainfall_mm: 5.0,
  wind_kph: 15.0,
  visibilityDistance_km: 10.0,
  fishingZone: 'Zone_11'
};

export default function PredictionForm({ onSubmit, loading }) {
  const [formData, setFormData] = useState(INITIAL_STATE);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    // ensure range or number is float
    const parsedValue = type === 'number' || type === 'range' ? parseFloat(value) : value;
    setFormData(prev => ({ ...prev, [name]: parsedValue }));
  };

  const handleTestAutofill = () => {
    setFormData({
      fuelCostLKR: 850000,
      allowedOffshoreDays: 12,
      crew_size: 8,
      boat_length_ft: 45,
      distance_km: 120,
      engine_hp: 250,
      vessel_choice: 'type',
      wave_m: 3.2,
      estimatedRainfall_mm: 12.5,
      wind_kph: 25.4,
      visibilityDistance_km: 8.5,
      fishingZone: 'Zone_4'
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const inputStyle = "w-full rounded-lg border-slate-300 border px-4 py-2 bg-white focus:ring-2 focus:ring-primary focus:border-primary transition-colors shadow-sm outline-none";
  const labelStyle = "block text-sm font-medium text-slate-700 mb-1";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className={labelStyle}>Fuel Cost (LKR)</label>
          <input type="number" name="fuelCostLKR" value={formData.fuelCostLKR} onChange={handleChange} min={862} max={3850000} step="0.01" className={inputStyle} required />
        </div>

        <div>
          <div className="flex justify-between text-sm font-medium text-slate-700 mb-1">
            <label>Offshore Days</label>
            <span className="text-primary font-semibold">{formData.allowedOffshoreDays}</span>
          </div>
          <input type="range" name="allowedOffshoreDays" value={formData.allowedOffshoreDays} onChange={handleChange} min={1} max={15} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary" />
        </div>

        <div>
          <label className={labelStyle}>Crew Size</label>
          <input type="number" name="crew_size" value={formData.crew_size} onChange={handleChange} min={1} max={12} className={inputStyle} required />
        </div>

        <div>
          <label className={labelStyle}>Boat Length (ft)</label>
          <input type="number" name="boat_length_ft" value={formData.boat_length_ft} onChange={handleChange} min={20} max={55} className={inputStyle} required />
        </div>

        <div>
          <label className={labelStyle}>Distance (km)</label>
          <input type="number" name="distance_km" value={formData.distance_km} onChange={handleChange} min={0.003} max={180.47} step="0.001" className={inputStyle} required />
        </div>

        <div>
          <label className={labelStyle}>Engine (HP)</label>
          <input type="number" name="engine_hp" value={formData.engine_hp} onChange={handleChange} min={1} max={345} className={inputStyle} required />
        </div>

        <div>
          <label className={labelStyle}>Vessel Choice</label>
          <select name="vessel_choice" value={formData.vessel_choice} onChange={handleChange} className={inputStyle} required>
             <option value="class">Class</option>
             <option value="type">Type</option>
          </select>
        </div>

        <div>
          <label className={labelStyle}>Wave Height (m)</label>
          <input type="number" name="wave_m" value={formData.wave_m} onChange={handleChange} min={1} max={3.98} step="0.01" className={inputStyle} required />
        </div>

        <div>
          <label className={labelStyle}>Estimated Rainfall (mm)</label>
          <input type="number" name="estimatedRainfall_mm" value={formData.estimatedRainfall_mm} onChange={handleChange} min={0} max={38.2} step="0.1" className={inputStyle} required />
        </div>

        <div>
          <label className={labelStyle}>Wind Speed (kph)</label>
          <input type="number" name="wind_kph" value={formData.wind_kph} onChange={handleChange} min={3.0} max={67.24} step="0.01" className={inputStyle} required />
        </div>

        <div>
           <label className={labelStyle}>Visibility Distance (km)</label>
           <input type="number" name="visibilityDistance_km" value={formData.visibilityDistance_km} onChange={handleChange} min={0.4} max={22.25} step="0.01" className={inputStyle} required />
        </div>

        <div>
          <label className={labelStyle}>Fishing Zone</label>
          <select name="fishingZone" value={formData.fishingZone} onChange={handleChange} className={inputStyle} required>
             {['Zone_0', 'Zone_1', 'Zone_2', 'Zone_3', 'Zone_4', 'Zone_5', 'Zone_6', 'Zone_7', 'Zone_8', 'Zone_9', 'Zone_10', 'Zone_11', 'Zone_12', 'Zone_13', 'Zone_14'].map(zone => (
               <option key={zone} value={zone}>{zone.replace('_', ' ')}</option>
             ))}
          </select>
        </div>
      </div>
      
      <div className="flex gap-4 pt-4 mt-2 border-t border-slate-100">
        <button
          type="button"
          onClick={handleTestAutofill}
          className="flex-1 py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-colors outline-none focus:ring-2 focus:ring-slate-300"
        >
          Autofill Test Data
        </button>
        <button
          type="submit"
          className="flex-[2] py-3 px-4 bg-primary hover:bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-primary/30 transition-colors outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
          disabled={loading}
        >
          {loading ? 'Predicting...' : 'Predict Net Profit'}
        </button>
      </div>
    </form>
  )
}
