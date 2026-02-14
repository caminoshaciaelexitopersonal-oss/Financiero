
import React, { useState, useMemo, useEffect } from 'react';
import { MOCK_APROPIACIONES, MOCK_COMPROMISOS, MOCK_METAS, MOCK_RUBROS, MOCK_FUENTES, MOCK_ACTIVIDADES, MOCK_PRESTADORES, MOCK_FUNCIONARIOS, MOCK_CARACTERIZACIONES } from './constants';
import { MonthNames, MetaGeneral, Apropiacion, Compromiso, RubroMaestro, FuenteMaestra, ActividadOperativa, PrestadorTuristico, Funcionario, CaracterizacionPoblacion, PromocionTuristica, EventoFeria, Capacitacion, ControlPST } from './types';
import DashboardHeader from './components/DashboardHeader';
import { KPIContainer } from './components/KPICards';
import BudgetTable from './components/BudgetTable';
import { BudgetPieChart, HistoryAreaChart } from './components/Visualizations';
import { getFinancialInsight } from './services/geminiService';
import AdminFinancialPanel from './components/AdminFinancialPanel';
import AdminOperationalPanel from './components/AdminOperationalPanel';
import OperationalView from './components/OperationalView';

type AppModule = 'PRESUPUESTAL' | 'OPERATIVO';
type AdminView = 'NONE' | 'FINANCIAL' | 'OPERATIONAL';

