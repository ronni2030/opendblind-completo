/**
 * Caso de Uso: Iniciar Navegación en Tiempo Real
 * Inicia una sesión de navegación con seguimiento GPS
 */

class IniciarNavegacionUseCase {
  constructor(navegacionTiempoRealService, preferenciasRepository) {
    this.navegacionTiempoRealService = navegacionTiempoRealService;
    this.preferenciasRepository = preferenciasRepository;
  }

  async execute(idUsuario, origen, destino) {
    try {
      // 1. Validar datos
      if (!idUsuario) {
        throw new Error('ID de usuario requerido');
      }

      if (!origen.latitud || !origen.longitud) {
        throw new Error('Coordenadas de origen inválidas');
      }

      if (!destino.latitud || !destino.longitud) {
        throw new Error('Coordenadas de destino inválidas');
      }

      // 2. Obtener preferencias
      const preferencias = await this.preferenciasRepository.findByUsuarioId(idUsuario) || {
        idIdioma: 1,
        velocidadVoz: 'normal'
      };

      // 3. Iniciar navegación
      const navegacion = await this.navegacionTiempoRealService.iniciarNavegacion(
        idUsuario,
        origen,
        destino,
        preferencias
      );

      return {
        success: true,
        data: navegacion
      };

    } catch (error) {
      console.error('[IniciarNavegacionUseCase] Error:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }
}

module.exports = IniciarNavegacionUseCase;
