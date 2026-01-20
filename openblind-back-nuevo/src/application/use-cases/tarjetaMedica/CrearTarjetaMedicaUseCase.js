class CrearTarjetaMedicaUseCase {
  constructor(tarjetaMedicaRepository) {
    this.tarjetaMedicaRepository = tarjetaMedicaRepository;
  }

  async execute(datos) {
    try {
      if (!datos.idUsuario) throw new Error('ID de usuario requerido');
      if (!datos.tipoSangre) throw new Error('Tipo de sangre requerido');

      const tarjetaData = {
        idUsuario: datos.idUsuario,
        tipoSangre: datos.tipoSangre,
        alergias: datos.alergias || null,
        medicamentos: datos.medicamentos || null,
        condicionesMedicas: datos.condicionesMedicas || null,
        contactoEmergencia: datos.contactoEmergencia || null,
        numeroSeguro: datos.numeroSeguro || null,
        activo: true
      };

      const tarjeta = await this.tarjetaMedicaRepository.create(tarjetaData);
      return { success: true, data: tarjeta };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
}

module.exports = CrearTarjetaMedicaUseCase;
