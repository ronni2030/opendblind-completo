/**
 * Caso de Uso: Obtener Contactos de Emergencia por Usuario
 */

class ObtenerContactosPorUsuarioUseCase {
  constructor(contactoEmergenciaRepository) {
    this.contactoEmergenciaRepository = contactoEmergenciaRepository;
  }

  async execute(idUsuario) {
    try {
      if (!idUsuario) {
        throw new Error('ID de usuario requerido');
      }

      const contactos = await this.contactoEmergenciaRepository.findByUsuarioId(idUsuario);

      // Ordenar por prioridad
      contactos.sort((a, b) => a.prioridad - b.prioridad);

      return {
        success: true,
        data: contactos
      };

    } catch (error) {
      console.error('[ObtenerContactosPorUsuarioUseCase] Error:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }
}

module.exports = ObtenerContactosPorUsuarioUseCase;
