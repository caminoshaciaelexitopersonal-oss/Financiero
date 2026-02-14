
import React, { useState } from 'react';
import { MetaGeneral, ActividadOperativa, EstadoActividad, PrestadorTuristico, CategoriaPrestador, Funcionario, CaracterizacionPoblacion, PromocionTuristica, EventoFeria, Capacitacion, ControlPST, ResultadoControl } from '../types';
import { UBICACIONES_PUERTO_GAITAN, GRUPOS_ETARIOS, TIPOS_DOCUMENTO, NIVELES_EDUCATIVOS, GRUPOS_POBLACIONALES, JORNADAS, TIPOS_DISCAPACIDAD, CENTROS_POBLADOS, TIPOS_PST_CARACTERIZACION, ACTIVIDADES_TURISMO_BASE, STATUS_COLORS } from '../constants';

interface AdminOperationalPanelProps {
  metas: MetaGeneral[];
  actividades: ActividadOperativa[];
  prestadores: PrestadorTuristico[];
  funcionarios: Funcionario[];
  caracterizaciones: CaracterizacionPoblacion[];
  promociones: PromocionTuristica[];
  eventos: EventoFeria[];
  capacitaciones: Capacitacion[];
  controlesPST: ControlPST[];
  selectedYear: number;
  onAddActividad: (act: ActividadOperativa) => void;
  onUpdateActividad: (act: ActividadOperativa) => void;
  onDeleteActividad: (id: string) => void;
  onUpdatePrestadores: (prestadores: PrestadorTuristico[]) => void;
  onUpdateFuncionarios: (funcionarios: Funcionario[]) => void;
  onUpdateCaracterizaciones: (caracts: CaracterizacionPoblacion[]) => void;
  onUpdatePromociones: (proms: PromocionTuristica[]) => void;
  onUpdateEventos: (evs: EventoFeria[]) => void;
  onUpdateCapacitaciones: (caps: Capacitacion[]) => void;
  onUpdateControlesPST: (ctrls: ControlPST[]) => void;
  onClose: () => void;
}

