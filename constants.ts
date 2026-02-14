
import { Apropiacion, Compromiso, MetaGeneral, RubroMaestro, FuenteMaestra, ActividadOperativa, PrestadorTuristico, CategoriaPrestador, Ubicacion, Funcionario, CaracterizacionPoblacion } from './types';

export const UBICACIONES_PUERTO_GAITAN: Ubicacion[] = [
  { id: "B1", nombre: "B. Arnaldo Rio Bueno", codigo: "B1", orden: 1 },
  { id: "B7", nombre: "B. Centro", codigo: "B7", orden: 7 },
  { id: "B12", nombre: "B. Manacacias", codigo: "B12", orden: 12 },
  { id: "V18", nombre: "V. Puente Arimena", codigo: "V18", orden: 50 },
  { id: "V24", nombre: "V. Rubiales", codigo: "V24", orden: 56 },
  { id: "V26", nombre: "V. San Pedro de Arimena", codigo: "V26", orden: 58 }
];

export const GRUPOS_ETARIOS = [
  "Infancia (04 - 11 años)", 
  "Adolescencia (12 - 13 años)", 
  "Juventud (14 - 28 años)", 
  "Adultez (29 - 59 años)", 
  "Persona Mayor (60 años y más)"
];

export const TIPOS_DOCUMENTO = [
  "Registro Civil", 
  "Tarjeta de Identidad", 
  "Cedula de Ciudadanía", 
  "Cedula de Extranjería", 
  "Pasaporte", 
  "Permiso Especial de Permanencia"
];

export const NIVELES_EDUCATIVOS = [
  "Sin Estudio", 
  "Prescolar", 
  "Básica Primaria", 
  "Básica Secundaria", 
  "Media Académica (10° y 11°)", 
  "Bachiller", 
  "Técnico", 
  "Tecnólogo", 
  "Universitario", 
  "Profesional", 
  "Profesional con Posgrado"
];

export const GRUPOS_POBLACIONALES = [
  "Afrodescendientes", 
  "Indígena", 
  "OSIGD (LGBTIQ)", 
  "Mestizo", 
  "Mulato", 
  "Víctimas"
];

export const JORNADAS = [
  "MAÑANA", 
  "TARDE", 
  "MAÑANA Y TARDE", 
  "VIRTUAL"
];

export const TIPOS_DISCAPACIDAD = [
  "No Aplica", 
  "Auditiva", 
  "Física", 
  "Intelectual", 
  "Múltiple", 
  "Psicosocial", 
  "Sensorial de voz y habla", 
  "Visual"
];

export const CENTROS_POBLADOS = [
  "URBANO", 
  "RURAL"
];

export const TIPOS_PST_CARACTERIZACION = [
  "No Aplica", 
  "Hoteleros", 
  "Restaurantes", 
  "Operadores Turísticos", 
  "Centro Recreacionales", 
  "Fincas Agroturísticas"
];

export const ACTIVIDADES_TURISMO_BASE = [
  "Capacitacion",
  "Control P.S.T.",
  "Inscripcion al RNT"
];

export const MOCK_FUNCIONARIOS: Funcionario[] = [
  { id: "fun-1", nombre: "LUIS FERNANDO CORDOBA MOSQUERA", cargo: "Gestor de Calidad" },
  { id: "fun-2", nombre: "TANIA PAMELA MENDOZA HERRERA", cargo: "Coordinadora de Turismo" }
];

export const MOCK_METAS: MetaGeneral[] = [
  { id: "073", codigoProyecto: "2026-BPIN-001", numeroMeta: 1, nombre: "SERVICIO DE PROMOCIÓN TURÍSTICA", anio: 2026 },
  { id: "074", codigoProyecto: "2026-BPIN-002", numeroMeta: 2, nombre: "FORTALECIMIENTO DE INFRAESTRUCTURA", anio: 2026 },
  { id: "075", codigoProyecto: "2026-BPIN-003", numeroMeta: 3, nombre: "CAPACITACIÓN A PRESTADORES", anio: 2026 },
];

export const MOCK_ACTIVIDADES: ActividadOperativa[] = [
  { id: "act-1", metaId: "073", descripcion: "Control P.S.T.", responsable: "LUIS FERNANDO CORDOBA MOSQUERA", fechaEntrega: "2026-02-25", estado: "EN_PROCESO", progreso: 45, anio: 2026 }
];

export const MOCK_PRESTADORES: PrestadorTuristico[] = [
  { id: "pst-1", nombre: "Hotel Las Palmas", categoria: "Hoteles", ubicacionId: "B7", estadoControl: "AL_DIA", rnt: "12345" }
];

export const COLORS = ['#F59E0B', '#FBBF24', '#D97706', '#B45309', '#78350F'];
export const STATUS_COLORS = {
  PENDIENTE: '#94a3b8',
  EN_PROCESO: '#3b82f6',
  COMPLETADA: '#10b981',
  RETRASADA: '#ef4444'
};

export const MOCK_RUBROS: RubroMaestro[] = [{ codigo: "3502045", descripcion: "SERVICIO DE PROMOCIÓN Y DESARROLLO" }];
export const MOCK_FUENTES: FuenteMaestra[] = [{ codigo: "1028" }];
export const MOCK_APROPIACIONES: Apropiacion[] = [];
export const MOCK_COMPROMISOS: Compromiso[] = [];
export const MOCK_CARACTERIZACIONES: CaracterizacionPoblacion[] = [];
