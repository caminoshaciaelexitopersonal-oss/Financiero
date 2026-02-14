
import React from 'react';

interface KPICardProps {
  label: string;
  value: number;
  suffix?: string;
  colorClass: string;
  icon?: React.ReactNode;
  isPositive?: boolean;
}

const KPICard: React.FC<KPICardProps> = ({ label, value, suffix = "", colorClass, icon, isPositive = true }) => {
  const formatted = new Intl.NumberFormat('es-CO', {
    style: suffix ? 'decimal' : 'currency',
    currency: 'COP',
    maximumFractionDigits: suffix ? 2 : 0
  }).format(value);

  return (
    <div className="bg-white bi-card p-7 rounded-[2.2rem] flex flex-col justify-between hover:translate-y-[-5px] transition-all duration-300 group">
      <div className="flex items-center justify-between mb-6">
        <span className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] group-hover:text-slate-600 transition-colors">{label}</span>
        <div className={`w-12 h-12 rounded-2xl ${colorClass} bg-opacity-10 flex items-center justify-center text-xl shadow-inner`}>
          {icon}
        </div>
      </div>
      <div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-black text-slate-900 tracking-tighter">{formatted}</span>
          {suffix && <span className="text-sm font-black text-slate-400 uppercase tracking-widest">{suffix}</span>}
        </div>
        <div className="mt-3 flex items-center gap-2">
           <div className={`w-2 h-2 rounded-full ${isPositive ? 'bg-emerald-500' : 'bg-rose-500'} animate-pulse`}></div>
           <span className="text-[9px] font-black uppercase text-slate-400 tracking-widest">En Tiempo Real</span>
        </div>
      </div>
    </div>
  );
};

interface KPIContainerProps {
  presupuesto: number;
  adiciones: number;
  gastos: number;
  disponible: number;
  ejecucion: number;
}

export const KPIContainer: React.FC<KPIContainerProps> = ({
  presupuesto,
  adiciones,
  gastos,
  disponible,
  ejecucion
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-8">
      <KPICard 
        label="Presupuesto Vigente" 
        value={presupuesto} 
        colorClass="bg-blue-500 text-blue-600"
        icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2.5" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>}
      />
      <KPICard 
        label="Adiciones Netas" 
        value={adiciones} 
        colorClass="bg-indigo-500 text-indigo-600"
        icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2.5" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>}
      />
      <KPICard 
        label="Comprometido (CRP)" 
        value={gastos} 
        colorClass="bg-amber-500 text-amber-600"
        icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg>}
      />
      <KPICard 
        label="Saldo Disponible" 
        value={disponible} 
        colorClass="bg-emerald-500 text-emerald-600"
        icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>}
      />
      <KPICard 
        label="Eficiencia Gasto" 
        value={ejecucion} 
        suffix="%" 
        colorClass="bg-rose-500 text-rose-600"
        isPositive={ejecucion < 95}
        icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2.5" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>}
      />
    </div>
  );
};
