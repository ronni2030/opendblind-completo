/**
 * Caso de Uso: Crear Lugar Favorito
 */

class CrearLugarFavoritoUseCase {
  constructor(lugarFavoritoRepository) {
    this.lugarFavoritoRepository = lugarFavoritoRepository;
  }

  async execute(datos) {
    try {
      if (!datos.idUsuario) throw new Error('ID de usuario requerido');
      if (!datos.nombre || datos.nombre.trim().length === 0) throw new Error('Nombre requerido');
      if (!datos.latitud || !datos.longitud) throw new Error('Coordenadas requeridas');

      const lugarData = {
        idUsuario: datos.idUsuario,
        nombre: datos.nombre.trim(),
        direccion: datos.direccion ? datos.direccion.trim() : null,
        latitud: parseFloat(datos.latitud),
        longitud: parseFloat(datos.longitud),
        categoria: datos.categoria || 'otro',
        notas: datos.notas ? datos.notas.trim() : null,
        activo: true
      };

      const lugar = await this.lugarFavoritoRepository.create(lugarData);

      return { success: true, data: lugar };
    } catch (error) {
      console.error('[CrearLugarFavoritoUseCase] Error:', error);
      return { success: false, error: error.message };
    }
  }
}

module.exports = CrearLugarFavoritoUseCase;