const AdminOperationalPanel: React.FC<AdminOperationalPanelProps> = ({ 
  metas = [], actividades = [], prestadores = [], funcionarios = [], caracterizaciones = [], promociones = [], eventos = [], capacitaciones = [], controlesPST = [], selectedYear,
  onAddActividad, onUpdateActividad, onDeleteActividad, onUpdatePrestadores, onUpdateFuncionarios, onUpdateCaracterizaciones,
  onUpdatePromociones, onUpdateEventos, onUpdateCapacitaciones, onUpdateControlesPST,
  onClose 
}) => {
  type TabType = 'plan_accion' | 'personal' | 'caracterizacion' | 'promocion' | 'eventos' | 'prestadores' | 'capacitaciones' | 'control_pst';
  const [activeTab, setActiveTab] = useState<TabType>('caracterizacion'); // Empezar en caracterización por solicitud

  // Listas dinámicas para vinculación total
  const listaActividadesCompleta = [
    ...ACTIVIDADES_TURISMO_BASE,
    ...promociones.filter(p => p.anio === selectedYear).map(p => `PROMOCIÓN: ${p.nombre}`),
    ...eventos.filter(e => e.anio === selectedYear).map(e => `EVENTO: ${e.nombre}`),
    ...actividades.filter(a => a.anio === selectedYear).map(a => `PLAN: ${a.descripcion}`)
  ].filter((v, i, a) => a.indexOf(v) === i);

  // Form States
  const [actForm, setActForm] = useState({ metaId: '', descripcion: '', responsable: '', fecha: '', progreso: 0, estado: 'PENDIENTE' as EstadoActividad });
  const [funForm, setFunForm] = useState({ nombre: '', cargo: '' });
  const [promForm, setPromForm] = useState({ id: '', nombre: '', fecha: new Date().toISOString().split('T')[0], metaId: '' });
  const [eventForm, setEventForm] = useState({ id: '', nombre: '', fecha: new Date().toISOString().split('T')[0], metaId: '' });
  const [pstForm, setPstForm] = useState({ id: '', nombre: '', categoria: 'Hoteles' as CategoriaPrestador, rnt: '', ubicacionId: 'B7' });
  const [capForm, setCapForm] = useState({ tema: '', fecha: new Date().toISOString().split('T')[0], lugar: '', asistentes: 0, metaId: '' });
  const [ctrlForm, setCtrlForm] = useState({ prestadorId: '', fecha: new Date().toISOString().split('T')[0], resultado: 'APROBADO' as ResultadoControl, observaciones: '', metaId: '' });
  
  const [carForm, setCarForm] = useState<Omit<CaracterizacionPoblacion, 'id'>>({
    nombreCiudadano: '', 
    cedula: '',
    celular: '',
    correo: '',
    edad: 18,
    grupoEtario: GRUPOS_ETARIOS[2], 
    tipoDocumento: TIPOS_DOCUMENTO[2], 
    nivelEducativo: NIVELES_EDUCATIVOS[5], 
    grupoPoblacional: GRUPOS_POBLACIONALES[3], 
    jornada: JORNADAS[0], 
    tipoDiscapacidad: TIPOS_DISCAPACIDAD[0], 
    centroPoblado: CENTROS_POBLADOS[0], 
    actividadReferencia: '', 
    funcionarioResponsable: '', 
    tipoPst: TIPOS_PST_CARACTERIZACION[0], 
    fecha: new Date().toISOString().split('T')[0]
  });

  // Handlers corregidos
  const handleSaveProm = (e: React.FormEvent) => {
    e.preventDefault();
    const newProm = { ...promForm, id: promForm.id || `prom-${Date.now()}`, anio: selectedYear, nombre: promForm.nombre.toUpperCase() };
    if (promForm.id) onUpdatePromociones(promociones.map(p => p.id === promForm.id ? newProm : p));
    else onUpdatePromociones([...promociones, newProm]);
    setPromForm({ id: '', nombre: '', fecha: new Date().toISOString().split('T')[0], metaId: '' });
  };

  const handleSaveEvent = (e: React.FormEvent) => {
    e.preventDefault();
    const newEv = { ...eventForm, id: eventForm.id || `ev-${Date.now()}`, anio: selectedYear, nombre: eventForm.nombre.toUpperCase() };
    if (eventForm.id) onUpdateEventos(eventos.map(ev => ev.id === eventForm.id ? newEv : ev));
    else onUpdateEventos([...eventos, newEv]);
    setEventForm({ id: '', nombre: '', fecha: new Date().toISOString().split('T')[0], metaId: '' });
  };

  const handleSaveCar = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateCaracterizaciones([...caracterizaciones, { ...carForm, id: `car-${Date.now()}`, nombreCiudadano: carForm.nombreCiudadano.toUpperCase() }]);
    setCarForm({ ...carForm, nombreCiudadano: '', cedula: '', celular: '', correo: '', edad: 18 });
  };

  const handleSavePst = (e: React.FormEvent) => {
    e.preventDefault();
    const newPst: PrestadorTuristico = { ...pstForm, id: pstForm.id || `pst-${Date.now()}`, nombre: pstForm.nombre.toUpperCase(), estadoControl: 'AL_DIA' };
    if (pstForm.id) onUpdatePrestadores(prestadores.map(p => p.id === pstForm.id ? newPst : p));
    else onUpdatePrestadores([...prestadores, newPst]);
    setPstForm({ id: '', nombre: '', categoria: 'Hoteles', rnt: '', ubicacionId: 'B7' });
  };

  const handleSaveCap = (e: React.FormEvent) => {
    e.preventDefault();
    const newCap: Capacitacion = { ...capForm, id: `cap-${Date.now()}`, anio: selectedYear, capacitador: '', tema: capForm.tema.toUpperCase() };
    onUpdateCapacitaciones([...capacitaciones, newCap]);
    setCapForm({ tema: '', fecha: new Date().toISOString().split('T')[0], lugar: '', asistentes: 0, metaId: '' });
  };

  const handleSaveCtrl = (e: React.FormEvent) => {
    e.preventDefault();
    const newCtrl: ControlPST = { ...ctrlForm, id: `ctrl-${Date.now()}`, anio: selectedYear };
    onUpdateControlesPST([...controlesPST, newCtrl]);
    setCtrlForm({ prestadorId: '', fecha: new Date().toISOString().split('T')[0], resultado: 'APROBADO', observaciones: '', metaId: '' });
  };

  const handleSaveFun = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateFuncionarios([...funcionarios, { id: `fun-${Date.now()}`, ...funForm, nombre: funForm.nombre.toUpperCase() }]);
    setFunForm({ nombre: '', cargo: '' });
  };

  const tabs = [
    { id: 'caracterizacion', label: 'Caracterización' },
    { id: 'promocion', label: 'Promociones' },
    { id: 'eventos', label: 'Fiestas y Ferias' },
    { id: 'plan_accion', label: 'Plan Acción' },
    { id: 'prestadores', label: 'Maestro PST' },
    { id: 'personal', label: 'Personal' },
    { id: 'capacitaciones', label: 'Capacitaciones' },
    { id: 'control_pst', label: 'Control PST' }
  ];

  return (
    <div className="bg-white rounded-[3rem] shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)] border border-slate-200 overflow-hidden flex flex-col h-[88vh] animate-in slide-in-from-right-20 duration-700">
      {/* Header Premium */}
      <div className="bg-slate-900 text-white p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8 shrink-0 border-b-4 border-emerald-500">
        <div className="flex items-center gap-6">
          <div className="bg-gradient-to-br from-emerald-400 to-emerald-600 p-4 rounded-3xl text-slate-900 shadow-2xl transform -rotate-3">
             <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2" strokeWidth="2.5"/></svg>
          </div>
          <div>
            <h2 className="font-black text-xl md:text-3xl uppercase tracking-tighter leading-none">SGT Turismo Gaitán</h2>
            <p className="text-emerald-400 text-[10px] font-black uppercase tracking-[0.4em] mt-2 opacity-80">Gestión de Operación y Campo</p>
          </div>
        </div>
        <button onClick={onClose} className="w-full md:w-auto px-10 py-5 bg-emerald-500 hover:bg-emerald-400 text-slate-900 rounded-[1.5rem] transition-all shadow-xl font-black uppercase text-xs tracking-widest shrink-0">Cerrar Módulo</button>
      </div>

      {/* DESLIZADOR DE PESTAÑAS (CORREGIDO) */}
      <div className="bg-slate-50 border-b border-slate-200 shrink-0 relative">
        <div className="flex items-center overflow-x-auto no-scrollbar scroll-smooth px-6 md:px-10">
          <div className="flex min-w-max">
            {tabs.map(tab => (
              <button 
                key={tab.id} 
                onClick={() => setActiveTab(tab.id as TabType)} 
                className={`px-8 md:px-12 py-7 text-[10px] font-black uppercase tracking-[0.2em] transition-all border-b-4 whitespace-nowrap ${activeTab === tab.id ? 'border-emerald-500 text-slate-900 bg-white shadow-inner scale-105 z-10' : 'border-transparent text-slate-400 hover:text-slate-600 hover:bg-slate-100/50'}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        {/* Indicadores de Scroll lateral */}
        <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-slate-50 to-transparent pointer-events-none md:hidden"></div>
        <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-slate-50 to-transparent pointer-events-none md:hidden"></div>
      </div>

      {/* Contenido Dinámico */}
      <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-12 bg-white no-scrollbar pb-20">
        
        {/* CARACTERIZACIÓN (VERIFICACIÓN 100% CUMPLIDA) */}
        {activeTab === 'caracterizacion' && (
          <div className="space-y-10 animate-in slide-in-from-bottom-8">
             <div className="bg-amber-50/40 p-8 md:p-12 rounded-[3rem] border-2 border-amber-200/60 shadow-inner">
                <h3 className="text-[11px] font-black uppercase text-amber-900 mb-10 tracking-[0.4em]">Encuesta de Caracterización Técnica y Social</h3>
                <form onSubmit={handleSaveCar} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
                   {/* DATOS BÁSICOS */}
                   <div className="lg:col-span-2 space-y-2">
                      <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Nombre Completo del Ciudadano / Razón Social</label>
                      <input value={carForm.nombreCiudadano} onChange={e=>setCarForm({...carForm, nombreCiudadano: e.target.value.toUpperCase()})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-amber-100 text-sm font-black border-none shadow-sm" required />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[9px] font-black text-amber-600 uppercase ml-4">Edad Exacta (Años)</label>
                      <input type="number" min="0" max="110" value={carForm.edad} onChange={e=>setCarForm({...carForm, edad: parseInt(e.target.value) || 0})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-amber-200 text-xl font-black border-none text-center shadow-sm" required />
                   </div>

                   <div className="space-y-2">
                      <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Cédula / Documento</label>
                      <input value={carForm.cedula} onChange={e=>setCarForm({...carForm, cedula: e.target.value})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-amber-100 text-sm font-black border-none shadow-sm" required />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Número de Celular</label>
                      <input type="tel" value={carForm.celular} onChange={e=>setCarForm({...carForm, celular: e.target.value})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-amber-100 text-sm font-black border-none shadow-sm" required />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Correo Electrónico</label>
                      <input type="email" value={carForm.correo} onChange={e=>setCarForm({...carForm, correo: e.target.value})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-amber-100 text-sm font-black border-none shadow-sm" />
                   </div>

                   {/* TABLAS DE VERDAD SOLICITADAS */}
                   <div className="space-y-2">
                      <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Grupo Etário</label>
                      <select value={carForm.grupoEtario} onChange={e=>setCarForm({...carForm, grupoEtario: e.target.value})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-amber-100 text-sm font-black border-none shadow-sm">
                         {GRUPOS_ETARIOS.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                   </div>
                   <div className="space-y-2">
                      <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Tipo Documento</label>
                      <select value={carForm.tipoDocumento} onChange={e=>setCarForm({...carForm, tipoDocumento: e.target.value})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-amber-100 text-sm font-black border-none shadow-sm">
                         {TIPOS_DOCUMENTO.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                   </div>
                   <div className="space-y-2">
                      <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Nivel Educativo</label>
                      <select value={carForm.nivelEducativo} onChange={e=>setCarForm({...carForm, nivelEducativo: e.target.value})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-amber-100 text-sm font-black border-none shadow-sm">
                         {NIVELES_EDUCATIVOS.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                   </div>

                   <div className="space-y-2">
                      <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Grupo Poblacional</label>
                      <select value={carForm.grupoPoblacional} onChange={e=>setCarForm({...carForm, grupoPoblacional: e.target.value})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-amber-100 text-sm font-black border-none shadow-sm">
                         {GRUPOS_POBLACIONALES.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                   </div>
                   <div className="space-y-2">
                      <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Jornada</label>
                      <select value={carForm.jornada} onChange={e=>setCarForm({...carForm, jornada: e.target.value})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-amber-100 text-sm font-black border-none shadow-sm">
                         {JORNADAS.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                   </div>
                   <div className="space-y-2">
                      <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Tipo Discapacidad</label>
                      <select value={carForm.tipoDiscapacidad} onChange={e=>setCarForm({...carForm, tipoDiscapacidad: e.target.value})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-amber-100 text-sm font-black border-none shadow-sm">
                         {TIPOS_DISCAPACIDAD.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                   </div>

                   <div className="space-y-2">
                      <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Centro Poblado</label>
                      <select value={carForm.centroPoblado} onChange={e=>setCarForm({...carForm, centroPoblado: e.target.value})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-amber-100 text-sm font-black border-none shadow-sm">
                         {CENTROS_POBLADOS.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                   </div>
                   <div className="space-y-2">
                      <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Tipo de P.S.T (Censo)</label>
                      <select value={carForm.tipoPst} onChange={e=>setCarForm({...carForm, tipoPst: e.target.value})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-amber-100 text-sm font-black border-none shadow-sm">
                         {TIPOS_PST_CARACTERIZACION.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                   </div>

                   {/* VINCULACIÓN OPERATIVA */}
                   <div className="space-y-2">
                      <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Actividad Ejecutada (Vínculo Operativo)</label>
                      <select value={carForm.actividadReferencia} onChange={e=>setCarForm({...carForm, actividadReferencia: e.target.value})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-blue-500 text-sm font-black border-none shadow-sm" required>
                         <option value="">Seleccionar Actividad/Evento/Promoción...</option>
                         {listaActividadesCompleta.map((a, i) => <option key={i} value={a}>{a}</option>)}
                      </select>
                   </div>
                   <div className="lg:col-span-3 space-y-2">
                      <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Funcionario Responsable (Personal de Campo)</label>
                      <select value={carForm.funcionarioResponsable} onChange={e=>setCarForm({...carForm, funcionarioResponsable: e.target.value})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-slate-900 text-sm font-black border-none shadow-sm" required>
                         <option value="">Seleccionar del Personal Incorporado...</option>
                         {funcionarios.map(f => <option key={f.id} value={f.nombre}>{f.nombre}</option>)}
                      </select>
                   </div>

                   <div className="lg:col-span-3">
                      <button type="submit" className="w-full bg-amber-600 text-white font-black text-xs uppercase py-8 rounded-[2rem] shadow-xl hover:bg-amber-700 transition-all border-b-8 border-amber-900/20">Finalizar Registro de Caracterización</button>
                   </div>
                </form>
             </div>
             {/* Listado Rápido Caracterización */}
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {caracterizaciones.slice().reverse().map(car => (
                  <div key={car.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl relative overflow-hidden group">
                     <div className="absolute top-0 left-0 w-2 h-full bg-amber-500"></div>
                     <div className="font-black text-slate-900 uppercase text-xs truncate">{car.nombreCiudadano}</div>
                     <div className="text-[10px] text-amber-600 font-black mt-2 uppercase">{car.actividadReferencia}</div>
                     <div className="text-[9px] text-slate-400 font-bold mt-1 uppercase">Responsable: {car.funcionarioResponsable || 'SIN ASIGNAR'}</div>
                  </div>
                ))}
             </div>
          </div>
        )}

        {/* PROMOCIONES (CRUD) */}
        {activeTab === 'promocion' && (
          <div className="space-y-10 animate-in slide-in-from-bottom-8">
            <div className="bg-indigo-50/40 p-8 md:p-12 rounded-[3rem] border-2 border-indigo-200/60 shadow-inner">
               <h3 className="text-[11px] font-black uppercase text-indigo-900 mb-10 tracking-[0.3em]">Gestión de Actividades de Promoción Turística</h3>
               <form onSubmit={handleSaveProm} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  <div className="space-y-2 lg:col-span-2">
                    <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Nombre de la Promoción</label>
                    <input placeholder="EJ: ANATO 2026..." value={promForm.nombre} onChange={e=>setPromForm({...promForm, nombre: e.target.value.toUpperCase()})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-indigo-50 border-none text-sm font-black shadow-sm" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Fecha Ejecución</label>
                    <input type="date" value={promForm.fecha} onChange={e=>setPromForm({...promForm, fecha: e.target.value})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-indigo-50 border-none text-sm font-black shadow-sm" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Meta Presupuestal</label>
                    <select value={promForm.metaId} onChange={e=>setPromForm({...promForm, metaId: e.target.value})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-indigo-50 border-none text-sm font-black shadow-sm" required>
                       <option value="">Vincular Meta...</option>
                       {metas.map(m => <option key={m.id} value={m.id}>{m.id} - {m.nombre}</option>)}
                    </select>
                  </div>
                  <button type="submit" className="lg:col-span-4 bg-indigo-600 text-white font-black text-xs uppercase p-7 rounded-3xl shadow-xl hover:bg-indigo-700 transition-all border-b-4 border-indigo-900/30">
                    {promForm.id ? 'Actualizar Actividad' : 'Incorporar Nueva Promoción'}
                  </button>
               </form>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {promociones.filter(p => p.anio === selectedYear).map(prom => (
                 <div key={prom.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl flex justify-between items-center group relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-2 h-full bg-indigo-500"></div>
                    <div>
                      <div className="font-black text-slate-900 uppercase text-sm truncate max-w-[200px]">{prom.nombre}</div>
                      <div className="text-[9px] font-black text-indigo-500 mt-2 uppercase">Fecha: {prom.fecha} | Meta: {prom.metaId}</div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={()=>setPromForm(prom)} className="text-slate-200 hover:text-indigo-500 transition-colors"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15.232 5.232l3.536 3.536" strokeWidth="2"/></svg></button>
                      <button onClick={()=>onUpdatePromociones(promociones.filter(p=>p.id!==prom.id))} className="text-slate-200 hover:text-rose-500 transition-colors"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142" strokeWidth="2"/></svg></button>
                    </div>
                 </div>
               ))}
            </div>
          </div>
        )}

        {/* FIESTAS Y FERIAS (CRUD) */}
        {activeTab === 'eventos' && (
          <div className="space-y-10 animate-in slide-in-from-bottom-8">
            <div className="bg-orange-50/40 p-8 md:p-12 rounded-[3rem] border-2 border-orange-200/60 shadow-inner">
               <h3 className="text-[11px] font-black uppercase text-orange-900 mb-10 tracking-[0.3em]">Gestión de Fiestas, Ferias y Eventos Municipales</h3>
               <form onSubmit={handleSaveEvent} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  <div className="space-y-2 lg:col-span-2">
                    <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Nombre del Evento</label>
                    <input placeholder="EJ: FESTIVAL DEL MANACACIAS..." value={eventForm.nombre} onChange={e=>setEventForm({...eventForm, nombre: e.target.value.toUpperCase()})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-orange-50 border-none text-sm font-black shadow-sm" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Fecha Programada</label>
                    <input type="date" value={eventForm.fecha} onChange={e=>setEventForm({...eventForm, fecha: e.target.value})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-orange-50 border-none text-sm font-black shadow-sm" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Meta Vinculada</label>
                    <select value={eventForm.metaId} onChange={e=>setEventForm({...eventForm, metaId: e.target.value})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-orange-50 border-none text-sm font-black shadow-sm" required>
                       <option value="">Vincular Meta...</option>
                       {metas.map(m => <option key={m.id} value={m.id}>{m.id} - {m.nombre}</option>)}
                    </select>
                  </div>
                  <button type="submit" className="lg:col-span-4 bg-orange-600 text-white font-black text-xs uppercase p-7 rounded-3xl shadow-xl hover:bg-orange-700 transition-all border-b-4 border-orange-900/30">
                    {eventForm.id ? 'Actualizar Evento' : 'Registrar Nuevo Evento'}
                  </button>
               </form>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {eventos.filter(ev => ev.anio === selectedYear).map(ev => (
                 <div key={ev.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl flex justify-between items-center group relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-2 h-full bg-orange-500"></div>
                    <div>
                      <div className="font-black text-slate-900 uppercase text-sm truncate max-w-[200px]">{ev.nombre}</div>
                      <div className="text-[9px] font-black text-orange-500 mt-2 uppercase tracking-tighter">Fecha: {ev.fecha} | Meta: {ev.metaId}</div>
                    </div>
                    <div className="flex gap-2">
                       <button onClick={()=>setEventForm(ev)} className="text-slate-200 hover:text-orange-500 transition-colors"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15.232 5.232l3.536 3.536" strokeWidth="2"/></svg></button>
                       <button onClick={()=>onUpdateEventos(eventos.filter(e=>e.id!==ev.id))} className="text-slate-200 hover:text-rose-500 transition-colors"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142" strokeWidth="2"/></svg></button>
                    </div>
                 </div>
               ))}
            </div>
          </div>
        )}

        {/* PLAN DE ACCIÓN OPERATIVO */}
        {activeTab === 'plan_accion' && (
          <div className="space-y-10 animate-in slide-in-from-bottom-8">
            <div className="bg-emerald-50/40 p-8 md:p-12 rounded-[3rem] border-2 border-emerald-200/60 shadow-inner">
               <h3 className="text-[11px] font-black uppercase text-emerald-900 mb-10 tracking-[0.3em]">Programación de Actividades en el Plan Operativo</h3>
               <form onSubmit={(e) => {
                 e.preventDefault();
                 onAddActividad({ id: `act-${Date.now()}`, ...actForm, fechaEntrega: actForm.fecha, anio: selectedYear });
                 setActForm({ metaId: '', descripcion: '', responsable: '', fecha: '', progreso: 0, estado: 'PENDIENTE' });
               }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Meta Vinculada</label>
                    <select value={actForm.metaId} onChange={e=>setActForm({...actForm, metaId: e.target.value})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-emerald-50 border-none text-sm font-black shadow-sm" required>
                       <option value="">Seleccionar Meta...</option>
                       {metas.map(m => <option key={m.id} value={m.id}>{m.id} - {m.nombre}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2 lg:col-span-2">
                    <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Descripción de la Actividad Operativa</label>
                    <input placeholder="NOMBRE DE LA ACTIVIDAD..." value={actForm.descripcion} onChange={e=>setActForm({...actForm, descripcion: e.target.value.toUpperCase()})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-emerald-50 border-none text-sm font-black shadow-sm" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Funcionario Responsable</label>
                    <select value={actForm.responsable} onChange={e=>setActForm({...actForm, responsable: e.target.value})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-emerald-50 border-none text-sm font-black shadow-sm" required>
                       <option value="">Seleccionar Responsable...</option>
                       {funcionarios.map(f => <option key={f.id} value={f.nombre}>{f.nombre}</option>)}
                    </select>
                  </div>
                  <button type="submit" className="lg:col-span-2 bg-emerald-600 text-white font-black text-xs uppercase rounded-3xl py-7 shadow-xl hover:bg-emerald-700 transition-all border-b-4 border-emerald-900/30">Integrar al Plan Operativo Anual</button>
               </form>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {actividades.filter(a => a.anio === selectedYear).map(act => (
                 <div key={act.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl relative overflow-hidden group transition-all hover:-translate-y-1">
                    <div className="absolute top-0 left-0 w-2 h-full bg-emerald-500"></div>
                    <div className="font-black text-slate-900 uppercase text-sm mb-2">{act.descripcion}</div>
                    <div className="text-[10px] font-black text-slate-400 uppercase">Gestor: {act.responsable || 'SIN ASIGNAR'}</div>
                    <button onClick={()=>onDeleteActividad(act.id)} className="absolute top-4 right-4 text-slate-100 group-hover:text-rose-500 p-2 transition-colors"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142" strokeWidth="2.5"/></svg></button>
                 </div>
               ))}
            </div>
          </div>
        )}

        {/* MAESTRO PST (CENSO) */}
        {activeTab === 'prestadores' && (
          <div className="space-y-10 animate-in slide-in-from-bottom-8">
            <div className="bg-slate-50 p-8 md:p-12 rounded-[3rem] border-2 border-slate-200 shadow-inner">
               <h3 className="text-[11px] font-black uppercase text-slate-900 mb-10 tracking-[0.3em]">Censo Maestro de Prestadores de Servicios Turísticos (PST)</h3>
               <form onSubmit={handleSavePst} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  <div className="space-y-2 lg:col-span-2">
                    <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Razón Social / Nombre Comercial</label>
                    <input placeholder="NOMBRE DEL ESTABLECIMIENTO..." value={pstForm.nombre} onChange={e=>setPstForm({...pstForm, nombre: e.target.value.toUpperCase()})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-slate-100 border-none text-sm font-black shadow-sm" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Registro Nacional de Turismo (RNT)</label>
                    <input placeholder="N° RNT..." value={pstForm.rnt} onChange={e=>setPstForm({...pstForm, rnt: e.target.value})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-slate-100 border-none text-sm font-black shadow-sm" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Categoría de Servicio</label>
                    <select value={pstForm.categoria} onChange={e=>setPstForm({...pstForm, categoria: e.target.value as any})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-slate-100 border-none text-sm font-black shadow-sm">
                       <option value="Hoteles">Hoteleros</option>
                       <option value="Restaurantes">Restaurantes</option>
                       <option value="Operador_Turistico">Operadores Turísticos</option>
                       <option value="Finca_Agroturisticas">Fincas Agroturísticas</option>
                       <option value="Centro_Recreacionales">Centros Recreacionales</option>
                    </select>
                  </div>
                  <button type="submit" className="lg:col-span-3 bg-slate-900 text-emerald-400 font-black text-xs uppercase p-7 rounded-3xl shadow-xl hover:scale-[1.01] transition-all border-b-4 border-emerald-900">Incorporar al Maestro PST</button>
               </form>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {prestadores.map(pst => (
                 <div key={pst.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl relative overflow-hidden group">
                    <div className="font-black text-slate-900 uppercase text-xs truncate">{pst.nombre}</div>
                    <div className="text-[10px] font-bold text-emerald-600 mt-2 uppercase">RNT: {pst.rnt || 'PENDIENTE'} | {pst.categoria}</div>
                    <button onClick={()=>onUpdatePrestadores(prestadores.filter(p=>p.id!==pst.id))} className="absolute top-4 right-4 text-slate-200 hover:text-rose-500 p-2 opacity-0 group-hover:opacity-100 transition-all"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142" strokeWidth="2.5"/></svg></button>
                 </div>
               ))}
            </div>
          </div>
        )}

        {/* PERSONAL (ADMINISTRACIÓN) */}
        {activeTab === 'personal' && (
          <div className="space-y-10 animate-in slide-in-from-bottom-8">
             <div className="bg-slate-50 p-8 md:p-12 rounded-[3rem] border-2 border-slate-200 shadow-inner">
                <h3 className="text-[11px] font-black uppercase text-slate-900 mb-10 tracking-[0.3em]">Directorio de Personal Operativo y Gestores de Campo</h3>
                <form onSubmit={handleSaveFun} className="flex flex-col lg:flex-row gap-8 items-end">
                   <div className="flex-[2] space-y-3 w-full">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-5">Nombre Completo del Gestor</label>
                      <input placeholder="EJ: LUIS FERNANDO CORDOBA..." value={funForm.nombre} onChange={e=>setFunForm({...funForm, nombre: e.target.value.toUpperCase()})} className="w-full p-7 rounded-[2.5rem] bg-white ring-4 ring-slate-100 focus:ring-slate-900 text-sm font-black border-none shadow-sm" required />
                   </div>
                   <button type="submit" className="w-full lg:w-auto bg-slate-900 text-emerald-400 font-black text-xs uppercase px-14 py-8 rounded-[2rem] shadow-2xl hover:scale-105 transition-all mb-1">Incorporar</button>
                </form>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {funcionarios.map(fun => (
                   <div key={fun.id} className="bg-white p-10 rounded-[3rem] flex items-center justify-between group border border-slate-100 shadow-xl transition-all hover:border-emerald-500">
                      <div className="font-black text-slate-900 uppercase text-xs truncate max-w-[150px]">{fun.nombre}</div>
                      <button onClick={() => onUpdateFuncionarios(funcionarios.filter(f => f.id !== fun.id))} className="text-slate-100 hover:text-rose-500 p-4 transition-all opacity-0 group-hover:opacity-100"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142" strokeWidth="2.5"/></svg></button>
                   </div>
                ))}
             </div>
          </div>
        )}

        {/* CAPACITACIONES (VERIFICADO NO BLANCO) */}
        {activeTab === 'capacitaciones' && (
          <div className="space-y-10 animate-in slide-in-from-bottom-8">
            <div className="bg-emerald-50/40 p-8 md:p-12 rounded-[3rem] border-2 border-emerald-200/60 shadow-inner">
               <h3 className="text-[11px] font-black uppercase text-emerald-900 mb-10 tracking-[0.3em]">Registro Técnico de Capacitaciones Turísticas</h3>
               <form onSubmit={handleSaveCap} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  <div className="space-y-2 lg:col-span-2">
                    <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Tema o Taller Dictado</label>
                    <input placeholder="EJ: SERVICIO AL CLIENTE Y CALIDAD..." value={capForm.tema} onChange={e=>setCapForm({...capForm, tema: e.target.value.toUpperCase()})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-emerald-100 border-none text-sm font-black shadow-sm" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Meta Presupuestal</label>
                    <select value={capForm.metaId} onChange={e=>setCapForm({...capForm, metaId: e.target.value})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-emerald-100 border-none text-sm font-black shadow-sm" required>
                       <option value="">Seleccionar Meta...</option>
                       {metas.map(m => <option key={m.id} value={m.id}>{m.id} - {m.nombre}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Fecha de Ejecución</label>
                    <input type="date" value={capForm.fecha} onChange={e=>setCapForm({...capForm, fecha: e.target.value})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-emerald-100 border-none text-sm font-black shadow-sm" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Lugar / Ubicación</label>
                    <input placeholder="CENTRO POBLADO / HOTEL..." value={capForm.lugar} onChange={e=>setCapForm({...capForm, lugar: e.target.value})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-emerald-100 border-none text-sm font-black shadow-sm" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-500 uppercase ml-4">N° de Asistentes Reportados</label>
                    <input type="number" min="0" value={capForm.asistentes} onChange={e=>setCapForm({...capForm, asistentes: parseInt(e.target.value) || 0})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-emerald-100 border-none text-sm font-black shadow-sm text-center" />
                  </div>
                  <button type="submit" className="lg:col-span-3 bg-emerald-600 text-white font-black text-xs uppercase py-7 rounded-3xl shadow-xl hover:bg-emerald-700 transition-all border-b-4 border-emerald-900">Registrar Capacitación</button>
               </form>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {capacitaciones.filter(c => c.anio === selectedYear).map(cap => (
                 <div key={cap.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl group relative overflow-hidden transition-all hover:-translate-y-1">
                    <div className="absolute top-0 left-0 w-2 h-full bg-emerald-500"></div>
                    <div className="font-black text-slate-900 uppercase text-xs truncate">{cap.tema}</div>
                    <div className="text-[10px] font-black text-slate-400 mt-2 uppercase">{cap.lugar} | {cap.asistentes} ASISTENTES</div>
                    <div className="text-[9px] font-black text-emerald-500 mt-1 uppercase">META: {cap.metaId}</div>
                 </div>
               ))}
            </div>
          </div>
        )}

        {/* CONTROL PST (VERIFICADO NO BLANCO) */}
        {activeTab === 'control_pst' && (
          <div className="space-y-10 animate-in slide-in-from-bottom-8">
            <div className="bg-rose-50/40 p-8 md:p-12 rounded-[3rem] border-2 border-rose-200/60 shadow-inner">
               <h3 className="text-[11px] font-black uppercase text-rose-900 mb-10 tracking-[0.3em]">Acta de Inspección, Vigilancia y Control PST</h3>
               <form onSubmit={handleSaveCtrl} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Prestador Turístico Insatisfecho / Evaluado</label>
                    <select value={ctrlForm.prestadorId} onChange={e=>setCtrlForm({...ctrlForm, prestadorId: e.target.value})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-rose-50 border-none text-sm font-black shadow-sm" required>
                       <option value="">Seleccionar del Maestro PST...</option>
                       {prestadores.map(p => <option key={p.id} value={p.id}>{p.nombre}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Fecha de Inspección</label>
                    <input type="date" value={ctrlForm.fecha} onChange={e=>setCtrlForm({...ctrlForm, fecha: e.target.value})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-rose-50 border-none text-sm font-black shadow-sm" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Resultado Técnico</label>
                    <select value={ctrlForm.resultado} onChange={e=>setCtrlForm({...ctrlForm, resultado: e.target.value as ResultadoControl})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-rose-50 border-none text-sm font-black shadow-sm">
                       <option value="APROBADO">CUMPLE CON REQUISITOS</option>
                       <option value="OBSERVACIONES">CUMPLE CON OBSERVACIONES</option>
                       <option value="SANCIONADO">NO CUMPLE / SANCIONADO</option>
                    </select>
                  </div>
                  <div className="lg:col-span-3 space-y-2">
                    <label className="text-[9px] font-black text-slate-500 uppercase ml-4">Observaciones y Hallazgos Técnicos</label>
                    <textarea value={ctrlForm.observaciones} onChange={e=>setCtrlForm({...ctrlForm, observaciones: e.target.value})} className="w-full p-6 rounded-3xl bg-white ring-4 ring-rose-50 border-none text-sm font-medium h-24 shadow-sm" placeholder="DESCRIBIR DETALLES DE LA VISITA TÉCNICA..." />
                  </div>
                  <button type="submit" className="lg:col-span-3 bg-rose-600 text-white font-black text-xs uppercase py-7 rounded-3xl shadow-xl hover:bg-rose-700 transition-all border-b-4 border-rose-900">Legalizar Acta de Control Técnico</button>
               </form>
            </div>
            <div className="grid grid-cols-1 gap-6">
               {controlesPST.filter(c => c.anio === selectedYear).map(ctrl => (
                 <div key={ctrl.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl relative overflow-hidden group transition-all hover:bg-rose-50/20">
                    <div className="absolute top-0 left-0 w-2 h-full bg-rose-500"></div>
                    <div className="font-black text-slate-900 uppercase text-xs">PST: {prestadores.find(p=>p.id===ctrl.prestadorId)?.nombre || 'DESCONOCIDO'}</div>
                    <div className="text-[10px] font-bold text-rose-500 mt-2 uppercase">{ctrl.resultado} | FECHA: {ctrl.fecha}</div>
                    <p className="mt-3 text-[11px] text-slate-500 italic leading-relaxed">{ctrl.observaciones || 'SIN OBSERVACIONES REPORTADAS.'}</p>
                 </div>
               ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminOperationalPanel;
