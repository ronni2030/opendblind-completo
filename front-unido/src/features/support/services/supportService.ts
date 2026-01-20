/**
 * Servicio de Soporte (Tickets) - OpenBlind Cliente
 * VERSIÓN MOCK CON DATOS QUEMADOS (Sin backend)
 */

export interface TicketSoporte {
  idTicket?: number;
  idUsuario: number;
  asunto: string;
  descripcion: string;
  prioridad: 'baja' | 'media' | 'alta';
  estado: 'abierto' | 'en_proceso' | 'resuelto' | 'cerrado';
  respuesta?: string;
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
let mockTickets: TicketSoporte[] = [
  {
    idTicket: 1,
    idUsuario: 1,
    asunto: 'Problema con la navegación por voz',
    descripcion: 'La guía por voz se detiene después de 5 minutos de uso. Se reinicia sola sin avisar.',
    prioridad: 'alta',
    estado: 'en_proceso',
    respuesta: 'Estamos investigando el problema. Hemos identificado un posible bug en el servicio de voz.',
    activo: true,
    createdAt: '2024-03-15T09:30:00Z',
    updatedAt: '2024-03-16T14:20:00Z',
  },
  {
    idTicket: 2,
    idUsuario: 1,
    asunto: 'Sugerencia: Agregar más opciones de voz',
    descripcion: 'Me gustaría tener más opciones de voces en español, especialmente voces más naturales.',
    prioridad: 'baja',
    estado: 'abierto',
    activo: true,
    createdAt: '2024-03-17T11:15:00Z',
    updatedAt: '2024-03-17T11:15:00Z',
  },
  {
    idTicket: 3,
    idUsuario: 2,
    asunto: 'Error al guardar lugares favoritos',
    descripcion: 'Cuando intento guardar un lugar favorito, la aplicación se cierra inesperadamente.',
    prioridad: 'alta',
    estado: 'resuelto',
    respuesta: 'El problema ha sido corregido en la versión 2.1.3. Por favor actualiza la aplicación.',
    activo: false,
    createdAt: '2024-03-10T16:45:00Z',
    updatedAt: '2024-03-14T10:00:00Z',
  },
  {
    idTicket: 4,
    idUsuario: 1,
    asunto: 'Consulta sobre contactos de emergencia',
    descripcion: '¿Cuál es el límite de contactos de emergencia que puedo agregar?',
    prioridad: 'media',
    estado: 'resuelto',
    respuesta: 'Puedes agregar hasta 10 contactos de emergencia. Si necesitas más, contáctanos.',
    activo: false,
    createdAt: '2024-03-08T13:20:00Z',
    updatedAt: '2024-03-09T09:00:00Z',
  },
];

let nextId = 5;

// Simular delay de red
const delay = (ms: number = 400) => new Promise(resolve => setTimeout(resolve, ms));

// ============================================
// SERVICIO MOCK
// ============================================
export const supportService = {
  /**
   * Obtener tickets de un usuario
   */
  async getByUsuario(idUsuario: number): Promise<TicketSoporte[]> {
    await delay(300);
    return mockTickets
      .filter(ticket => ticket.idUsuario === idUsuario)
      .map(ticket => ({ ...ticket }));
  },

  /**
   * Obtener un ticket por ID
   */
  async getById(id: number): Promise<TicketSoporte> {
    await delay(200);
    const ticket = mockTickets.find(t => t.idTicket === id);
    if (!ticket) {
      throw new Error('Ticket no encontrado');
    }
    return { ...ticket };
  },

  /**
   * Crear nuevo ticket de soporte
   */
  async create(data: {
    idUsuario: number;
    asunto: string;
    descripcion: string;
    prioridad?: 'baja' | 'media' | 'alta';
  }): Promise<TicketSoporte> {
    await delay(500);

    const nuevoTicket: TicketSoporte = {
      idTicket: nextId++,
      idUsuario: data.idUsuario,
      asunto: data.asunto,
      descripcion: data.descripcion,
      prioridad: data.prioridad || 'media',
      estado: 'abierto',
      activo: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    mockTickets.push(nuevoTicket);
    return { ...nuevoTicket };
  },

  /**
   * Actualizar ticket (agregar más detalles)
   */
  async update(
    id: number,
    data: {
      descripcion?: string;
      asunto?: string;
    }
  ): Promise<TicketSoporte> {
    await delay(400);

    const index = mockTickets.findIndex(t => t.idTicket === id);
    if (index === -1) {
      throw new Error('Ticket no encontrado');
    }

    const ticketActual = mockTickets[index]!;
    mockTickets[index] = {
      ...ticketActual,
      asunto: data.asunto ?? ticketActual.asunto,
      descripcion: data.descripcion ?? ticketActual.descripcion,
      updatedAt: new Date().toISOString(),
    };

    return { ...mockTickets[index] };
  },

  /**
   * Archivar ticket (borrado lógico)
   */
  async archive(id: number): Promise<void> {
    await delay(300);

    const index = mockTickets.findIndex(t => t.idTicket === id);
    if (index === -1) {
      throw new Error('Ticket no encontrado');
    }

    mockTickets[index] = {
      ...mockTickets[index]!,
      estado: 'cerrado',
      activo: false,
      updatedAt: new Date().toISOString(),
    };
  },
};
