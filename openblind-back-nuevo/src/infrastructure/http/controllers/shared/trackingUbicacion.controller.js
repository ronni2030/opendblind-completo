const TrackingUbicacionRepository = require('../../../../domain/repositories/TrackingUbicacionRepository');
const CrearTrackingUbicacionUseCase = require('../../../../application/use-cases/tracking/CrearTrackingUbicacionUseCase');
const apiResponse = require('../../middlewares/apiResponse');

const trackingRepository = new TrackingUbicacionRepository();

// Registrar nueva ubicación
exports.registrarUbicacion = async (req, res) => {
  try {
    const crearTrackingUseCase = new CrearTrackingUbicacionUseCase(trackingRepository);
    const tracking = await crearTrackingUseCase.execute(req.body);

    return apiResponse.successResponseWithData(res, 'Ubicación registrada', tracking.toJSON());
  } catch (error) {
    return apiResponse.errorResponse(res, error.message);
  }
};

// Obtener última ubicación de un usuario
exports.obtenerUltimaPosicion = async (req, res) => {
  try {
    const { idUser } = req.params;
    const tracking = await trackingRepository.findUltimaPosicion(parseInt(idUser));

    if (!tracking) {
      return apiResponse.notFoundResponse(res, 'No se encontró ubicación para este usuario');
    }

    return apiResponse.successResponseWithData(res, 'Última posición obtenida', tracking.toJSON());
  } catch (error) {
    return apiResponse.errorResponse(res, error.message);
  }
};

// Obtener historial de ubicaciones
exports.obtenerHistorialUbicaciones = async (req, res) => {
  try {
    const { idUser } = req.params;
    const { limit } = req.query;

    const trackings = await trackingRepository.findByUserId(
      parseInt(idUser),
      limit ? parseInt(limit) : 100
    );

    return apiResponse.successResponseWithData(
      res,
      'Historial de ubicaciones obtenido',
      trackings.map(t => t.toJSON())
    );
  } catch (error) {
    return apiResponse.errorResponse(res, error.message);
  }
};

// Obtener tracking de una ruta específica
exports.obtenerTrackingPorRuta = async (req, res) => {
  try {
    const { idRuta } = req.params;
    const trackings = await trackingRepository.findByRutaId(parseInt(idRuta));

    return apiResponse.successResponseWithData(
      res,
      'Tracking de ruta obtenido',
      trackings.map(t => t.toJSON())
    );
  } catch (error) {
    return apiResponse.errorResponse(res, error.message);
  }
};

// Limpiar historial antiguo (admin)
exports.limpiarHistorialAntiguo = async (req, res) => {
  try {
    const { dias } = req.query;
    const diasLimite = dias ? parseInt(dias) : 7;

    const eliminados = await trackingRepository.deleteOlderThan(diasLimite);

    return apiResponse.successResponseWithData(
      res,
      `Historial limpiado (${eliminados} registros eliminados)`,
      { eliminados, diasLimite }
    );
  } catch (error) {
    return apiResponse.errorResponse(res, error.message);
  }
};