const App: React.FC = () => {
  const [isReady, setIsReady] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth > 1024);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeModule, setActiveModule] = useState<AppModule>('PRESUPUESTAL');
  const [adminView, setAdminView] = useState<AdminView>('NONE');
  const [selectedYear, setSelectedYear] = useState(2026);
  const [selectedMonth, setSelectedMonth] = useState(1);
  const [insight, setInsight] = useState<string>('');
  const [loadingInsight, setLoadingInsight] = useState(false);

  // Estados de datos
  const [metas, setMetas] = useState<MetaGeneral[]>([]);
  const [apropiaciones, setApropiaciones] = useState<Apropiacion[]>([]);
  const [compromisos, setCompromisos] = useState<Compromiso[]>([]);
  const [actividades, setActividades] = useState<ActividadOperativa[]>([]);
  const [prestadores, setPrestadores] = useState<PrestadorTuristico[]>([]);
  const [funcionarios, setFuncionarios] = useState<Funcionario[]>([]);
  const [caracterizaciones, setCaracterizaciones] = useState<CaracterizacionPoblacion[]>([]);
  const [promociones, setPromociones] = useState<PromocionTuristica[]>([]);
  const [eventos, setEventos] = useState<EventoFeria[]>([]);
  const [capacitaciones, setCapacitaciones] = useState<Capacitacion[]>([]);
  const [controlesPST, setControlesPST] = useState<ControlPST[]>([]);

  useEffect(() => {
    const load = <T,>(key: string, mock: T): T => {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : mock;
    };
    setMetas(load('turismo_metas', MOCK_METAS));
    setApropiaciones(load('turismo_aprops', MOCK_APROPIACIONES));
    setCompromisos(load('turismo_comps', MOCK_COMPROMISOS));
    setActividades(load('turismo_acts', MOCK_ACTIVIDADES));
    setPrestadores(load('turismo_prestadores', MOCK_PRESTADORES));
    setFuncionarios(load('turismo_funcionarios', MOCK_FUNCIONARIOS));
    setCaracterizaciones(load('turismo_poblacion', MOCK_CARACTERIZACIONES));
    setPromociones(load('turismo_promociones', []));
    setEventos(load('turismo_eventos', []));
    setCapacitaciones(load('turismo_capacitaciones', []));
    setControlesPST(load('turismo_controles', []));
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady) return;
    localStorage.setItem('turismo_metas', JSON.stringify(metas));
    localStorage.setItem('turismo_aprops', JSON.stringify(apropiaciones));
    localStorage.setItem('turismo_comps', JSON.stringify(compromisos));
    localStorage.setItem('turismo_acts', JSON.stringify(actividades));
    localStorage.setItem('turismo_prestadores', JSON.stringify(prestadores));
    localStorage.setItem('turismo_funcionarios', JSON.stringify(funcionarios));
    localStorage.setItem('turismo_poblacion', JSON.stringify(caracterizaciones));
    localStorage.setItem('turismo_promociones', JSON.stringify(promociones));
    localStorage.setItem('turismo_eventos', JSON.stringify(eventos));
    localStorage.setItem('turismo_capacitaciones', JSON.stringify(capacitaciones));
    localStorage.setItem('turismo_controles', JSON.stringify(controlesPST));
  }, [metas, apropiaciones, compromisos, actividades, prestadores, funcionarios, caracterizaciones, promociones, eventos, capacitaciones, controlesPST, isReady]);

  const budgetTableData = useMemo(() => {
    return metas.filter(m => m.anio === selectedYear).map(meta => {
      const metaAprops = apropiaciones.filter(a => a.metaId === meta.id && a.mes <= selectedMonth);
      const metaComps = compromisos.filter(c => c.metaId === meta.id);
      const totalAprop = metaAprops.reduce((acc, curr) => acc + curr.valor, 0);
      const totalComp = metaComps.reduce((acc, curr) => acc + curr.valorTotal, 0);
      
      return {
        rubro: meta.id,
        fuente: metaAprops[0]?.fuente || 'Multiple',
        descripcion: meta.nombre,
        apropiacion: totalAprop,
        gastos: totalComp,
        ejecucion: totalAprop > 0 ? (totalComp / totalAprop) * 100 : 0,
        compromisos: metaComps
      };
    });
  }, [metas, apropiaciones, compromisos, selectedYear, selectedMonth]);

  const currentYearAprops = useMemo(() => apropiaciones.filter(a => a.anio === selectedYear), [apropiaciones, selectedYear]);
  const currentYearComps = useMemo(() => compromisos.filter(c => c.anio === selectedYear), [compromisos, selectedYear]);
  const totalPresupuestoVigente = useMemo(() => currentYearAprops.filter(a => a.mes <= selectedMonth).reduce((acc, curr) => acc + curr.valor, 0), [currentYearAprops, selectedMonth]);
  const totalComprometido = useMemo(() => currentYearComps.reduce((acc, curr) => acc + curr.valorTotal, 0), [currentYearComps]);
  const executionPercent = totalPresupuestoVigente > 0 ? (totalComprometido / totalPresupuestoVigente) * 100 : 0;

  const fetchInsight = async () => {
    setLoadingInsight(true);
    const res = await getFinancialInsight({ ejecucion: executionPercent.toFixed(1) + "%", mes: selectedMonth, anio: selectedYear });
    setInsight(res);
    setLoadingInsight(false);
  };

  const handleModuleSwitch = (mod: AppModule) => {
    setActiveModule(mod);
    setAdminView('NONE');
    setIsMobileMenuOpen(false);
  };

  const handleAdminSwitch = (view: AdminView) => {
    setAdminView(view);
    setIsMobileMenuOpen(false);
  };

  if (!isReady) return <div className="h-screen w-screen flex items-center justify-center bg-slate-900 text-emerald-500 font-black uppercase tracking-widest">Iniciando SGT Turismo...</div>;

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden w-full relative">
      {/* Sidebar Desktop */}
      <aside className={`${isSidebarOpen ? 'w-72' : 'w-20'} hidden md:flex flex-col bg-slate-900 text-white transition-all duration-500 ease-in-out z-50 border-r border-slate-800 shadow-2xl`}>
        <div className="p-8 flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl flex-shrink-0 flex items-center justify-center font-black text-slate-900 shadow-lg shadow-emerald-500/30">S</div>
            {isSidebarOpen && <h2 className="font-black text-xl tracking-tighter text-white">SGT <span className="text-emerald-500">Turismo</span></h2>}
          </div>
        </div>
        <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto no-scrollbar">
          <div className={`${!isSidebarOpen && 'text-center'} text-[9px] font-black text-slate-500 uppercase tracking-widest px-3 mb-4`}>Visualización</div>
          <button onClick={() => handleModuleSwitch('PRESUPUESTAL')} className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all group ${activeModule === 'PRESUPUESTAL' && adminView === 'NONE' ? 'bg-emerald-500 text-slate-900 shadow-xl' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
            <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" strokeWidth="2.5"/></svg>
            {isSidebarOpen && <span className="font-bold text-sm truncate">Finanzas</span>}
          </button>
          <button onClick={() => handleModuleSwitch('OPERATIVO')} className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all group ${activeModule === 'OPERATIVO' && adminView === 'NONE' ? 'bg-emerald-500 text-slate-900 shadow-xl' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
            <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" strokeWidth="2.5"/></svg>
            {isSidebarOpen && <span className="font-bold text-sm truncate">Operación</span>}
          </button>
          <div className="pt-8 mt-8 border-t border-slate-800/50">
             <div className={`${!isSidebarOpen && 'text-center'} text-[9px] font-black text-slate-500 uppercase tracking-widest px-3 mb-4`}>Administración</div>
             <button onClick={() => handleAdminSwitch('FINANCIAL')} className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all ${adminView === 'FINANCIAL' ? 'bg-white text-slate-900 shadow-xl' : 'text-slate-500 hover:bg-slate-800 hover:text-white'}`}>
               <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2" strokeWidth="2"/></svg>
               {isSidebarOpen && <span className="font-bold text-sm truncate">Admin Financiero</span>}
             </button>
             <button onClick={() => handleAdminSwitch('OPERATIONAL')} className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all mt-2 ${adminView === 'OPERATIONAL' ? 'bg-white text-slate-900 shadow-xl' : 'text-slate-500 hover:bg-slate-800 hover:text-white'}`}>
               <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5" strokeWidth="2"/></svg>
               {isSidebarOpen && <span className="font-bold text-sm truncate">Admin Operativo</span>}
             </button>
          </div>
        </nav>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-6 text-slate-500 hover:text-white transition-colors border-t border-slate-800/50 flex justify-center">
          <svg className={`w-6 h-6 transition-transform duration-500 ${!isSidebarOpen && 'rotate-180'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2.5" d="M11 19l-7-7 7-7m8 14l-7-7 7-7"/></svg>
        </button>
      </aside>

      {/* Menú Móvil Overlay */}
      <div className={`fixed inset-0 bg-slate-900/95 z-[100] transition-all duration-300 md:hidden ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="p-8 flex flex-col h-full">
          <div className="flex justify-between items-center mb-12">
            <h2 className="font-black text-2xl text-emerald-500">SGT TURISMO</h2>
            <button onClick={() => setIsMobileMenuOpen(false)} className="text-white p-2">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeWidth="3"/></svg>
            </button>
          </div>
          <div className="space-y-6">
            <button onClick={() => handleModuleSwitch('PRESUPUESTAL')} className="w-full text-left text-xl font-black text-white uppercase tracking-widest border-b border-slate-700 pb-4">Finanzas</button>
            <button onClick={() => handleModuleSwitch('OPERATIVO')} className="w-full text-left text-xl font-black text-white uppercase tracking-widest border-b border-slate-700 pb-4">Operación</button>
            <button onClick={() => handleAdminSwitch('FINANCIAL')} className="w-full text-left text-xl font-black text-emerald-400 uppercase tracking-widest border-b border-slate-700 pb-4">Admin Financiero</button>
            <button onClick={() => handleAdminSwitch('OPERATIONAL')} className="w-full text-left text-xl font-black text-emerald-400 uppercase tracking-widest border-b border-slate-700 pb-4">Admin Operativo</button>
          </div>
        </div>
      </div>

      {/* Contenido Principal */}
      <div className="flex-1 overflow-y-auto flex flex-col relative bg-slate-50 no-scrollbar">
        <header className="bg-white/90 backdrop-blur-md px-6 md:px-10 py-6 border-b border-slate-200 sticky top-0 z-40 flex justify-between items-center shadow-sm">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden text-slate-900">
               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" strokeWidth="2.5"/></svg>
            </button>
            <div>
              <h1 className="text-lg md:text-2xl font-black text-slate-900 tracking-tight uppercase leading-none">
                {adminView === 'FINANCIAL' ? 'Gestión Presupuestal' : adminView === 'OPERATIONAL' ? 'Control Técnico y de Campo' : activeModule === 'PRESUPUESTAL' ? 'Análisis Financiero' : 'Ejecución de Metas'}
              </h1>
              <div className="flex items-center gap-2 mt-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Sistema de Gestión Turística Gaitán</span>
              </div>
            </div>
          </div>
          <button onClick={fetchInsight} disabled={loadingInsight} className="hidden md:flex bg-slate-900 text-emerald-400 px-6 py-3 rounded-2xl font-black text-[10px] uppercase shadow-xl hover:scale-105 transition-all items-center gap-2">
             {loadingInsight ? 'Analizando...' : 'Análisis Estratégico AI'}
          </button>
        </header>

        <main className="p-4 md:p-10 max-w-[1600px] mx-auto w-full flex-1 no-scrollbar">
          {adminView === 'FINANCIAL' && (
            <AdminFinancialPanel metas={metas} rubros={MOCK_RUBROS} fuentes={MOCK_FUENTES} apropiaciones={apropiaciones} compromisos={compromisos} selectedYear={selectedYear} onAddMeta={m=>setMetas([...metas, m])} onUpdateMeta={m=>setMetas(metas.map(old=>old.id === m.id ? m : old))} onDeleteMeta={id=>setMetas(metas.filter(m=>m.id !== id))} onAddRubro={()=>{}} onUpdateRubro={()=>{}} onDeleteRubro={()=>{}} onAddFuente={()=>{}} onUpdateFuente={()=>{}} onDeleteFuente={()=>{}} onAddApropiacion={a=>setApropiaciones([...apropiaciones, a])} onAddCompromiso={c=>setCompromisos([...compromisos, c])} onDeleteAprop={id=>setApropiaciones(apropiaciones.filter(a=>a.id!==id))} onDeleteCompromiso={id=>setCompromisos(compromisos.filter(c=>c.id!==id))} onClose={()=>setAdminView('NONE')} />
          )}
          {adminView === 'OPERATIONAL' && (
            <AdminOperationalPanel metas={metas} actividades={actividades} prestadores={prestadores} funcionarios={funcionarios} caracterizaciones={caracterizaciones} promociones={promociones} eventos={eventos} capacitaciones={capacitaciones} controlesPST={controlesPST} selectedYear={selectedYear} onAddActividad={a=>setActividades([...actividades, a])} onUpdateActividad={a=>setActividades(actividades.map(old=>old.id===a.id?a:old))} onDeleteActividad={id=>setActividades(actividades.filter(a=>a.id!==id))} onUpdatePrestadores={setPrestadores} onUpdateFuncionarios={setFuncionarios} onUpdateCaracterizaciones={setCaracterizaciones} onUpdatePromociones={setPromociones} onUpdateEventos={setEventos} onUpdateCapacitaciones={setCapacitaciones} onUpdateControlesPST={setControlesPST} onClose={()=>setAdminView('NONE')} />
          )}
          {adminView === 'NONE' && (
            <div className="space-y-8 fade-in-up">
              <DashboardHeader selectedYear={selectedYear} selectedMonth={selectedMonth} onYearChange={setSelectedYear} onMonthChange={setSelectedMonth} />
              {activeModule === 'PRESUPUESTAL' ? (
                <>
                  <KPIContainer presupuesto={totalPresupuestoVigente} adiciones={0} gastos={totalComprometido} disponible={totalPresupuestoVigente - totalComprometido} ejecucion={executionPercent} />
                  <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
                    <div className="xl:col-span-8 bg-white bi-card rounded-[2.5rem] overflow-hidden min-h-[600px]"><BudgetTable rows={budgetTableData} /></div>
                    <div className="xl:col-span-4 space-y-8">
                      <div className="bg-white bi-card rounded-[2.5rem] p-8"><BudgetPieChart data={budgetTableData.map(d => ({ name: `Meta ${d.rubro}`, value: d.gastos }))} /></div>
                      <div className="bg-slate-900 rounded-[3rem] p-10 text-white text-center shadow-2xl relative overflow-hidden group">
                          <div className="text-emerald-500 text-6xl font-black mb-2 tracking-tighter">{executionPercent.toFixed(1)}%</div>
                          <div className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Eficiencia Consolidada</div>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <OperationalView metas={metas} actividades={actividades} prestadores={prestadores} caracterizaciones={caracterizaciones} selectedYear={selectedYear} />
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
