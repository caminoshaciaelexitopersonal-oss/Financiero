
export interface MetaGeneral {
  id: string; 
  codigoProyecto: string; 
  numeroMeta: number; 
  nombre: string;
  anio: number;
}

export interface RubroMaestro {
  codigo: string;
  descripcion: string;
}

export interface FuenteMaestra {
  codigo: string;
}

export type TipoMovimiento = 'INICIAL' | 'ADICION' | 'REDUCCION';

export interface Apropiacion {
  id: string;
  tipo: TipoMovimiento;
  valor: number; 
  mes: number; 
  mesNombre: string;
  rubro: string;
  descripcionRubro: string;
  fuente: string;
  metaId: string;
  anio: number;
  apropiacionDefinitiva: number; 
  adicionesTurismo: number;
  apropiacionTotalFuente: number;
}

export interface Compromiso {
  id: string;
  rubro: string;
  descripcion: string;
  numeroContrato: string;
  modalidad: string;
  objeto: string;
  contratista: string;
  fuente: string;
  valorTotal: number;
  diaInicio: number; 
  mesInicio: number;
  duracionMeses: number;
  metaId: string;
  anio: number;
}

export type EstadoActividad = 'PENDIENTE' | 'EN_PROCESO' | 'COMPLETADA' | 'RETRASADA';

export interface ActividadOperativa {
  id: string;
  metaId: string;
  descripcion: string;
  responsable: string;
  fechaEntrega: string;
  estado: EstadoActividad;
  progreso: number; // 0-100
  anio: number;
}

export interface Ubicacion {
  id: string;
  nombre: string;
  codigo: string;
  orden: number;
}

export interface Funcionario {
  id: string;
  nombre: string;
  cargo?: string;
}

export interface PromocionTuristica {
  id: string;
  nombre: string;
  fecha: string;
  metaId: string;
  anio: number;
}

export interface EventoFeria {
  id: string;
  nombre: string;
  fecha: string;
  metaId: string;
  anio: number;
}

export interface Capacitacion {
  id: string;
  tema: string;
  fecha: string;
  lugar: string;
  asistentes: number;
  capacitador: string;
  metaId: string;
  anio: number;
}

export type ResultadoControl = 'APROBADO' | 'OBSERVACIONES' | 'SANCIONADO';

export interface ControlPST {
  id: string;
  prestadorId: string;
  fecha: string;
  resultado: ResultadoControl;
  observaciones: string;
  metaId: string;
  anio: number;
}

export interface CaracterizacionPoblacion {
  id: string;
  nombreCiudadano: string;
  cedula: string;
  celular: string;
  correo: string;
  edad: number;
  grupoEtario: string;
  tipoDocumento: string;
  nivelEducativo: string;
  grupoPoblacional: string;
  jornada: string;
  tipoDiscapacidad: string;
  centroPoblado: string;
  actividadReferencia: string;
  funcionarioResponsable?: string;
  tipoPst: string;
  fecha: string;
}

export type CategoriaPrestador = 'Centro_Recreacionales' | 'Hoteles' | 'Operador_Turistico' | 'Restaurantes' | 'Finca_Agroturisticas';

export interface PrestadorTuristico {
  id: string;
  nombre: string;
  categoria: CategoriaPrestador;
  ubicacionId: string;
  ultimoControl?: string; 
  estadoControl: 'AL_DIA' | 'PENDIENTE' | 'CRITICO';
  rnt?: string;
}

export enum MonthNames {
  "Enero" = 1,
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre"
}
