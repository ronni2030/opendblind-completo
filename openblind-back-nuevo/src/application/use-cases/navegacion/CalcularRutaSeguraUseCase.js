/**
 * Caso de Uso: Calcular Ruta Segura
 * Calcula una ruta accesible entre dos puntos considerando obstáculos y zonas seguras
 */

class CalcularRutaSeguraUseCase {
  constructor(rutaAccesibleService, preferenciasRepository) {
    this.rutaAccesibleService = rutaAccesibleService;
    this.preferenciasRepository = preferenciasRepository;
  }

  async execute(idUsuario, origen, destino) {
    try {
      // 1. Validar datos de entrada
      if (!origen.latitud || !origen.longitud) {
        throw new Error('Origen inválido: se requieren latitud y longitud');
      }

      if (!destino.latitud || !destino.longitud) {
        throw new Error('Destino inválido: se requieren latitud y longitud');
      }

      // 2. Obtener preferencias del usuario
      let preferencias = await this.preferenciasRepository.findByUserId(idUsuario);

      if (!preferencias) {
        // Usar preferencias por defecto
        preferencias = {
          idIdioma: 1, // Español
          velocidadVoz: 'normal',
          volumenVoz: 80
        };
      }

      // 3. Calcular ruta segura
      const rutaSegura = await this.rutaAccesibleService.calcularRutaSegura(
        origen,
        destino,
        preferencias
      );

      return {
        success: true,
        data: rutaSegura
      };

    } catch (error) {
      console.error('[CalcularRutaSeguraUseCase] Error:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }
}

module.exports = CalcularRutaSeguraUseCase;
