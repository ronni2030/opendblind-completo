/**
 * Caso de Uso: Actualizar Posición durante Navegación
 * Actualiza la ubicación GPS del usuario y genera alertas en tiempo real
 */

class ActualizarPosicionUseCase {
  constructor(navegacionTiempoRealService) {
    this.navegacionTiempoRealService = navegacionTiempoRealService;
  }

  async execute(idUsuario, latitud, longitud, precision = 10) {
    try {
      // 1. Validar datos
      if (!idUsuario) {
        throw new Error('ID de usuario requerido');
      }

      if (!latitud || !longitud) {
        throw new Error('Coordenadas inválidas');
      }

      if (latitud < -90 || latitud > 90) {
        throw new Error('Latitud debe estar entre -90 y 90');
      }

      if (longitud < -180 || longitud > 180) {
        throw new Error('Longitud debe estar entre -180 y 180');
      }

      // 2. Actualizar posición
      const actualizacion = await this.navegacionTiempoRealService.actualizarPosicion(
        idUsuario,
        latitud,
        longitud,
        precision
      );

      return {
        success: true,
        data: actualizacion
      };

    } catch (error) {
      console.error('[ActualizarPosicionUseCase] Error:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }
}

module.exports = ActualizarPosicionUseCase;
