/**
 * Caso de Uso: Crear Ticket de Soporte
 */

class CrearTicketSoporteUseCase {
  constructor(ticketSoporteRepository) {
    this.ticketSoporteRepository = ticketSoporteRepository;
  }

  async execute(datos) {
    try {
      // 1. Validar datos obligatorios
      if (!datos.idUsuario) {
        throw new Error('ID de usuario requerido');
      }

      if (!datos.asunto || datos.asunto.trim().length === 0) {
        throw new Error('Asunto requerido');
      }

      if (!datos.descripcion || datos.descripcion.trim().length === 0) {
        throw new Error('Descripción requerida');
      }

      // 2. Validar prioridad
      const prioridadesValidas = ['baja', 'media', 'alta', 'urgente'];
      if (datos.prioridad && !prioridadesValidas.includes(datos.prioridad)) {
        throw new Error(`Prioridad inválida. Debe ser: ${prioridadesValidas.join(', ')}`);
      }

      // 3. Validar categoría
      const categoriasValidas = ['tecnico', 'accesibilidad', 'navegacion', 'cuenta', 'otro'];
      if (datos.categoria && !categoriasValidas.includes(datos.categoria)) {
        throw new Error(`Categoría inválida. Debe ser: ${categoriasValidas.join(', ')}`);
      }

      // 4. Preparar datos del ticket
      const ticketData = {
        idUsuario: datos.idUsuario,
        asunto: datos.asunto.trim(),
        descripcion: datos.descripcion.trim(),
        categoria: datos.categoria || 'otro',
        prioridad: datos.prioridad || 'media',
        estado: 'abierto',
        fechaCreacion: new Date()
      };

      // 5. Crear ticket en el repositorio
      const ticket = await this.ticketSoporteRepository.create(ticketData);

      return {
        success: true,
        data: ticket
      };

    } catch (error) {
      console.error('[CrearTicketSoporteUseCase] Error:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }
}

module.exports = CrearTicketSoporteUseCase;
