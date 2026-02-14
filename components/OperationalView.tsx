
import React, { useMemo } from 'react';
import { ActividadOperativa, MetaGeneral, PrestadorTuristico, CaracterizacionPoblacion } from '../types';
import { STATUS_COLORS } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine, PieChart, Pie, Legend } from 'recharts';

interface OperationalViewProps {
  metas: MetaGeneral[];
  actividades: ActividadOperativa[];
  prestadores: PrestadorTuristico[];
  caracterizaciones: CaracterizacionPoblacion[];
  selectedYear: number;
}

const OperationalView: React.FC<OperationalViewProps> = ({ metas, actividades, prestadores, caracterizaciones, selectedYear }) => {
  // Filter activities for the selected year
  const filteredActivities = useMemo(() => 
    actividades.filter(a => a.anio === selectedYear),
  [actividades, selectedYear]);

  // Calculate statistics for the pie chart
  const stats = useMemo(() => {
    const total = filteredActivities.length;
    if (total === 0) return [];
    
    const completed = filteredActivities.filter(a => a.estado === 'COMPLETADA').length;
    const inProcess = filteredActivities.filter(a => a.estado === 'EN_PROCESO').length;
    const pending = filteredActivities.filter(a => a.estado === 'PENDIENTE').length;
    const delayed = filteredActivities.filter(a => a.estado === 'RETRASADA').length;
    
    return [
      { name: 'Completada', value: completed, color: STATUS_COLORS.COMPLETADA },
      { name: 'En Proceso', value: inProcess, color: STATUS_COLORS.EN_PROCESO },
      { name: 'Pendiente', value: pending, color: STATUS_COLORS.PENDIENTE },
      { name: 'Retrasada', value: delayed, color: STATUS_COLORS.RETRASADA },
    ].filter(s => s.value > 0);
  }, [filteredActivities]);

  // Calculate average progress by Meta
  const progressByMeta = useMemo(() => {
    return metas.filter(m => m.anio === selectedYear).map(m => {
      const metaActs = filteredActivities.filter(a => a.metaId === m.id);
      const avgProgress = metaActs.length > 0 
        ? metaActs.reduce((acc, curr) => acc + curr.progreso, 0) / metaActs.length 
        : 0;
      return {
        name: `Meta ${m.id}`,
        progreso: Math.round(avgProgress)
      };
    });
  }, [metas, filteredActivities, selectedYear]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-[2rem] shadow-xl border border-slate-100">
          <h3 className="font-black text-slate-900 uppercase text-xs mb-6 tracking-widest">Estado del Plan de Acción</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {stats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-[2rem] shadow-xl border border-slate-100">
          <h3 className="font-black text-slate-900 uppercase text-xs mb-6 tracking-widest">Progreso Promedio por Meta</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={progressByMeta}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={10} />
                <YAxis axisLine={false} tickLine={false} fontSize={10} domain={[0, 100]} />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="progreso" radius={[10, 10, 0, 0]}>
                  {progressByMeta.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill="#10b981" />
                  ))}
                </Bar>
                <ReferenceLine y={100} stroke="#cbd5e1" strokeDasharray="3 3" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] shadow-xl border border-slate-100 overflow-hidden">
        <div className="p-8 bg-slate-50 border-b border-slate-100">
           <h3 className="font-black text-slate-900 uppercase text-xs tracking-widest">Listado de Actividades Operativas</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead className="bg-white text-slate-400 font-black uppercase text-[10px] border-b border-slate-50">
              <tr>
                <th className="px-8 py-5">Actividad</th>
                <th className="px-8 py-5">Responsable</th>
                <th className="px-8 py-5">Fecha Entrega</th>
                <th className="px-8 py-5">Estado</th>
                <th className="px-8 py-5">Progreso</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredActivities.length > 0 ? filteredActivities.map(act => (
                <tr key={act.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-8 py-5 font-bold text-slate-700">{act.descripcion}</td>
                  <td className="px-8 py-5 text-slate-500">{act.responsable}</td>
                  <td className="px-8 py-5 text-slate-500 font-mono">{act.fechaEntrega}</td>
                  <td className="px-8 py-5">
                    <span className="px-3 py-1 rounded-full text-[9px] font-black uppercase text-white" style={{backgroundColor: STATUS_COLORS[act.estado as keyof typeof STATUS_COLORS]}}>
                      {act.estado}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                        <div className="h-full bg-amber-500 transition-all duration-1000" style={{width: `${act.progreso}%`}}></div>
                      </div>
                      <span className="text-[10px] font-black text-slate-400 w-8">{act.progreso}%</span>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={5} className="p-20 text-center text-slate-400 italic font-medium">No hay actividades programadas para este periodo.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default OperationalView;
