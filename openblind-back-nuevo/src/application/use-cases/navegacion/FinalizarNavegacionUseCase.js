/**
 * Caso de Uso: Finalizar Navegación
 * Termina la sesión de navegación activa y genera resumen
 */

class FinalizarNavegacionUseCase {
  constructor(navegacionTiempoRealService) {
    this.navegacionTiempoRealService = navegacionTiempoRealService;
  }

  async execute(idUsuario, completada = true) {
    try {
      // 1. Validar datos
      if (!idUsuario) {
        throw new Error('ID de usuario requerido');
      }

      // 2. Finalizar navegación
      const resumen = await this.navegacionTiempoRealService.finalizarNavegacion(
        idUsuario,
        completada
      );

      return {
        success: true,
        data: {
          mensaje: completada ? 'Navegación completada exitosamente' : 'Navegación cancelada',
          resumen: resumen
        }
      };

    } catch (error) {
      console.error('[FinalizarNavegacionUseCase] Error:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }
}

module.exports = FinalizarNavegacionUseCase;
