/**
 * Services Index - Exportaciones centralizadas de todos los servicios
 */

import http from '../core/services/httpClient';
import dashboardService from '../modules/dashboard/services/dashboardService';
import configuracionService from '../modules/configuracion/services/configuracionService';
import incidenciasService from '../modules/incidencias/services/incidenciasService';
import soporteService from '../modules/soporte/services/soporteService';
import usuariosService from '../modules/usuarios/services/usuariosService';
import lugaresService from '../modules/lugares/services/lugaresService';
import contactosService from '../modules/contactos/services/contactosService';
import navegacionService from '../modules/navegacion/services/navegacionService';


export { http };
export { dashboardService };
export { configuracionService };
export { incidenciasService };
export { soporteService };
export { usuariosService };
export { lugaresService };
export { contactosService };
export { navegacionService };

export const { getMetricsResumen } = dashboardService;

export const {
  getConfiguracionGlobal,
  updateConfiguracionGlobal,
  updateConfigField,
  resetConfiguracion
} = configuracionService;

export const {
  getIncidencias,
  getIncidencia,
  createIncidencia,
  updateIncidencia,
  deleteIncidencia
} = incidenciasService;

export const {
  getTickets,
  getTicket,
  updateTicket,
  deleteTicket,
  addRespuestaTicket
} = soporteService;

export const {
  getUsuarios,
  getUsuario,
  buscarUsuarios,
  getEstadisticas: getEstadisticasUsuarios,
  createUsuario,
  updateUsuario,
  cambiarEstado: cambiarEstadoUsuario,
  deleteUsuario,
  asignarRol,
  removerRol
} = usuariosService;

export const {
  getLugares,
  createLugar,
  updateLugar,
  deleteLugar,
  getZonasSeguras,
  createZona,
  updateZona,
  deleteZona
} = lugaresService;

export const {
  getContactos,
  getContactoPorUsuario,
  getContacto,
  createContacto,
  updateContacto,
  deleteContacto,
  getEstadisticas: getEstadisticasContactos
} = contactosService;

export const {
  getRutas,
  getRuta,
  getRutasPorUsuario,
  getEstadisticas: getEstadisticasNavegacion,
  getZonasMasUsadas,
  getConfiguracionNavegacion,
  updateConfiguracionNavegacion,
  getHistorialTracking,
  limpiarHistorialAntiguo
} = navegacionService;

export default {
  http,
  dashboard: dashboardService,
  configuracion: configuracionService,
  incidencias: incidenciasService,
  soporte: soporteService,
  usuarios: usuariosService,
  lugares: lugaresService,
  contactos: contactosService,
  navegacion: navegacionService
};
