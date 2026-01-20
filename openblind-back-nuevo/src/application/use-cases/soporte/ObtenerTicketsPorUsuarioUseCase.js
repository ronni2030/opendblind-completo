/**
 * Caso de Uso: Obtener Tickets por Usuario
 */

class ObtenerTicketsPorUsuarioUseCase {
  constructor(ticketSoporteRepository) {
    this.ticketSoporteRepository = ticketSoporteRepository;
  }

  async execute(idUsuario) {
    try {
      if (!idUsuario) {
        throw new Error('ID de usuario requerido');
      }

      const tickets = await this.ticketSoporteRepository.findByUsuario(idUsuario);

      return {
        success: true,
        data: tickets
      };

    } catch (error) {
      console.error('[ObtenerTicketsPorUsuarioUseCase] Error:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }
}

module.exports = ObtenerTicketsPorUsuarioUseCase;
