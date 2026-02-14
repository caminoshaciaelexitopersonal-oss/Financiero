
import React, { useState } from 'react';
import { Compromiso } from '../types';

interface RubroRow {
  rubro: string;
  fuente: string;
  descripcion: string;
  apropiacion: number;
  gastos: number;
  ejecucion: number;
  compromisos: Compromiso[];
}

interface BudgetTableProps {
  rows: RubroRow[];
}

const BudgetTable: React.FC<BudgetTableProps> = ({ rows }) => {
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  const formatCurrency = (val: number) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="bg-white h-full flex flex-col">
      <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
        <div>
          <h3 className="font-black text-slate-900 uppercase tracking-tighter text-lg">Estructura de Rubros y Fuentes</h3>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Detalle de apropiaciones vs compromisos reales</p>
        </div>
        <div className="flex gap-2">
           <div className="flex items-center gap-2 px-3 py-1 bg-green-50 text-green-600 rounded-full text-[9px] font-black uppercase border border-green-100">Vigente</div>
           <div className="flex items-center gap-2 px-3 py-1 bg-amber-50 text-amber-600 rounded-full text-[9px] font-black uppercase border border-amber-100">En Gasto</div>
        </div>
      </div>
      
      <div className="overflow-x-auto flex-1">
        <table className="w-full text-left text-sm border-collapse">
          <thead className="bg-white text-slate-400 uppercase text-[10px] font-black border-b border-slate-100 sticky top-0 z-10">
            <tr>
              <th className="px-8 py-5">Rubro / Actividad</th>
              <th className="px-8 py-5 text-center">Fuente</th>
              <th className="px-8 py-5 text-right">Apropiación</th>
              <th className="px-8 py-5 text-right">Comprometido</th>
              <th className="px-8 py-5 min-w-[150px]">Ejecución</th>
              <th className="px-8 py-5 text-center"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {rows.map((row, i) => {
              const rowId = `${row.rubro}-${row.fuente}`;
              const isExpanded = expandedRow === rowId;
              const color = row.ejecucion > 85 ? 'bg-red-500' : row.ejecucion > 50 ? 'bg-amber-500' : 'bg-emerald-500';
              
              return (
                <React.Fragment key={rowId}>
                  <tr 
                    onClick={() => setExpandedRow(isExpanded ? null : rowId)}
                    className={`group cursor-pointer transition-all ${isExpanded ? 'bg-amber-50/50' : 'hover:bg-slate-50/80'}`}
                  >
                    <td className="px-8 py-6">
                      <div className="font-black text-slate-900 group-hover:text-amber-600 transition-colors">{row.rubro}</div>
                      <div className="text-[11px] font-medium text-slate-400 truncate max-w-[280px]">{row.descripcion}</div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-xl text-[10px] font-black border border-slate-200 uppercase">
                        {row.fuente}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right font-black text-slate-700">{formatCurrency(row.apropiacion)}</td>
                    <td className="px-8 py-6 text-right font-black text-amber-600">{formatCurrency(row.gastos)}</td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-3">
                        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-700 ease-out ${color}`}
                            style={{ width: `${Math.min(row.ejecucion, 100)}%` }}
                          ></div>
                        </div>
                        <span className="text-[11px] font-black text-slate-500 w-10">{row.ejecucion.toFixed(1)}%</span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-center">
                       <svg className={`w-5 h-5 text-slate-300 transition-transform ${isExpanded ? 'rotate-180 text-amber-500' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" /></svg>
                    </td>
                  </tr>
                  
                  {isExpanded && (
                    <tr className="bg-slate-50/30">
                      <td colSpan={6} className="px-12 py-8 animate-in slide-in-from-top-2 duration-300">
                        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
                           <div className="p-6 bg-slate-900 text-amber-500 flex justify-between items-center">
                              <h4 className="font-black text-[10px] uppercase tracking-widest">Detalle de Compromisos / Contratación Asociada</h4>
                              <span className="text-[9px] text-slate-400 font-bold uppercase">{row.compromisos.length} Registros Encontrados</span>
                           </div>
                           <div className="overflow-x-auto">
                              <table className="w-full text-left text-[11px]">
                                 <thead className="bg-slate-50 text-slate-400 font-black uppercase border-b border-slate-100">
                                    <tr>
                                       <th className="px-6 py-4">N° Contrato</th>
                                       <th className="px-6 py-4">Contratista</th>
                                       <th className="px-6 py-4">Modalidad</th>
                                       <th className="px-6 py-4">Objeto</th>
                                       <th className="px-6 py-4 text-right">Valor Total</th>
                                    </tr>
                                 </thead>
                                 <tbody className="divide-y divide-slate-50">
                                    {row.compromisos.length > 0 ? row.compromisos.map(c => (
                                       <tr key={c.id} className="hover:bg-amber-50/20">
                                          <td className="px-6 py-4 font-black text-slate-900">{c.numeroContrato}</td>
                                          <td className="px-6 py-4 font-bold text-amber-700">{c.contratista}</td>
                                          <td className="px-6 py-4"><span className="px-2 py-0.5 bg-slate-100 rounded-md text-[9px] font-black">{c.modalidad}</span></td>
                                          <td className="px-6 py-4 text-slate-500 italic max-w-xs truncate">{c.objeto}</td>
                                          <td className="px-6 py-4 text-right font-black text-slate-900">{formatCurrency(c.valorTotal)}</td>
                                       </tr>
                                    )) : (
                                      <tr><td colSpan={5} className="p-10 text-center text-slate-400 font-bold italic">No hay compromisos legalizados para este rubro aún.</td></tr>
                                    )}
                                 </tbody>
                              </table>
                           </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BudgetTable;
