const IncidenciaEntity = require('../../domain/entities/Incidencia');

class CrearIncidenciaUseCase {
  constructor(incidenciaRepository) {
    this.incidenciaRepository = incidenciaRepository;
  }

  async execute(datos) {
    // 1. Validar datos de aplicación
    if (!datos.titulo || datos.titulo.trim().length < 5) {
      throw new Error('El título debe tener al menos 5 caracteres');
    }

    if (!datos.zona || datos.zona.trim().length === 0) {
      throw new Error('La zona es obligatoria');
    }

    // 2. Crear entidad de dominio
    const incidencia = new IncidenciaEntity(datos);

    // 3. Validar entidad
    if (!incidencia.esActiva()) {
      throw new Error('La incidencia debe estar activa');
    }

    // 4. Guardar usando repositorio
    return await this.incidenciaRepository.create({
      titulo: incidencia.titulo,
      descripcion: incidencia.descripcion,
      zona: incidencia.zona,
      tipo: incidencia.tipo,
      estado: incidencia.estado,
      fecha: incidencia.fecha,
      activo: incidencia.activo
    });
  }
}

module.exports = CrearIncidenciaUseCase;