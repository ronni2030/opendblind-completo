const PuntoCriticoEntity = require('../../../domain/entities/PuntoCritico');

class CrearPuntoCriticoUseCase {
  constructor(puntoCriticoRepository) {
    this.puntoCriticoRepository = puntoCriticoRepository;
  }

  async execute(datos) {
    // 1. Validar datos obligatorios
    if (!datos.nombrePunto || datos.nombrePunto.trim().length < 3) {
      throw new Error('El nombre del punto debe tener al menos 3 caracteres');
    }

    if (!datos.latitud || !datos.longitud) {
      throw new Error('Las coordenadas son obligatorias');
    }

    // 2. Crear entidad de dominio
    const punto = new PuntoCriticoEntity(datos);

    // 3. Validar coordenadas
    if (!punto.tieneCoordenadasValidas()) {
      throw new Error('Las coordenadas no son válidas');
    }

    // 4. Guardar usando repositorio
    return await this.puntoCriticoRepository.create({
      nombrePunto: punto.nombrePunto,
      descripcion: punto.descripcion,
      tipo: punto.tipo,
      severidad: punto.severidad,
      latitud: punto.latitud,
      longitud: punto.longitud,
      radio: punto.radio,
      esTemporal: punto.esTemporal,
      fechaInicio: punto.fechaInicio,
      fechaEstimadaFin: punto.fechaEstimadaFin,
      reportadoPor: punto.reportadoPor,
      verificado: punto.verificado,
      numeroReportes: punto.numeroReportes,
      rutaAlternativa: punto.rutaAlternativa,
      estado: punto.estado,
      activo: punto.activo
    });
  }
}

module.exports = CrearPuntoCriticoUseCase;
