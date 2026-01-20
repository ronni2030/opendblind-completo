/**
 * Incidencias Service - Gestión de incidencias (CRUD completo)
 *
 * @description Servicio para gestionar incidencias detectadas en el sistema
 */

// Función helper para simular delay de red
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Datos mock de incidencias
let mockIncidencias = [
  { id: 1, titulo: 'Rampa de acceso bloqueada', descripcion: 'La rampa de acceso peatonal está bloqueada por contenedores', zona: 'Centro Histórico', tipo: 'accesibilidad', estado: 'pendiente', fecha: '2026-01-15', usuarioReporte: 'María López' },
  { id: 2, titulo: 'Señalización borrada en cruce', descripcion: 'Las señales de cruce peatonal están desgastadas', zona: 'Av. Principal', tipo: 'señalización', estado: 'en_revision', fecha: '2026-01-14', usuarioReporte: 'Juan Pérez' },
  { id: 3, titulo: 'Bache en acera', descripcion: 'Bache grande que dificulta el paso de sillas de ruedas', zona: 'Barrio Norte', tipo: 'infraestructura', estado: 'resuelta', fecha: '2026-01-13', usuarioReporte: 'Ana Martínez' },
  { id: 4, titulo: 'Semáforo auditivo no funciona', descripcion: 'El semáforo con sonido para personas con discapacidad visual no emite señal', zona: 'Plaza Central', tipo: 'accesibilidad', estado: 'pendiente', fecha: '2026-01-15', usuarioReporte: 'Luis Rodríguez' },
  { id: 5, titulo: 'Falta rampa en esquina', descripcion: 'Esquina sin rampa de acceso', zona: 'Colonia Sur', tipo: 'infraestructura', estado: 'en_revision', fecha: '2026-01-12', usuarioReporte: 'Carmen Sánchez' },
  { id: 6, titulo: 'Señal de alto vandalizada', descripcion: 'Señal de alto pintada y difícil de leer', zona: 'Zona Industrial', tipo: 'señalización', estado: 'pendiente', fecha: '2026-01-14', usuarioReporte: 'Pedro Gómez' },
  { id: 7, titulo: 'Iluminación deficiente', descripcion: 'Paso peatonal con poca iluminación nocturna', zona: 'Parque del Este', tipo: 'otro', estado: 'pendiente', fecha: '2026-01-13', usuarioReporte: 'Laura Fernández' },
  { id: 8, titulo: 'Acera irregular', descripcion: 'Acera con baldosas sueltas y peligrosas', zona: 'Mercado Municipal', tipo: 'infraestructura', estado: 'resuelta', fecha: '2026-01-11', usuarioReporte: 'Miguel Torres' },
  { id: 9, titulo: 'Paso peatonal sin señalar', descripcion: 'Cruce peatonal sin señalización horizontal', zona: 'Av. Libertad', tipo: 'señalización', estado: 'en_revision', fecha: '2026-01-15', usuarioReporte: 'Sofia Ramírez' },
  { id: 10, titulo: 'Obstáculo en rampa', descripcion: 'Poste de luz instalado en medio de rampa de acceso', zona: 'Centro Comercial', tipo: 'accesibilidad', estado: 'pendiente', fecha: '2026-01-14', usuarioReporte: 'Diego Castro' },
  { id: 11, titulo: 'Grieta en vía peatonal', descripcion: 'Grieta profunda en camino peatonal', zona: 'Parque Central', tipo: 'infraestructura', estado: 'descartada', fecha: '2026-01-10', usuarioReporte: 'Elena Vargas' },
  { id: 12, titulo: 'Señal de tránsito caída', descripcion: 'Señal de velocidad máxima en el suelo', zona: 'Carretera Norte', tipo: 'señalización', estado: 'resuelta', fecha: '2026-01-09', usuarioReporte: 'Roberto Morales' },
  { id: 13, titulo: 'Falta barandal en escalera', descripcion: 'Escaleras públicas sin barandal de seguridad', zona: 'Estadio Municipal', tipo: 'accesibilidad', estado: 'pendiente', fecha: '2026-01-15', usuarioReporte: 'Patricia Ruiz' },
  { id: 14, titulo: 'Alcantarilla sin tapa', descripcion: 'Alcantarilla destapada en zona peatonal', zona: 'Mercado Central', tipo: 'infraestructura', estado: 'en_revision', fecha: '2026-01-13', usuarioReporte: 'Fernando Díaz' },
  { id: 15, titulo: 'Piso resbaloso', descripcion: 'Superficie muy resbalosa cuando llueve', zona: 'Terminal de Autobuses', tipo: 'infraestructura', estado: 'pendiente', fecha: '2026-01-12', usuarioReporte: 'Carlos García' },
  { id: 16, titulo: 'Semáforo desincronizado', descripcion: 'Tiempo insuficiente para cruzar la calle', zona: 'Av. Universidad', tipo: 'otro', estado: 'en_revision', fecha: '2026-01-14', usuarioReporte: 'María López' },
  { id: 17, titulo: 'Basura acumulada en rampa', descripcion: 'Rampa de acceso bloqueada por basura', zona: 'Hospital General', tipo: 'otro', estado: 'resuelta', fecha: '2026-01-11', usuarioReporte: 'Juan Pérez' },
  { id: 18, titulo: 'Letrero ilegible', descripcion: 'Señal informativa desgastada e ilegible', zona: 'Biblioteca Pública', tipo: 'señalización', estado: 'pendiente', fecha: '2026-01-15', usuarioReporte: 'Ana Martínez' },
  { id: 19, titulo: 'Escalón muy alto', descripcion: 'Escalón de acceso demasiado alto para personas con movilidad reducida', zona: 'Oficinas Municipales', tipo: 'accesibilidad', estado: 'pendiente', fecha: '2026-01-13', usuarioReporte: 'Luis Rodríguez' },
  { id: 20, titulo: 'Vegetación obstruye paso', descripcion: 'Árboles y arbustos bloquean el paso peatonal', zona: 'Parque Recreativo', tipo: 'otro', estado: 'descartada', fecha: '2026-01-10', usuarioReporte: 'Carmen Sánchez' }
];

