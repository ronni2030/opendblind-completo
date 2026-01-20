/**
 * Servicio de Gestión de Navegación y Geolocalización
 */

// Función helper para simular delay de red
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Datos mock de rutas
let mockRutas = [
  { idRuta: 1, idUsuario: 1, origen: 'Casa', destino: 'Hospital General', distancia: 2500, duracion: 900, fecha: '2026-01-15', completada: true },
  { idRuta: 2, idUsuario: 1, origen: 'Hospital General', destino: 'Parque Central', distancia: 1800, duracion: 600, fecha: '2026-01-15', completada: true },
  { idRuta: 3, idUsuario: 2, origen: 'Casa', destino: 'Mercado Municipal', distancia: 3200, duracion: 1200, fecha: '2026-01-15', completada: true },
  { idRuta: 4, idUsuario: 2, origen: 'Mercado Municipal', destino: 'Biblioteca Pública', distancia: 1500, duracion: 500, fecha: '2026-01-15', completada: false },
  { idRuta: 5, idUsuario: 3, origen: 'Oficina', destino: 'Centro Comercial Plaza', distancia: 4500, duracion: 1500, fecha: '2026-01-14', completada: true },
  { idRuta: 6, idUsuario: 3, origen: 'Centro Comercial Plaza', destino: 'Casa', distancia: 5000, duracion: 1800, fecha: '2026-01-14', completada: true },
  { idRuta: 7, idUsuario: 4, origen: 'Casa', destino: 'Centro Deportivo', distancia: 2200, duracion: 800, fecha: '2026-01-14', completada: true },
  { idRuta: 8, idUsuario: 4, origen: 'Centro Deportivo', destino: 'Farmacia del Ahorro', distancia: 1200, duracion: 400, fecha: '2026-01-14', completada: true },
  { idRuta: 9, idUsuario: 5, origen: 'Casa', destino: 'Terminal de Autobuses', distancia: 6000, duracion: 2000, fecha: '2026-01-13', completada: true },
  { idRuta: 10, idUsuario: 5, origen: 'Terminal de Autobuses', destino: 'Oficinas Municipales', distancia: 3500, duracion: 1100, fecha: '2026-01-13', completada: true },
  { idRuta: 11, idUsuario: 6, origen: 'Casa', destino: 'Clínica Santa María', distancia: 2800, duracion: 950, fecha: '2026-01-13', completada: false },
  { idRuta: 12, idUsuario: 6, origen: 'Parque Central', destino: 'Restaurante El Buen Sabor', distancia: 1600, duracion: 550, fecha: '2026-01-13', completada: true },
  { idRuta: 13, idUsuario: 7, origen: 'Casa', destino: 'Estación de Bomberos', distancia: 4200, duracion: 1400, fecha: '2026-01-12', completada: true },
  { idRuta: 14, idUsuario: 7, origen: 'Mercado Municipal', destino: 'Hospital General', distancia: 2100, duracion: 700, fecha: '2026-01-12', completada: true },
  { idRuta: 15, idUsuario: 8, origen: 'Casa', destino: 'Biblioteca Pública', distancia: 1900, duracion: 650, fecha: '2026-01-12', completada: true },
  { idRuta: 16, idUsuario: 8, origen: 'Biblioteca Pública', destino: 'Centro Comercial Plaza', distancia: 3300, duracion: 1050, fecha: '2026-01-12', completada: true },
  { idRuta: 17, idUsuario: 9, origen: 'Casa', destino: 'Oficinas Municipales', distancia: 3800, duracion: 1250, fecha: '2026-01-11', completada: true },
  { idRuta: 18, idUsuario: 9, origen: 'Oficinas Municipales', destino: 'Parque Central', distancia: 2400, duracion: 850, fecha: '2026-01-11', completada: true },
  { idRuta: 19, idUsuario: 10, origen: 'Casa', destino: 'Centro Deportivo', distancia: 2600, duracion: 900, fecha: '2026-01-11', completada: false },
  { idRuta: 20, idUsuario: 10, origen: 'Centro Deportivo', destino: 'Farmacia del Ahorro', distancia: 1100, duracion: 380, fecha: '2026-01-11', completada: true },
  { idRuta: 21, idUsuario: 1, origen: 'Casa', destino: 'Mercado Municipal', distancia: 2900, duracion: 1000, fecha: '2026-01-10', completada: true },
  { idRuta: 22, idUsuario: 2, origen: 'Casa', destino: 'Parque Central', distancia: 1700, duracion: 600, fecha: '2026-01-10', completada: true },
  { idRuta: 23, idUsuario: 3, origen: 'Casa', destino: 'Hospital General', distancia: 2500, duracion: 850, fecha: '2026-01-09', completada: true },
  { idRuta: 24, idUsuario: 4, origen: 'Casa', destino: 'Terminal de Autobuses', distancia: 5800, duracion: 1900, fecha: '2026-01-09', completada: true },
  { idRuta: 25, idUsuario: 5, origen: 'Casa', destino: 'Centro Comercial Plaza', distancia: 4100, duracion: 1350, fecha: '2026-01-09', completada: true },
  { idRuta: 26, idUsuario: 6, origen: 'Casa', destino: 'Oficinas Municipales', distancia: 3600, duracion: 1200, fecha: '2026-01-08', completada: true },
  { idRuta: 27, idUsuario: 7, origen: 'Casa', destino: 'Biblioteca Pública', distancia: 2000, duracion: 700, fecha: '2026-01-08', completada: true },
  { idRuta: 28, idUsuario: 8, origen: 'Casa', destino: 'Clínica Santa María', distancia: 2700, duracion: 920, fecha: '2026-01-08', completada: true },
  { idRuta: 29, idUsuario: 9, origen: 'Casa', destino: 'Restaurante El Buen Sabor', distancia: 3400, duracion: 1100, fecha: '2026-01-07', completada: true },
  { idRuta: 30, idUsuario: 10, origen: 'Casa', destino: 'Estación de Bomberos', distancia: 4000, duracion: 1300, fecha: '2026-01-07', completada: true }
];

