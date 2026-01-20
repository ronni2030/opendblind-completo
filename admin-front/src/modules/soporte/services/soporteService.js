/**
 * Soporte Service - Gestión de tickets de soporte (RUD - sin Create)
 *
 * @description Servicio para gestionar tickets de soporte enviados por usuarios
 */

// Función helper para simular delay de red
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Datos mock de tickets de soporte
let mockTickets = [
  {
    id: 1,
    asunto: 'No puedo activar mi cuenta',
    usuario: 'Carlos García',
    descripcion: 'He intentado activar mi cuenta varias veces pero no recibo el correo de verificación',
    prioridad: 'alta',
    estado: 'en_proceso',
    fecha: '2026-01-14',
    respuestas: [
      { fecha: '2026-01-14', mensaje: 'Hemos revisado tu caso, te reenviaremos el correo', autor: 'Soporte Admin' }
    ]
  },
  {
    id: 2,
    asunto: 'Error al guardar ruta',
    usuario: 'María López',
    descripcion: 'Cuando intento guardar una ruta nueva, la aplicación se cierra',
    prioridad: 'media',
    estado: 'pendiente',
    fecha: '2026-01-15',
    respuestas: []
  },
  {
    id: 3,
    asunto: 'Pregunta sobre lugares favoritos',
    usuario: 'Juan Pérez',
    descripcion: '¿Cuál es el límite de lugares favoritos que puedo guardar?',
    prioridad: 'baja',
    estado: 'resuelto',
    fecha: '2026-01-12',
    respuestas: [
      { fecha: '2026-01-12', mensaje: 'Puedes guardar hasta 50 lugares favoritos', autor: 'Soporte Admin' },
      { fecha: '2026-01-12', mensaje: 'Muchas gracias por la información', autor: 'Juan Pérez' }
    ]
  },
  {
    id: 4,
    asunto: 'No funciona el GPS',
    usuario: 'Ana Martínez',
    descripcion: 'La aplicación no detecta mi ubicación',
    prioridad: 'alta',
    estado: 'en_proceso',
    fecha: '2026-01-15',
    respuestas: [
      { fecha: '2026-01-15', mensaje: 'Verifica que tengas los permisos de ubicación activados', autor: 'Soporte Admin' }
    ]
  },
  {
    id: 5,
    asunto: 'Sugerencia de mejora',
    usuario: 'Luis Rodríguez',
    descripcion: 'Sería útil poder compartir rutas con otros usuarios',
    prioridad: 'baja',
    estado: 'pendiente',
    fecha: '2026-01-13',
    respuestas: []
  },
  {
    id: 6,
    asunto: 'Problema con contactos de emergencia',
    usuario: 'Carmen Sánchez',
    descripcion: 'No puedo agregar más de 3 contactos de emergencia',
    prioridad: 'media',
    estado: 'resuelto',
    fecha: '2026-01-11',
    respuestas: [
      { fecha: '2026-01-11', mensaje: 'Hemos aumentado el límite a 5 contactos', autor: 'Soporte Admin' }
    ]
  },
  {
    id: 7,
    asunto: 'Actualización no disponible',
    usuario: 'Pedro Gómez',
    descripcion: 'No veo la nueva actualización en mi tienda de aplicaciones',
    prioridad: 'baja',
    estado: 'cerrado',
    fecha: '2026-01-10',
    respuestas: [
      { fecha: '2026-01-10', mensaje: 'La actualización se libera gradualmente, llegará en 48h', autor: 'Soporte Admin' }
    ]
  },
  {
    id: 8,
    asunto: 'Error en tarjeta ID',
    usuario: 'Laura Fernández',
    descripcion: 'El código QR de mi tarjeta ID no se genera correctamente',
    prioridad: 'alta',
    estado: 'pendiente',
    fecha: '2026-01-15',
    respuestas: []
  },
  {
    id: 9,
    asunto: 'Consulta sobre privacidad',
    usuario: 'Miguel Torres',
    descripcion: '¿Cómo puedo eliminar mi historial de rutas?',
    prioridad: 'media',
    estado: 'resuelto',
    fecha: '2026-01-13',
    respuestas: [
      { fecha: '2026-01-13', mensaje: 'Ve a Configuración > Privacidad > Limpiar historial', autor: 'Soporte Admin' }
    ]
  },
  {
    id: 10,
    asunto: 'Problema de sincronización',
    usuario: 'Sofia Ramírez',
    descripcion: 'Los cambios que hago en un dispositivo no aparecen en el otro',
    prioridad: 'media',
    estado: 'en_proceso',
    fecha: '2026-01-14',
    respuestas: [
      { fecha: '2026-01-14', mensaje: 'Estamos investigando este problema', autor: 'Soporte Admin' }
    ]
  },
  {
    id: 11,
    asunto: 'Notificaciones no llegan',
    usuario: 'Diego Castro',
    descripcion: 'No recibo notificaciones de zona segura',
    prioridad: 'alta',
    estado: 'pendiente',
    fecha: '2026-01-15',
    respuestas: []
  },
  {
    id: 12,
    asunto: 'Cambio de correo electrónico',
    usuario: 'Elena Vargas',
    descripcion: 'Necesito cambiar el correo asociado a mi cuenta',
    prioridad: 'baja',
    estado: 'cerrado',
    fecha: '2026-01-09',
    respuestas: [
      { fecha: '2026-01-09', mensaje: 'Hemos actualizado tu correo electrónico', autor: 'Soporte Admin' }
    ]
  }
];

