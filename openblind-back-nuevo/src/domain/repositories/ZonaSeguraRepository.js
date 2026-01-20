const dataBase = require('../../infrastructure/database/connection/dataBase.orm');
const ZonaSeguraEntity = require('../entities/ZonaSegura');

class ZonaSeguraRepository {
  constructor() {
    this.model = dataBase.orm.zonaSegura;
  }

  async findAll(where = { activo: true }, order = [['createZonaSegura', 'DESC']]) {
    const modelos = await this.model.findAll({ where, order });
    return modelos.map(model => this.toEntity(model));
  }

  async findById(id) {
    const modelo = await this.model.findByPk(id);
    return modelo ? this.toEntity(modelo) : null;
  }

  async findByTipo(tipo) {
    const modelos = await this.model.findAll({
      where: { tipo, activo: true },
      order: [['createZonaSegura', 'DESC']]
    });
    return modelos.map(model => this.toEntity(model));
  }

  async findVerificadas() {
    const modelos = await this.model.findAll({
      where: { verificado: true, activo: true },
      order: [['createZonaSegura', 'DESC']]
    });
    return modelos.map(model => this.toEntity(model));
  }

  async findCercanas(latitud, longitud, radioKm = 5) {
    // Aproximación simple usando Sequelize
    // Para producción usar PostGIS o fórmula de Haversine
    const modelos = await this.model.findAll({
      where: { activo: true }
    });

    return modelos
      .map(model => this.toEntity(model))
      .filter(zona => {
        const distancia = zona.calcularDistanciaA(latitud, longitud);
        return distancia <= (radioKm * 1000); // Convertir km a metros
      })
      .sort((a, b) => {
        const distA = a.calcularDistanciaA(latitud, longitud);
        const distB = b.calcularDistanciaA(latitud, longitud);
        return distA - distB;
      });
  }

  async create(zonaData) {
    const modelo = await this.model.create(zonaData);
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
    return new ZonaSeguraEntity({
      idZonaSegura: model.idZonaSegura,
      nombreZona: model.nombreZona,
      descripcion: model.descripcion,
      tipo: model.tipo,
      latitud: model.latitud,
      longitud: model.longitud,
      radio: model.radio,
      tieneRampa: model.tieneRampa,
      tieneSenalAuditiva: model.tieneSenalAuditiva,
      tieneSenalTactil: model.tieneSenalTactil,
      iluminacion: model.iluminacion,
      horarioDisponible: model.horarioDisponible,
      contactoEmergencia: model.contactoEmergencia,
      verificado: model.verificado,
      creadoPor: model.creadoPor,
      activo: model.activo,
      createZonaSegura: model.createZonaSegura,
      updateZonaSegura: model.updateZonaSegura
    });
  }
}

module.exports = ZonaSeguraRepository;
