const TrackingUbicacionEntity = require('../../../domain/entities/TrackingUbicacion');

class CrearTrackingUbicacionUseCase {
  constructor(trackingRepository) {
    this.trackingRepository = trackingRepository;
  }

  async execute(datos) {
    // 1. Validar datos obligatorios
    if (!datos.idUser) {
      throw new Error('El ID de usuario es obligatorio');
    }

    if (!datos.latitud || !datos.longitud) {
      throw new Error('Las coordenadas son obligatorias');
    }

    // 2. Crear entidad de dominio
    const tracking = new TrackingUbicacionEntity(datos);

    // 3. Validar coordenadas
    if (!tracking.tieneCoordenadasValidas()) {
      throw new Error('Las coordenadas no son válidas');
    }

    // 4. Guardar usando repositorio
    return await this.trackingRepository.create({
      idUser: tracking.idUser,
      latitud: tracking.latitud,
      longitud: tracking.longitud,
      precision: tracking.precision,
      velocidad: tracking.velocidad,
      direccion: tracking.direccion,
      altitud: tracking.altitud,
      tipoEvento: tracking.tipoEvento,
      idRuta: tracking.idRuta,
      activo: tracking.activo
    });
  }
}

module.exports = CrearTrackingUbicacionUseCase;