let nextTicketId = 13;

export const soporteService = {
  /**
   * Obtiene todos los tickets con filtros opcionales
   * @param {object} filters - Filtros de búsqueda
   * @returns {Promise<object>} Lista de tickets
   */
  getTickets: async (filters = {}) => {
    await delay(300);
    let resultado = [...mockTickets];

    if (filters.estado) {
      resultado = resultado.filter(t => t.estado === filters.estado);
    }
    if (filters.prioridad) {
      resultado = resultado.filter(t => t.prioridad === filters.prioridad);
    }
    if (filters.usuario) {
      resultado = resultado.filter(t => t.usuario.toLowerCase().includes(filters.usuario.toLowerCase()));
    }

    return {
      success: true,
      data: resultado
    };
  },

  /**
   * Obtiene un ticket específico por ID
   * @param {number} id - ID del ticket
   * @returns {Promise<object>} Ticket
   */
  getTicket: async (id) => {
    await delay(200);
    const ticket = mockTickets.find(t => t.id === parseInt(id));
    if (!ticket) {
      return {
        success: false,
        error: 'Ticket no encontrado'
      };
    }
    return {
      success: true,
      data: ticket
    };
  },

  /**
   * Actualiza un ticket existente
   * @param {number} id - ID del ticket
   * @param {object} data - Datos actualizados
   * @returns {Promise<object>} Ticket actualizado
   */
  updateTicket: async (id, data) => {
    await delay(300);
    const index = mockTickets.findIndex(t => t.id === parseInt(id));
    if (index === -1) {
      return {
        success: false,
        error: 'Ticket no encontrado'
      };
    }
    mockTickets[index] = {
      ...mockTickets[index],
      ...data,
      id: mockTickets[index].id,
      respuestas: mockTickets[index].respuestas
    };
    return {
      success: true,
      data: mockTickets[index]
    };
  },

  /**
   * Elimina un ticket (soft delete / archivar)
   * @param {number} id - ID del ticket
   * @returns {Promise<object>} Resultado de la eliminación
   */
  deleteTicket: async (id) => {
    await delay(300);
    const index = mockTickets.findIndex(t => t.id === parseInt(id));
    if (index === -1) {
      return {
        success: false,
        error: 'Ticket no encontrado'
      };
    }
    mockTickets.splice(index, 1);
    return {
      success: true,
      message: 'Ticket eliminado correctamente'
    };
  },

  /**
   * Agrega una respuesta a un ticket
   * @param {number} id - ID del ticket
   * @param {string} respuesta - Contenido de la respuesta
   * @returns {Promise<object>} Ticket con respuesta agregada
   */
  addRespuestaTicket: async (id, respuesta) => {
    await delay(250);
    const index = mockTickets.findIndex(t => t.id === parseInt(id));
    if (index === -1) {
      return {
        success: false,
        error: 'Ticket no encontrado'
      };
    }
    const nuevaRespuesta = {
      fecha: new Date().toISOString().split('T')[0],
      mensaje: respuesta,
      autor: 'Soporte Admin'
    };
    mockTickets[index].respuestas.push(nuevaRespuesta);
    return {
      success: true,
      data: mockTickets[index]
    };
  },
};

export default soporteService;
