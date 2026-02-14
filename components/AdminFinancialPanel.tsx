
import React, { useState } from 'react';
import { Apropiacion, Compromiso, MetaGeneral, RubroMaestro, FuenteMaestra, TipoMovimiento, MonthNames } from '../types';

interface AdminFinancialPanelProps {
  metas: MetaGeneral[];
  rubros: RubroMaestro[];
  fuentes: FuenteMaestra[];
  apropiaciones: Apropiacion[];
  compromisos: Compromiso[];
  selectedYear: number;
  onAddMeta: (meta: MetaGeneral) => void;
  onUpdateMeta: (meta: MetaGeneral) => void;
  onDeleteMeta: (id: string) => void;
  onAddRubro: (rubro: RubroMaestro) => void;
  onUpdateRubro: (rubro: RubroMaestro) => void;
  onDeleteRubro: (codigo: string) => void;
  onAddFuente: (fuente: FuenteMaestra) => void;
  onUpdateFuente: (oldCode: string, newCode: string) => void;
  onDeleteFuente: (codigo: string) => void;
  onAddApropiacion: (aprop: Apropiacion) => void;
  onAddCompromiso: (comp: Compromiso) => void;
  onDeleteAprop: (id: string) => void;
  onDeleteCompromiso: (id: string) => void;
  onClose: () => void;
}

