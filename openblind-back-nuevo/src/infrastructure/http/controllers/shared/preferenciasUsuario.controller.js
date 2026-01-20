const PreferenciasUsuarioRepository = require('../../../../domain/repositories/PreferenciasUsuarioRepository');
const CrearPreferenciasUsuarioUseCase = require('../../../../application/use-cases/preferencias/CrearPreferenciasUsuarioUseCase');
const ActualizarPreferenciasUsuarioUseCase = require('../../../../application/use-cases/preferencias/ActualizarPreferenciasUsuarioUseCase');
const apiResponse = require('../../middlewares/apiResponse');

const preferenciasRepository = new PreferenciasUsuarioRepository();

// Obtener preferencias del usuario
exports.obtenerPreferenciasPorUsuario = async (req, res) => {
  try {
    const { idUser } = req.params;

    const preferencias = await preferenciasRepository.findByUserId(parseInt(idUser));

    if (!preferencias) {
      return apiResponse.notFoundResponse(res, 'No se encontraron preferencias para este usuario');
    }

    return apiResponse.successResponseWithData(res, 'Preferencias obtenidas', preferencias.toJSON());
  } catch (error) {
    return apiResponse.errorResponse(res, error.message);
  }
};

// Crear preferencias para un usuario
exports.crearPreferencias = async (req, res) => {
  try {
    const crearPreferenciasUseCase = new CrearPreferenciasUsuarioUseCase(preferenciasRepository);
    const preferencias = await crearPreferenciasUseCase.execute(req.body);

    return apiResponse.successResponseWithData(res, 'Preferencias creadas exitosamente', preferencias.toJSON());
  } catch (error) {
    return apiResponse.errorResponse(res, error.message);
  }
};

// Actualizar preferencias
exports.actualizarPreferencias = async (req, res) => {
  try {
    const { idUser } = req.params;
    const actualizarPreferenciasUseCase = new ActualizarPreferenciasUsuarioUseCase(preferenciasRepository);

    const preferencias = await actualizarPreferenciasUseCase.execute(parseInt(idUser), req.body);

    if (!preferencias) {
      return apiResponse.notFoundResponse(res, 'No se encontraron preferencias');
    }

    return apiResponse.successResponseWithData(res, 'Preferencias actualizadas', preferencias.toJSON());
  } catch (error) {
    return apiResponse.errorResponse(res, error.message);
  }
};

// Resetear a valores por defecto
exports.resetearPreferencias = async (req, res) => {
  try {
    const { idUser } = req.params;

    const datosDefault = {
      velocidadVoz: 'normal',
      volumenVoz: 80,
      nivelDetalleInstrucciones: 'intermedio',
      frecuenciaActualizacion: 5,
      alertasVibracion: true,
      contrasteAlto: false,
      tamanoTexto: 'mediano',
      compartirUbicacion: true,
      notificacionesEmergencia: true
    };

    const preferencias = await preferenciasRepository.updateByUserId(parseInt(idUser), datosDefault);

    if (!preferencias) {
      return apiResponse.notFoundResponse(res, 'No se encontraron preferencias');
    }

    return apiResponse.successResponseWithData(res, 'Preferencias reseteadas a valores por defecto', preferencias.toJSON());
  } catch (error) {
    return apiResponse.errorResponse(res, error.message);
  }
};
