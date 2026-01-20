/**
 * Caso de Uso: Actualizar Lugar Favorito
 */

class ActualizarLugarFavoritoUseCase {
  constructor(lugarFavoritoRepository) {
    this.lugarFavoritoRepository = lugarFavoritoRepository;
  }

  async execute(idLugar, datos) {
    try {
      if (!idLugar) throw new Error('ID de lugar requerido');

      const lugarExistente = await this.lugarFavoritoRepository.findById(idLugar);
      if (!lugarExistente) throw new Error('Lugar no encontrado');

      const datosActualizacion = {};
      if (datos.nombre) datosActualizacion.nombre = datos.nombre.trim();
      if (datos.direccion !== undefined) datosActualizacion.direccion = datos.direccion ? datos.direccion.trim() : null;
      if (datos.latitud) datosActualizacion.latitud = parseFloat(datos.latitud);
      if (datos.longitud) datosActualizacion.longitud = parseFloat(datos.longitud);
      if (datos.categoria) datosActualizacion.categoria = datos.categoria;
      if (datos.notas !== undefined) datosActualizacion.notas = datos.notas ? datos.notas.trim() : null;
      if (datos.activo !== undefined) datosActualizacion.activo = datos.activo;

      const lugarActualizado = await this.lugarFavoritoRepository.update(idLugar, datosActualizacion);

      return { success: true, data: lugarActualizado };
    } catch (error) {
      console.error('[ActualizarLugarFavoritoUseCase] Error:', error);
      return { success: false, error: error.message };
    }
  }
}

module.exports = ActualizarLugarFavoritoUseCase;