const AdminFinancialPanel: React.FC<AdminFinancialPanelProps> = ({ 
  metas, rubros, fuentes, apropiaciones, compromisos, selectedYear,
  onAddMeta, onUpdateMeta, onDeleteMeta, onAddRubro, onUpdateRubro, onDeleteRubro,
  onAddFuente, onUpdateFuente, onDeleteFuente, onAddApropiacion, onAddCompromiso, 
  onDeleteAprop, onDeleteCompromiso, onClose 
}) => {
  type TabType = 'apropiaciones' | 'compromisos' | 'fuentes' | 'rubros' | 'metas';
  const [activeTab, setActiveTab] = useState<TabType>('apropiaciones');

  // Form States
  const [apropForm, setApropForm] = useState({ tipo: 'INICIAL' as TipoMovimiento, valor: 0, rubro: '', fuente: '', metaId: '', mes: 1 });
  const [compForm, setCompForm] = useState({ rubro: '', numContrato: '', contratista: '', valor: 0, metaId: '', duracion: 1, mesInicio: 1, modalidad: 'Contratación Directa', objeto: '', fuente: '' });
  const [metaForm, setMetaForm] = useState({ id: '', nombre: '' });
  const [rubroForm, setRubroForm] = useState({ codigo: '', descripcion: '' });
  const [fuenteForm, setFuenteForm] = useState({ codigo: '' });

  const months = Object.entries(MonthNames).filter(([k]) => isNaN(Number(k)));
  const formatCurrency = (val: number) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-200 overflow-hidden flex flex-col h-[85vh] animate-in zoom-in-95 duration-500">
      {/* Header Premium */}
      <div className="bg-slate-900 text-white p-8 flex flex-col md:flex-row justify-between items-center gap-6 shrink-0 border-b-4 border-emerald-500">
        <div className="flex items-center gap-6">
          <div className="bg-emerald-500 p-4 rounded-3xl text-slate-900 shadow-2xl">
             <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeWidth="2.5"/></svg>
          </div>
          <div>
            <h2 className="font-black text-2xl uppercase tracking-tighter">Administración Financiera</h2>
            <p className="text-emerald-400 text-[10px] font-black uppercase tracking-[0.4em] mt-1">Gaitán BI — Control Maestro de Recursos</p>
          </div>
        </div>
        <button onClick={onClose} className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-900 rounded-2xl transition-all shadow-xl font-black uppercase text-xs">
          Guardar y Salir
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-100 bg-slate-50 overflow-x-auto no-scrollbar shrink-0">
        {(['apropiaciones', 'compromisos', 'fuentes', 'rubros', 'metas'] as const).map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} className={`px-10 py-6 text-[10px] font-black uppercase tracking-[0.2em] transition-all border-b-4 whitespace-nowrap ${activeTab === tab ? 'border-emerald-500 text-slate-900 bg-white shadow-inner' : 'border-transparent text-slate-400 hover:text-slate-600'}`}>
            {tab}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-10 space-y-12 no-scrollbar bg-white">
        
        {/* METAS PANEL (CORREGIDO) */}
        {activeTab === 'metas' && (
          <div className="space-y-10 animate-in slide-in-from-bottom-8">
             <div className="bg-slate-50 p-10 rounded-[3rem] border-2 border-slate-200">
                <h3 className="text-xs font-black uppercase text-slate-900 mb-8 tracking-widest">Maestro de Metas de Inversión</h3>
                <form onSubmit={(e)=>{e.preventDefault(); onAddMeta({id: metaForm.id, nombre: metaForm.nombre, codigoProyecto: '2026-BPIN', numeroMeta: metas.length+1, anio: selectedYear}); setMetaForm({id:'', nombre:''});}} className="grid grid-cols-1 md:grid-cols-3 gap-8">
                   <input placeholder="ID Meta (Ej: 073)..." value={metaForm.id} onChange={e=>setMetaForm({...metaForm, id: e.target.value})} className="p-6 rounded-[2rem] bg-white ring-4 ring-slate-100 text-sm font-black" required />
                   <input placeholder="Nombre de la Meta..." value={metaForm.nombre} onChange={e=>setMetaForm({...metaForm, nombre: e.target.value.toUpperCase()})} className="p-6 rounded-[2rem] bg-white ring-4 ring-slate-100 text-sm font-black md:col-span-2" required />
                   <button type="submit" className="md:col-span-3 bg-slate-900 text-emerald-400 font-black text-xs uppercase py-6 rounded-[2rem] shadow-2xl">Crear Meta Institucional</button>
                </form>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {metas.map(m => (
                  <div key={m.id} className="p-8 bg-white rounded-[2rem] border border-slate-100 shadow-xl flex justify-between items-center group">
                     <div>
                        <div className="text-emerald-600 font-black text-xs">ID: {m.id}</div>
                        <div className="font-black text-slate-900 uppercase text-lg mt-1">{m.nombre}</div>
                     </div>
                     <button onClick={() => onDeleteMeta(m.id)} className="text-slate-200 hover:text-rose-500 p-4 transition-all opacity-0 group-hover:opacity-100">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" strokeWidth="2.5"/></svg>
                     </button>
                  </div>
                ))}
             </div>
          </div>
        )}

        {/* FUENTES PANEL (CORREGIDO) */}
        {activeTab === 'fuentes' && (
          <div className="space-y-10 animate-in slide-in-from-bottom-8">
             <div className="bg-blue-50/50 p-10 rounded-[3rem] border-2 border-blue-200">
                <h3 className="text-xs font-black uppercase text-blue-900 mb-8 tracking-widest">Registro de Fuentes de Financiación</h3>
                <form onSubmit={(e)=>{e.preventDefault(); onAddFuente({codigo: fuenteForm.codigo}); setFuenteForm({codigo:''});}} className="flex gap-8">
                   <input placeholder="Código de Fuente (Ej: 1028)..." value={fuenteForm.codigo} onChange={e=>setFuenteForm({codigo: e.target.value})} className="flex-1 p-6 rounded-[2rem] bg-white ring-4 ring-blue-100 text-sm font-black" required />
                   <button type="submit" className="bg-blue-600 text-white font-black text-xs uppercase px-14 py-6 rounded-[2rem] shadow-2xl">Crear Fuente</button>
                </form>
             </div>
             <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {fuentes.map(f => (
                   <div key={f.codigo} className="p-8 bg-white rounded-3xl border border-slate-100 shadow-lg text-center font-black text-slate-900 group relative">
                      {f.codigo}
                      <button onClick={() => onDeleteFuente(f.codigo)} className="absolute -top-2 -right-2 bg-rose-500 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all shadow-xl">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeWidth="3"/></svg>
                      </button>
                   </div>
                ))}
             </div>
          </div>
        )}

        {/* RUBROS PANEL (CORREGIDO) */}
        {activeTab === 'rubros' && (
          <div className="space-y-10 animate-in slide-in-from-bottom-8">
             <div className="bg-emerald-50/50 p-10 rounded-[3rem] border-2 border-emerald-200">
                <h3 className="text-xs font-black uppercase text-emerald-900 mb-8 tracking-widest">Catálogo de Rubros Presupuestales</h3>
                <form onSubmit={(e)=>{e.preventDefault(); onAddRubro(rubroForm); setRubroForm({codigo:'', descripcion:''});}} className="grid grid-cols-1 md:grid-cols-3 gap-8">
                   <input placeholder="Código Rubro..." value={rubroForm.codigo} onChange={e=>setRubroForm({...rubroForm, codigo: e.target.value})} className="p-6 rounded-[2rem] bg-white ring-4 ring-emerald-100 text-sm font-black" required />
                   <input placeholder="Descripción del Rubro..." value={rubroForm.descripcion} onChange={e=>setRubroForm({...rubroForm, descripcion: e.target.value.toUpperCase()})} className="p-6 rounded-[2rem] bg-white ring-4 ring-emerald-100 text-sm font-black md:col-span-2" required />
                   <button type="submit" className="md:col-span-3 bg-emerald-600 text-white font-black text-xs uppercase py-6 rounded-[2rem] shadow-2xl">Vincular Rubro al Sistema</button>
                </form>
             </div>
             <div className="space-y-4">
                {rubros.map(r => (
                   <div key={r.codigo} className="p-8 bg-white rounded-[2rem] border border-slate-50 shadow-xl flex justify-between items-center group hover:bg-emerald-50/30 transition-all">
                      <div className="flex gap-10 items-center">
                         <div className="bg-slate-900 text-emerald-500 px-6 py-3 rounded-2xl font-black text-xs">{r.codigo}</div>
                         <div className="font-bold text-slate-700 uppercase text-sm">{r.descripcion}</div>
                      </div>
                      <button onClick={() => onDeleteRubro(r.codigo)} className="text-slate-200 hover:text-rose-500 p-4 opacity-0 group-hover:opacity-100 transition-all">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" strokeWidth="2.5"/></svg>
                      </button>
                   </div>
                ))}
             </div>
          </div>
        )}

        {/* COMPROMISOS (RESTAURADO) */}
        {activeTab === 'compromisos' && (
          <div className="space-y-10 animate-in slide-in-from-bottom-8">
             <div className="bg-rose-50/50 p-10 rounded-[3rem] border-2 border-rose-200">
               <h3 className="text-xs font-black uppercase text-rose-900 mb-8 tracking-widest">Gestión de Compromisos Contractuales (CRP)</h3>
               <form onSubmit={(e)=>{e.preventDefault(); onAddCompromiso({...compForm, id:`comp-${Date.now()}`, descripcion: compForm.objeto.substring(0,50), diaInicio:1, anio:selectedYear} as any); setCompForm({ rubro: '', numContrato: '', contratista: '', valor: 0, metaId: '', duracion: 1, mesInicio: 1, modalidad: 'Contratación Directa', objeto: '', fuente: '' });}} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  <input placeholder="N° Contrato..." value={compForm.numContrato} onChange={e=>setCompForm({...compForm, numContrato: e.target.value})} className="p-6 rounded-[2rem] bg-white ring-4 ring-rose-100 text-sm font-black" required />
                  <input placeholder="Contratista..." value={compForm.contratista} onChange={e=>setCompForm({...compForm, contratista: e.target.value.toUpperCase()})} className="p-6 rounded-[2rem] bg-white ring-4 ring-rose-100 text-sm font-black" required />
                  <input type="number" placeholder="Valor CRP ($)..." value={compForm.valor || ''} onChange={e=>setCompForm({...compForm, valor: parseFloat(e.target.value)})} className="p-6 rounded-[2rem] bg-white ring-4 ring-rose-100 text-sm font-black text-rose-600" required />
                  <select value={compForm.metaId} onChange={e=>setCompForm({...compForm, metaId: e.target.value})} className="p-6 rounded-[2rem] bg-white ring-4 ring-rose-100 text-sm font-black" required>
                     <option value="">Seleccionar Meta...</option>
                     {metas.map(m => <option key={m.id} value={m.id}>{m.id} — {m.nombre}</option>)}
                  </select>
                  <select value={compForm.rubro} onChange={e=>setCompForm({...compForm, rubro: e.target.value})} className="p-6 rounded-[2rem] bg-white ring-4 ring-rose-100 text-sm font-black" required>
                     <option value="">Seleccionar Rubro...</option>
                     {rubros.map(r => <option key={r.codigo} value={r.codigo}>{r.codigo}</option>)}
                  </select>
                  <select value={compForm.fuente} onChange={e=>setCompForm({...compForm, fuente: e.target.value})} className="p-6 rounded-[2rem] bg-white ring-4 ring-rose-100 text-sm font-black" required>
                     <option value="">Seleccionar Fuente...</option>
                     {fuentes.map(f => <option key={f.codigo} value={f.codigo}>{f.codigo}</option>)}
                  </select>
                  <textarea placeholder="Objeto Contractual..." value={compForm.objeto} onChange={e=>setCompForm({...compForm, objeto: e.target.value})} className="lg:col-span-3 p-8 rounded-[2.5rem] bg-white ring-4 ring-rose-100 text-sm font-medium" rows={3} required />
                  <button type="submit" className="lg:col-span-3 bg-rose-600 text-white font-black text-xs uppercase py-8 rounded-[2rem] shadow-2xl hover:bg-rose-700 transition-all border-b-8 border-rose-900/20">Registrar y Afectar Presupuesto Vigente</button>
               </form>
             </div>
             <div className="space-y-6">
                {compromisos.map(c => (
                   <div key={c.id} className="p-10 bg-white rounded-[3rem] border border-slate-100 shadow-2xl flex flex-col md:flex-row justify-between gap-8 relative overflow-hidden group">
                      <div className="absolute top-0 left-0 w-3 h-full bg-rose-500"></div>
                      <div className="flex-1">
                         <div className="flex gap-4 items-center">
                            <span className="bg-slate-900 text-white px-4 py-1 rounded-lg text-[10px] font-black">{c.numeroContrato}</span>
                            <span className="text-rose-600 font-black text-xs uppercase tracking-widest">{c.modalidad}</span>
                         </div>
                         <div className="mt-4 font-black text-slate-900 text-xl uppercase tracking-tighter leading-none">{c.contratista}</div>
                         <div className="mt-4 text-slate-400 text-xs italic line-clamp-2">{c.objeto}</div>
                      </div>
                      <div className="text-right flex flex-col justify-center gap-2">
                         <div className="text-2xl font-black text-slate-900">{formatCurrency(c.valorTotal)}</div>
                         <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Valor Comprometido</div>
                      </div>
                      <button onClick={()=>onDeleteCompromiso(c.id)} className="absolute top-8 right-8 text-slate-200 hover:text-rose-600 opacity-0 group-hover:opacity-100 transition-all">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" strokeWidth="2.5"/></svg>
                      </button>
                   </div>
                ))}
             </div>
          </div>
        )}

        {/* APROPIACIONES (RESTAURADO) */}
        {activeTab === 'apropiaciones' && (
           <div className="space-y-10 animate-in slide-in-from-bottom-8">
              <div className="bg-amber-50/50 p-10 rounded-[3rem] border-2 border-amber-200">
                 <h3 className="text-xs font-black uppercase text-amber-900 mb-8 tracking-widest">Apropiación de Recursos Mensuales</h3>
                 <form onSubmit={(e)=>{e.preventDefault(); const mesNom = months.find(([_,v])=>v===apropForm.mes)?.[0] || 'Enero'; onAddApropiacion({...apropForm, id:`aprop-${Date.now()}`, mesNombre: mesNom as any, anio: selectedYear, apropiacionDefinitiva: apropForm.valor, adicionesTurismo: apropForm.tipo==='ADICION'?apropForm.valor:0, apropiacionTotalFuente: apropForm.valor, descripcionRubro: 'Rubro Vinculado'} as any); setApropForm({...apropForm, valor:0});}} className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    <select value={apropForm.mes} onChange={e=>setApropForm({...apropForm, mes:parseInt(e.target.value)})} className="p-5 rounded-2xl bg-white ring-4 ring-amber-100 text-xs font-black">
                       {months.map(([n,v])=> <option key={v} value={v}>{n}</option>)}
                    </select>
                    <select value={apropForm.tipo} onChange={e=>setApropForm({...apropForm, tipo: e.target.value as any})} className="p-5 rounded-2xl bg-white ring-4 ring-amber-100 text-xs font-black">
                       <option value="INICIAL">Inicial</option>
                       <option value="ADICION">Adición</option>
                       <option value="REDUCCION">Reducción</option>
                    </select>
                    <select value={apropForm.metaId} onChange={e=>setApropForm({...apropForm, metaId: e.target.value})} className="p-5 rounded-2xl bg-white ring-4 ring-amber-100 text-xs font-black" required>
                       <option value="">Meta...</option>
                       {metas.map(m=> <option key={m.id} value={m.id}>{m.id}</option>)}
                    </select>
                    <select value={apropForm.rubro} onChange={e=>setApropForm({...apropForm, rubro: e.target.value})} className="p-5 rounded-2xl bg-white ring-4 ring-amber-100 text-xs font-black" required>
                       <option value="">Rubro...</option>
                       {rubros.map(r=> <option key={r.codigo} value={r.codigo}>{r.codigo}</option>)}
                    </select>
                    <select value={apropForm.fuente} onChange={e=>setApropForm({...apropForm, fuente: e.target.value})} className="p-5 rounded-2xl bg-white ring-4 ring-amber-100 text-xs font-black" required>
                       <option value="">Fuente...</option>
                       {fuentes.map(f=> <option key={f.codigo} value={f.codigo}>{f.codigo}</option>)}
                    </select>
                    <input type="number" placeholder="Valor ($)..." value={apropForm.valor || ''} onChange={e=>setApropForm({...apropForm, valor:parseFloat(e.target.value)})} className="p-5 rounded-2xl bg-white ring-4 ring-amber-100 text-xs font-black" required />
                    <button type="submit" className="lg:col-span-6 bg-[#D97706] text-white font-black text-xs uppercase py-6 rounded-2xl shadow-2xl transition-all hover:scale-[1.01]">Legalizar Apropiación de Recursos</button>
                 </form>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {apropiaciones.filter(a => a.anio === selectedYear).slice().reverse().map(aprop => (
                    <div key={aprop.id} className="p-8 bg-white rounded-[2rem] border border-slate-50 shadow-xl flex justify-between items-center group">
                       <div>
                          <div className="flex gap-2">
                             <span className="text-[10px] font-black text-amber-600 bg-amber-50 px-2 py-0.5 rounded uppercase">{aprop.mesNombre}</span>
                             <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{aprop.tipo}</span>
                          </div>
                          <div className="text-xl font-black text-slate-900 mt-2">{formatCurrency(aprop.valor)}</div>
                          <div className="text-[9px] font-black text-slate-400 uppercase mt-1">META: {aprop.metaId} — RUBRO: {aprop.rubro}</div>
                       </div>
                       <button onClick={()=>onDeleteAprop(aprop.id)} className="text-slate-100 hover:text-rose-600 p-4 transition-all opacity-0 group-hover:opacity-100">
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" strokeWidth="2.5"/></svg>
                       </button>
                    </div>
                 ))}
              </div>
           </div>
        )}
      </div>
    </div>
  );
};

export default AdminFinancialPanel;
