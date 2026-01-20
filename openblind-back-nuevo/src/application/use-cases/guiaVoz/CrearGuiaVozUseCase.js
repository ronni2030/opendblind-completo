class CrearGuiaVozUseCase {
  constructor(guiaVozRepository) {
    this.guiaVozRepository = guiaVozRepository;
  }

  async execute(datos) {
    try {
      if (!datos.nombreGuiaVoz) throw new Error('Nombre de guía requerido');
      if (!datos.idLugar) throw new Error('ID de lugar turístico requerido');

      const guia = await this.guiaVozRepository.create(datos);
      return { success: true, data: guia };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
}

module.exports = CrearGuiaVozUseCase;