let nextIncidenciaId = 21;

export const incidenciasService = {
  /**
   * Obtiene todas las incidencias con filtros opcionales
   * @param {object} filters - Filtros de búsqueda
   * @returns {Promise<object>} Lista de incidencias
   */
  getIncidencias: async (filters = {}) => {
    await delay(300);
    let resultado = [...mockIncidencias];

    if (filters.estado) {
      resultado = resultado.filter(i => i.estado === filters.estado);
    }
    if (filters.tipo) {
      resultado = resultado.filter(i => i.tipo === filters.tipo);
    }
    if (filters.zona) {
      resultado = resultado.filter(i => i.zona.toLowerCase().includes(filters.zona.toLowerCase()));
    }

    return {
      success: true,
      data: resultado
    };
  },

  /**
   * Obtiene una incidencia específica por ID
   * @param {number} id - ID de la incidencia
   * @returns {Promise<object>} Incidencia
   */
  getIncidencia: async (id) => {
    await delay(200);
    const incidencia = mockIncidencias.find(i => i.id === parseInt(id));
    if (!incidencia) {
      return {
        success: false,
        error: 'Incidencia no encontrada'
      };
    }
    return {
      success: true,
      data: incidencia
    };
  },

  /**
   * Crea una nueva incidencia
   * @param {object} data - Datos de la incidencia
   * @returns {Promise<object>} Incidencia creada
   */
  createIncidencia: async (data) => {
    await delay(300);
    const nuevaIncidencia = {
      id: nextIncidenciaId++,
      ...data,
      estado: data.estado || 'pendiente',
      fecha: new Date().toISOString().split('T')[0]
    };
    mockIncidencias.push(nuevaIncidencia);
    return {
      success: true,
      data: nuevaIncidencia
    };
  },

  /**
   * Actualiza una incidencia existente
   * @param {number} id - ID de la incidencia
   * @param {object} data - Datos actualizados
   * @returns {Promise<object>} Incidencia actualizada
   */
  updateIncidencia: async (id, data) => {
    await delay(300);
    const index = mockIncidencias.findIndex(i => i.id === parseInt(id));
    if (index === -1) {
      return {
        success: false,
        error: 'Incidencia no encontrada'
      };
    }
    mockIncidencias[index] = {
      ...mockIncidencias[index],
      ...data,
      id: mockIncidencias[index].id
    };
    return {
      success: true,
      data: mockIncidencias[index]
    };
  },

  /**
   * Elimina una incidencia (soft delete)
   * @param {number} id - ID de la incidencia
   * @returns {Promise<object>} Resultado de la eliminación
   */
  deleteIncidencia: async (id) => {
    await delay(300);
    const index = mockIncidencias.findIndex(i => i.id === parseInt(id));
    if (index === -1) {
      return {
        success: false,
        error: 'Incidencia no encontrada'
      };
    }
    mockIncidencias.splice(index, 1);
    return {
      success: true,
      message: 'Incidencia eliminada correctamente'
    };
  },
};

export default incidenciasService;
