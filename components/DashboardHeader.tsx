
import React from 'react';
import { MonthNames } from '../types';

interface DashboardHeaderProps {
  selectedYear: number;
  selectedMonth: number;
  onYearChange: (year: number) => void;
  onMonthChange: (month: number) => void;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  selectedYear,
  selectedMonth,
  onYearChange,
  onMonthChange
}) => {
  const years = [2026, 2027, 2028, 2029, 2030, 2031];
  const months = Object.entries(MonthNames)
    .filter(([key]) => isNaN(Number(key)))
    .map(([name, value]) => ({ name, value: Number(value) }));

  return (
    <header className="mb-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-amber-100">
        <div>
          <h1 className="text-2xl font-bold text-amber-900">Dashboard de Ejecución Presupuestal</h1>
          <p className="text-amber-700 text-sm">Dirección de Turismo - Puerto Gaitán</p>
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="flex flex-col">
            <label className="text-xs font-semibold text-amber-800 uppercase mb-1">Año Seleccionado</label>
            <select 
              value={selectedYear}
              onChange={(e) => onYearChange(Number(e.target.value))}
              className="bg-amber-50 border border-amber-200 text-amber-900 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all font-bold"
            >
              {years.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto pb-2">
        <div className="flex gap-2 min-w-max">
          {months.map(({ name, value }) => (
            <button
              key={value}
              onClick={() => onMonthChange(value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-sm border ${
                selectedMonth === value 
                ? 'bg-amber-500 text-white border-amber-600 scale-105 z-10' 
                : 'bg-white text-amber-800 border-amber-100 hover:bg-amber-50'
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
