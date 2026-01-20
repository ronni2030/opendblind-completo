/**
 * Caso de Uso: Actualizar Ticket de Soporte
 */

class ActualizarTicketSoporteUseCase {
  constructor(ticketSoporteRepository) {
    this.ticketSoporteRepository = ticketSoporteRepository;
  }

  async execute(idTicket, datos) {
    try {
      // 1. Validar ID
      if (!idTicket) {
        throw new Error('ID de ticket requerido');
      }

      // 2. Verificar que el ticket existe
      const ticketExistente = await this.ticketSoporteRepository.findById(idTicket);
      if (!ticketExistente) {
        throw new Error('Ticket no encontrado');
      }

      // 3. Validar estado si se proporciona
      if (datos.estado) {
        const estadosValidos = ['abierto', 'en_proceso', 'resuelto', 'cerrado'];
        if (!estadosValidos.includes(datos.estado)) {
          throw new Error(`Estado inválido. Debe ser: ${estadosValidos.join(', ')}`);
        }
      }

      // 4. Validar prioridad si se proporciona
      if (datos.prioridad) {
        const prioridadesValidas = ['baja', 'media', 'alta', 'urgente'];
        if (!prioridadesValidas.includes(datos.prioridad)) {
          throw new Error(`Prioridad inválida. Debe ser: ${prioridadesValidas.join(', ')}`);
        }
      }

      // 5. Preparar datos de actualización
      const datosActualizacion = {};

      if (datos.asunto) datosActualizacion.asunto = datos.asunto.trim();
      if (datos.descripcion) datosActualizacion.descripcion = datos.descripcion.trim();
      if (datos.estado) datosActualizacion.estado = datos.estado;
      if (datos.prioridad) datosActualizacion.prioridad = datos.prioridad;
      if (datos.categoria) datosActualizacion.categoria = datos.categoria;
      if (datos.respuesta) datosActualizacion.respuesta = datos.respuesta.trim();
      if (datos.idAdminAsignado) datosActualizacion.idAdminAsignado = datos.idAdminAsignado;

      // Agregar fecha de actualización
      datosActualizacion.fechaActualizacion = new Date();

      // Si se está cerrando o resolviendo, agregar fecha de resolución
      if (datos.estado === 'resuelto' || datos.estado === 'cerrado') {
        datosActualizacion.fechaResolucion = new Date();
      }

      // 6. Actualizar en el repositorio
      const ticketActualizado = await this.ticketSoporteRepository.update(idTicket, datosActualizacion);

      return {
        success: true,
        data: ticketActualizado
      };

    } catch (error) {
      console.error('[ActualizarTicketSoporteUseCase] Error:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }
}

module.exports = ActualizarTicketSoporteUseCase;
