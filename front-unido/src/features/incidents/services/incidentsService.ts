/**
 * Servicio de Incidencias - OpenBlind Cliente
 * VERSIÓN MOCK CON DATOS QUEMADOS (Sin backend)
 */

export interface Incidencia {
  idIncidencia?: number;
  idUsuario: number;
  tipo: 'obstaculo' | 'obra' | 'zona_peligrosa' | 'otro';
  descripcion: string;
  latitud: number;
  longitud: number;
  estado: 'abierto' | 'en_revision' | 'resuelto' | 'descartado';
  activo?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// ============================================
// DATOS QUEMADOS (MOCK DATA)
// ============================================
let mockIncidencias: Incidencia[] = [
  {
    idIncidencia: 1,
    idUsuario: 1,
    tipo: 'obstaculo',
    descripcion: 'Bache grande en medio de la acera, dificulta el paso',
    latitud: -0.1807,
    longitud: -78.4678,
    estado: 'abierto',
    activo: true,
    createdAt: '2024-03-15T10:30:00Z',
    updatedAt: '2024-03-15T10:30:00Z',
  },
  {
    idIncidencia: 2,
    idUsuario: 1,
    tipo: 'obra',
    descripcion: 'Construcción en progreso, acera bloqueada temporalmente',
    latitud: -0.1845,
    longitud: -78.4735,
    estado: 'en_revision',
    activo: true,
    createdAt: '2024-03-14T14:20:00Z',
    updatedAt: '2024-03-16T09:00:00Z',
  },
  {
    idIncidencia: 3,
    idUsuario: 2,
    tipo: 'zona_peligrosa',
    descripcion: 'Alcantarilla sin tapa en la esquina, peligro de caída',
    latitud: -0.1765,
    longitud: -78.4823,
    estado: 'abierto',
    activo: true,
    createdAt: '2024-03-16T08:15:00Z',
    updatedAt: '2024-03-16T08:15:00Z',
  },
  {
    idIncidencia: 4,
    idUsuario: 1,
    tipo: 'obstaculo',
    descripcion: 'Árbol caído bloqueando el paso peatonal',
    latitud: -0.1698,
    longitud: -78.4856,
    estado: 'resuelto',
    activo: false,
    createdAt: '2024-03-10T16:00:00Z',
    updatedAt: '2024-03-12T10:00:00Z',
  },
  {
    idIncidencia: 5,
    idUsuario: 3,
    tipo: 'otro',
    descripcion: 'Poste de luz caído en la vereda',
    latitud: -0.1823,
    longitud: -78.4701,
    estado: 'abierto',
    activo: true,
    createdAt: '2024-03-17T11:45:00Z',
    updatedAt: '2024-03-17T11:45:00Z',
  },
  {
    idIncidencia: 6,
    idUsuario: 2,
    tipo: 'zona_peligrosa',
    descripcion: 'Cruce peligroso sin semáforo ni paso peatonal',
    latitud: -0.1955,
    longitud: -78.4876,
    estado: 'en_revision',
    activo: true,
    createdAt: '2024-03-13T09:30:00Z',
    updatedAt: '2024-03-15T14:20:00Z',
  },
  {
    idIncidencia: 7,
    idUsuario: 1,
    tipo: 'obra',
    descripcion: 'Reparación de tubería, acera cerrada por 2 días',
    latitud: -0.1890,
    longitud: -78.4790,
    estado: 'descartado',
    activo: false,
    createdAt: '2024-03-08T07:00:00Z',
    updatedAt: '2024-03-09T16:00:00Z',
  },
];

let nextId = 8;

// Simular delay de red
const delay = (ms: number = 400) => new Promise(resolve => setTimeout(resolve, ms));

// ============================================
// SERVICIO MOCK
// ============================================
export const incidentsService = {
  /**
   * Obtener incidencias de un usuario
   */
  async getByUsuario(idUsuario: number): Promise<Incidencia[]> {
    await delay(300);
    return mockIncidencias
      .filter(inc => inc.idUsuario === idUsuario)
      .map(inc => ({ ...inc }));
  },

  /**
   * Obtener incidencias cercanas a una ubicación
   */
  async getNearby(
    latitud: number,
    longitud: number,
    radio: number = 1000
  ): Promise<Incidencia[]> {
    await delay(400);

    // Calcular distancia simple (Haversine)
    const calcularDistancia = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
      const R = 6371000; // Radio de la Tierra en metros
      const dLat = ((lat2 - lat1) * Math.PI) / 180;
      const dLon = ((lon2 - lon1) * Math.PI) / 180;
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((lat1 * Math.PI) / 180) *
          Math.cos((lat2 * Math.PI) / 180) *
          Math.sin(dLon / 2) *
          Math.sin(dLon / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      return R * c;
    };

    return mockIncidencias
      .filter(inc => {
        const distancia = calcularDistancia(latitud, longitud, inc.latitud, inc.longitud);
        return distancia <= radio && inc.activo;
      })
      .map(inc => ({ ...inc }));
  },

  /**
   * Crear nueva incidencia
   */
  async create(data: {
    idUsuario: number;
    tipo: 'obstaculo' | 'obra' | 'zona_peligrosa' | 'otro';
    descripcion: string;
    latitud: number;
    longitud: number;
  }): Promise<Incidencia> {
    await delay(500);

    const nuevaIncidencia: Incidencia = {
      idIncidencia: nextId++,
      idUsuario: data.idUsuario,
      tipo: data.tipo,
      descripcion: data.descripcion,
      latitud: data.latitud,
      longitud: data.longitud,
      estado: 'abierto',
      activo: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    mockIncidencias.push(nuevaIncidencia);
    return { ...nuevaIncidencia };
  },

  /**
   * Actualizar incidencia (editar descripción mientras está abierta)
   */
  async update(
    id: number,
    data: {
      descripcion?: string;
      tipo?: 'obstaculo' | 'obra' | 'zona_peligrosa' | 'otro';
    }
  ): Promise<Incidencia> {
    await delay(400);

    const index = mockIncidencias.findIndex(inc => inc.idIncidencia === id);
    if (index === -1) {
      throw new Error('Incidencia no encontrada');
    }

    const incidenciaActual = mockIncidencias[index]!;
    mockIncidencias[index] = {
      ...incidenciaActual,
      descripcion: data.descripcion ?? incidenciaActual.descripcion,
      tipo: data.tipo ?? incidenciaActual.tipo,
      updatedAt: new Date().toISOString(),
    };

    return { ...mockIncidencias[index] };
  },

  /**
   * Cerrar incidencia
   */
  async close(id: number): Promise<void> {
    await delay(300);

    const index = mockIncidencias.findIndex(inc => inc.idIncidencia === id);
    if (index === -1) {
      throw new Error('Incidencia no encontrada');
    }

    mockIncidencias[index] = {
      ...mockIncidencias[index]!,
      estado: 'resuelto',
      activo: false,
      updatedAt: new Date().toISOString(),
    };
  },

  /**
   * Eliminar incidencia (si fue un error)
   */
  async delete(id: number): Promise<void> {
    await delay(300);

    const index = mockIncidencias.findIndex(inc => inc.idIncidencia === id);
    if (index === -1) {
      throw new Error('Incidencia no encontrada');
    }

    mockIncidencias.splice(index, 1);
  },
};
