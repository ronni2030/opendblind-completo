/**
 * Dashboard Service - Métricas y estadísticas del sistema
 */

// Función helper para simular delay de red
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Datos mock de métricas
const mockMetrics = {
  usuarios: {
    total: 150,
    activos: 120,
    nuevosHoy: 5,
    bloqueados: 3
  },
  lugaresFavoritos: 450,
  zonasSeguras: 25,
  puntosCriticos: 12,
  contactosEmergencia: 380,
  rutas: {
    hoy: 45,
    total: 3200,
    rutasCompletadas: 2850
  },
  incidencias: {
    total: 85,
    resueltas: 60,
    pendientes: 25
  },
  soporte: {
    pendientes: 15,
    enProceso: 8,
    resueltos: 120
  },
  configuracion: {
    activas: 12,
    personalizadas: 8
  },
  tarjetas: {
    generadas: 95
  },
  notificaciones: {
    enviadas: 450,
    plantillas: 15
  },
  usoModulos: {
    dashboard: 250,
    usuarios: 180,
    lugares: 150,
    navegacion: 200,
    incidencias: 85,
    soporte: 143
  }
};

export const dashboardService = {
  /**
   * Obtiene el resumen de métricas del dashboard
   * @returns {Promise<object>} Métricas del sistema
   */
  getMetricsResumen: async () => {
    await delay(300);
    return {
      success: true,
      data: mockMetrics
    };
  },
};

export default dashboardService;
