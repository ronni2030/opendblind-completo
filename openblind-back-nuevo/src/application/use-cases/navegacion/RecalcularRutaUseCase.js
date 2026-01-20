/**
 * Caso de Uso: Recalcular Ruta
 * Recalcula la ruta cuando el usuario se desvía o solicita una alternativa
 */

class RecalcularRutaUseCase {
  constructor(navegacionTiempoRealService) {
    this.navegacionTiempoRealService = navegacionTiempoRealService;
  }

  async execute(idUsuario, latitud, longitud) {
    try {
      // 1. Validar datos
      if (!idUsuario) {
        throw new Error('ID de usuario requerido');
      }

      if (!latitud || !longitud) {
        throw new Error('Coordenadas actuales requeridas');
      }

      // 2. Recalcular ruta desde posición actual
      const rutaRecalculada = await this.navegacionTiempoRealService.recalcularRuta(
        idUsuario,
        latitud,
        longitud
      );

      return {
        success: true,
        data: rutaRecalculada
      };

    } catch (error) {
      console.error('[RecalcularRutaUseCase] Error:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }
}

module.exports = RecalcularRutaUseCase;
