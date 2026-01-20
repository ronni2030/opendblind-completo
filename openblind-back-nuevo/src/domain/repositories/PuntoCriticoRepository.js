const dataBase = require('../../infrastructure/database/connection/dataBase.orm');
const PuntoCriticoEntity = require('../entities/PuntoCritico');

class PuntoCriticoRepository {
  constructor() {
    this.model = dataBase.orm.puntoCritico;
  }

  async findAll(where = { activo: true }, order = [['createPuntoCritico', 'DESC']]) {
    const modelos = await this.model.findAll({ where, order });
    return modelos.map(model => this.toEntity(model));
  }

  async findById(id) {
    const modelo = await this.model.findByPk(id);
    return modelo ? this.toEntity(modelo) : null;
  }

  async findActivos() {
    const modelos = await this.model.findAll({
      where: { estado: 'activo', activo: true },
      order: [['severidad', 'DESC'], ['createPuntoCritico', 'DESC']]
    });
    return modelos.map(model => this.toEntity(model));
  }

  async findBySeveridad(severidad) {
    const modelos = await this.model.findAll({
      where: { severidad, estado: 'activo', activo: true },
      order: [['createPuntoCritico', 'DESC']]
    });
    return modelos.map(model => this.toEntity(model));
  }

  async findCercanos(latitud, longitud, radioKm = 5) {
    const modelos = await this.model.findAll({
      where: { estado: 'activo', activo: true }
    });

    return modelos
      .map(model => this.toEntity(model))
      .filter(punto => {
        const distancia = punto.calcularDistanciaA(latitud, longitud);
        return distancia <= (radioKm * 1000);
      })
      .sort((a, b) => {
        const distA = a.calcularDistanciaA(latitud, longitud);
        const distB = b.calcularDistanciaA(latitud, longitud);
        return distA - distB;
      });
  }

  async findByUserId(idUser) {
    const modelos = await this.model.findAll({
      where: { reportadoPor: idUser },
      order: [['createPuntoCritico', 'DESC']]
    });
    return modelos.map(model => this.toEntity(model));
  }

  async create(puntoData) {
    const modelo = await this.model.create(puntoData);
    return this.toEntity(modelo);
  }

  async update(id, updateData) {
    const modelo = await this.model.findByPk(id);
    if (!modelo) return null;

    await modelo.update(updateData);
    return this.toEntity(modelo);
  }

  async delete(id) {
    const modelo = await this.model.findByPk(id);
    if (!modelo) return false;

    await modelo.update({ activo: false });
    return true;
  }

  async count(where = { activo: true }) {
    return await this.model.count({ where });
  }

  // Conversión a entidad
  toEntity(model) {
    return new PuntoCriticoEntity({
      idPuntoCritico: model.idPuntoCritico,
      nombrePunto: model.nombrePunto,
      descripcion: model.descripcion,
      tipo: model.tipo,
      severidad: model.severidad,
      latitud: model.latitud,
      longitud: model.longitud,
      radio: model.radio,
      esTemporal: model.esTemporal,
      fechaInicio: model.fechaInicio,
      fechaEstimadaFin: model.fechaEstimadaFin,
      reportadoPor: model.reportadoPor,
      verificado: model.verificado,
      numeroReportes: model.numeroReportes,
      rutaAlternativa: model.rutaAlternativa,
      estado: model.estado,
      activo: model.activo,
      createPuntoCritico: model.createPuntoCritico,
      updatePuntoCritico: model.updatePuntoCritico
    });
  }
}

module.exports = PuntoCriticoRepository;
