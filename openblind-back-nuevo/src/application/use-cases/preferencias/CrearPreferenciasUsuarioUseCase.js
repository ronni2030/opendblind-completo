const PreferenciasUsuarioEntity = require('../../../domain/entities/PreferenciasUsuario');

class CrearPreferenciasUsuarioUseCase {
  constructor(preferenciasRepository) {
    this.preferenciasRepository = preferenciasRepository;
  }

  async execute(datos) {
    // 1. Validar que el usuario existe
    if (!datos.idUser) {
      throw new Error('El ID de usuario es obligatorio');
    }

    // 2. Verificar que no existan preferencias previas
    const preferenciasExistentes = await this.preferenciasRepository.findByUserId(datos.idUser);
    if (preferenciasExistentes) {
      throw new Error('El usuario ya tiene preferencias configuradas');
    }

    // 3. Crear entidad con valores por defecto si no se especifican
    const preferencias = new PreferenciasUsuarioEntity({
      idUser: datos.idUser,
      velocidadVoz: datos.velocidadVoz || 'normal',
      volumenVoz: datos.volumenVoz || 80,
      idIdioma: datos.idIdioma || null,
      nivelDetalleInstrucciones: datos.nivelDetalleInstrucciones || 'intermedio',
      frecuenciaActualizacion: datos.frecuenciaActualizacion || 5,
      alertasVibracion: datos.alertasVibracion !== false,
      contrasteAlto: datos.contrasteAlto || false,
      tamanoTexto: datos.tamanoTexto || 'mediano',
      compartirUbicacion: datos.compartirUbicacion !== false,
      notificacionesEmergencia: datos.notificacionesEmergencia !== false
    });

    // 4. Guardar usando repositorio
    return await this.preferenciasRepository.create({
      idUser: preferencias.idUser,
      velocidadVoz: preferencias.velocidadVoz,
      volumenVoz: preferencias.volumenVoz,
      idIdioma: preferencias.idIdioma,
      nivelDetalleInstrucciones: preferencias.nivelDetalleInstrucciones,
      frecuenciaActualizacion: preferencias.frecuenciaActualizacion,
      alertasVibracion: preferencias.alertasVibracion,
      contrasteAlto: preferencias.contrasteAlto,
      tamanoTexto: preferencias.tamanoTexto,
      compartirUbicacion: preferencias.compartirUbicacion,
      notificacionesEmergencia: preferencias.notificacionesEmergencia
    });
  }
}

module.exports = CrearPreferenciasUsuarioUseCase;