let nextRutaId = 31;

// Configuración de navegación
let configuracionNavegacion = {
  precisionGPS: 10,
  recalculoAutomatico: true,
  alertasVoz: true,
  unidadDistancia: 'metros',
  velocidadMaximaAlerta: 80
};

const navegacionService = {
  async getRutas(params = {}) {
    await delay(300);
    let resultado = [...mockRutas];

    if (params.idUsuario) {
      resultado = resultado.filter(r => r.idUsuario === parseInt(params.idUsuario));
    }
    if (params.completada !== undefined) {
      resultado = resultado.filter(r => r.completada === (params.completada === 'true' || params.completada === true));
    }
    if (params.fechaDesde) {
      resultado = resultado.filter(r => r.fecha >= params.fechaDesde);
    }
    if (params.fechaHasta) {
      resultado = resultado.filter(r => r.fecha <= params.fechaHasta);
    }

    return {
      success: true,
      data: resultado
    };
  },

  async getRuta(id) {
    await delay(200);
    const ruta = mockRutas.find(r => r.idRuta === parseInt(id));
    if (!ruta) {
      return {
        success: false,
        error: 'Ruta no encontrada'
      };
    }
    return {
      success: true,
      data: ruta
    };
  },

  async getRutasPorUsuario(usuarioId) {
    await delay(250);
    const rutas = mockRutas.filter(r => r.idUsuario === parseInt(usuarioId));
    return {
      success: true,
      data: rutas
    };
  },

  async getEstadisticas() {
    await delay(250);
    const stats = {
      totalRutas: mockRutas.length,
      rutasCompletadas: mockRutas.filter(r => r.completada).length,
      rutasIncompletas: mockRutas.filter(r => !r.completada).length,
      distanciaTotal: mockRutas.reduce((sum, r) => sum + r.distancia, 0),
      duracionTotal: mockRutas.reduce((sum, r) => sum + r.duracion, 0),
      promedioDistancia: Math.round(mockRutas.reduce((sum, r) => sum + r.distancia, 0) / mockRutas.length),
      promedioDuracion: Math.round(mockRutas.reduce((sum, r) => sum + r.duracion, 0) / mockRutas.length),
      rutasHoy: mockRutas.filter(r => r.fecha === '2026-01-15').length
    };
    return {
      success: true,
      data: stats
    };
  },

  async getZonasMasUsadas() {
    await delay(250);
    const zonasConteo = {};

    mockRutas.forEach(ruta => {
      zonasConteo[ruta.origen] = (zonasConteo[ruta.origen] || 0) + 1;
      zonasConteo[ruta.destino] = (zonasConteo[ruta.destino] || 0) + 1;
    });

    const zonasMasUsadas = Object.entries(zonasConteo)
      .map(([zona, count]) => ({ zona, visitas: count }))
      .sort((a, b) => b.visitas - a.visitas)
      .slice(0, 10);

    return {
      success: true,
      data: zonasMasUsadas
    };
  },

  async getConfiguracionNavegacion() {
    await delay(200);
    return {
      success: true,
      data: configuracionNavegacion
    };
  },

  async updateConfiguracionNavegacion(data) {
    await delay(300);
    configuracionNavegacion = {
      ...configuracionNavegacion,
      ...data
    };
    return {
      success: true,
      data: configuracionNavegacion
    };
  },

  async getHistorialTracking(params = {}) {
    await delay(300);
    // Simula historial de tracking basado en rutas
    const historial = mockRutas.map(ruta => ({
      idTracking: ruta.idRuta,
      idRuta: ruta.idRuta,
      idUsuario: ruta.idUsuario,
      latitud: 19.4326 + (Math.random() * 0.05),
      longitud: -99.1332 + (Math.random() * 0.05),
      fecha: ruta.fecha,
      precision: configuracionNavegacion.precisionGPS
    }));

    let resultado = [...historial];

    if (params.idUsuario) {
      resultado = resultado.filter(h => h.idUsuario === parseInt(params.idUsuario));
    }
    if (params.fechaDesde) {
      resultado = resultado.filter(h => h.fecha >= params.fechaDesde);
    }
    if (params.fechaHasta) {
      resultado = resultado.filter(h => h.fecha <= params.fechaHasta);
    }

    return {
      success: true,
      data: resultado
    };
  },

  async limpiarHistorialAntiguo(dias = 30) {
    await delay(350);
    const fechaLimite = new Date();
    fechaLimite.setDate(fechaLimite.getDate() - dias);
    const fechaLimiteStr = fechaLimite.toISOString().split('T')[0];

    const rutasAntes = mockRutas.length;
    mockRutas = mockRutas.filter(r => r.fecha >= fechaLimiteStr);
    const eliminadas = rutasAntes - mockRutas.length;

    return {
      success: true,
      message: `Se eliminaron ${eliminadas} rutas antiguas`,
      data: {
        eliminadas,
        restantes: mockRutas.length
      }
    };
  }
};

export default navegacionService;

export const {
  getRutas,
  getRuta,
  getRutasPorUsuario,
  getEstadisticas,
  getZonasMasUsadas,
  getConfiguracionNavegacion,
  updateConfiguracionNavegacion,
  getHistorialTracking,
  limpiarHistorialAntiguo
} = navegacionService;
