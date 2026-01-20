const ZonaSeguraEntity = require('../../../domain/entities/ZonaSegura');

class CrearZonaSeguraUseCase {
  constructor(zonaSeguraRepository) {
    this.zonaSeguraRepository = zonaSeguraRepository;
  }

  async execute(datos) {
    // 1. Validar datos obligatorios
    if (!datos.nombreZona || datos.nombreZona.trim().length < 3) {
      throw new Error('El nombre de la zona debe tener al menos 3 caracteres');
    }

    if (!datos.latitud || !datos.longitud) {
      throw new Error('Las coordenadas son obligatorias');
    }

    // 2. Crear entidad de dominio
    const zona = new ZonaSeguraEntity(datos);

    // 3. Validar coordenadas
    if (!zona.tieneCoordenadasValidas()) {
      throw new Error('Las coordenadas no son válidas');
    }

    // 4. Guardar usando repositorio
    return await this.zonaSeguraRepository.create({
      nombreZona: zona.nombreZona,
      descripcion: zona.descripcion,
      tipo: zona.tipo,
      latitud: zona.latitud,
      longitud: zona.longitud,
      radio: zona.radio,
      tieneRampa: zona.tieneRampa,
      tieneSenalAuditiva: zona.tieneSenalAuditiva,
      tieneSenalTactil: zona.tieneSenalTactil,
      iluminacion: zona.iluminacion,
      horarioDisponible: zona.horarioDisponible,
      contactoEmergencia: zona.contactoEmergencia,
      verificado: zona.verificado,
      creadoPor: zona.creadoPor,
      activo: zona.activo
    });
  }
}

module.exports = CrearZonaSeguraUseCase;
