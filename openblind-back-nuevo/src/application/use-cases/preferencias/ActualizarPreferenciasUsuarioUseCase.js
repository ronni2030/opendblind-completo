class ActualizarPreferenciasUsuarioUseCase {
  constructor(preferenciasRepository) {
    this.preferenciasRepository = preferenciasRepository;
  }

  async execute(idUser, datos) {
    // 1. Validar que el usuario existe
    if (!idUser) {
      throw new Error('El ID de usuario es obligatorio');
    }

    // 2. Buscar preferencias existentes
    const preferenciasExistentes = await this.preferenciasRepository.findByUserId(idUser);
    if (!preferenciasExistentes) {
      throw new Error('No se encontraron preferencias para este usuario');
    }

    // 3. Actualizar solo los campos proporcionados
    const datosActualizacion = {};

    if (datos.velocidadVoz) datosActualizacion.velocidadVoz = datos.velocidadVoz;
    if (datos.volumenVoz !== undefined) datosActualizacion.volumenVoz = datos.volumenVoz;
    if (datos.idIdioma !== undefined) datosActualizacion.idIdioma = datos.idIdioma;
    if (datos.nivelDetalleInstrucciones) datosActualizacion.nivelDetalleInstrucciones = datos.nivelDetalleInstrucciones;
    if (datos.frecuenciaActualizacion !== undefined) datosActualizacion.frecuenciaActualizacion = datos.frecuenciaActualizacion;
    if (datos.alertasVibracion !== undefined) datosActualizacion.alertasVibracion = datos.alertasVibracion;
    if (datos.contrasteAlto !== undefined) datosActualizacion.contrasteAlto = datos.contrasteAlto;
    if (datos.tamanoTexto) datosActualizacion.tamanoTexto = datos.tamanoTexto;
    if (datos.compartirUbicacion !== undefined) datosActualizacion.compartirUbicacion = datos.compartirUbicacion;
    if (datos.notificacionesEmergencia !== undefined) datosActualizacion.notificacionesEmergencia = datos.notificacionesEmergencia;

    // 4. Guardar cambios
    return await this.preferenciasRepository.updateByUserId(idUser, datosActualizacion);
  }
}

module.exports = ActualizarPreferenciasUsuarioUseCase;
