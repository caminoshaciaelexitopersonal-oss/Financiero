
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, AreaChart, Area, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';
import { COLORS } from '../constants';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 text-white p-4 rounded-2xl shadow-2xl border border-slate-700">
        <p className="text-[10px] font-black uppercase tracking-widest text-amber-500 mb-2">{label}</p>
        <p className="text-lg font-black">{new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(payload[0].value)}</p>
        <p className="text-[9px] font-bold text-slate-400 mt-1 uppercase">Valor Total Ejecutado</p>
      </div>
    );
  }
  return null;
};

export const BudgetPieChart: React.FC<{ data: any[] }> = ({ data }) => {
  return (
    <div className="h-full flex flex-col">
       <div className="flex justify-between items-center mb-6">
         <h3 className="font-black text-slate-900 text-[10px] uppercase tracking-[0.3em] leading-none">Distribución por Meta</h3>
         <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z"/></svg>
         </div>
       </div>
       <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data.length ? data : [{name: 'Sin datos', value: 100}]}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={95}
                paddingAngle={8}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
                {!data.length && <Cell fill="#f1f5f9" />}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                verticalAlign="bottom" 
                align="center"
                iconType="circle"
                wrapperStyle={{ paddingTop: '20px', fontSize: '10px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '1px' }}
              />
            </PieChart>
          </ResponsiveContainer>
       </div>
    </div>
  );
};

export const HistoryAreaChart: React.FC<{ data: any[] }> = ({ data }) => {
  return (
    <div className="h-full">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h3 className="font-black text-slate-900 text-[10px] uppercase tracking-[0.3em] leading-none">Histórico de Gastos Acumulado</h3>
          <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase">Evolución mensual del flujo de caja</p>
        </div>
      </div>
      <div className="h-[350px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorGastos" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#F59E0B" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="#f1f5f9" />
            <XAxis 
              dataKey="name" 
              stroke="#94a3b8" 
              fontSize={9} 
              fontWeight={900}
              tickLine={false} 
              axisLine={false} 
              dy={15}
            />
            <YAxis 
              stroke="#94a3b8" 
              fontSize={9} 
              fontWeight={900}
              tickLine={false} 
              axisLine={false} 
              tickFormatter={(value) => `$${(value / 1000000).toFixed(0)}M`}
              dx={-10}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey="gastos" 
              stroke="#F59E0B" 
              fillOpacity={1} 
              fill="url(#colorGastos)" 
              strokeWidth={4}
              dot={{ r: 4, fill: '#F59E0B', strokeWidth: 2, stroke: '#fff' }}
              activeDot={{ r: 6, strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
