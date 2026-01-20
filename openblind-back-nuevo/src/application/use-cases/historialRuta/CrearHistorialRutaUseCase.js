class CrearHistorialRutaUseCase {
  constructor(historialRutaRepository) {
    this.historialRutaRepository = historialRutaRepository;
  }

  async execute(datos) {
    try {
      if (!datos.idUsuario) throw new Error('ID de usuario requerido');
      if (!datos.origen || !datos.destino) throw new Error('Origen y destino requeridos');

      const rutaData = {
        idUsuario: datos.idUsuario,
        origen: datos.origen,
        destino: datos.destino,
        distancia: datos.distancia || 0,
        duracion: datos.duracion || 0,
        completada: datos.completada || false,
        fechaInicio: datos.fechaInicio || new Date(),
        fechaFin: datos.fechaFin || null
      };

      const ruta = await this.historialRutaRepository.create(rutaData);
      return { success: true, data: ruta };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
}

module.exports = CrearHistorialRutaUseCase;
