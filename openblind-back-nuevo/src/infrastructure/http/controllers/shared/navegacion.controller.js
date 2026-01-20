/**
 * Controlador de Navegación (Compartido: Cliente)
 * Endpoints para calcular rutas, iniciar navegación y seguimiento GPS en tiempo real
 */

const NavigationService = require('../../../../application/services/NavigationService');
const NavigacionTiempoRealService = require('../../../../application/services/NavigacionTiempoRealService');
const RutaAccesibleService = require('../../../../domain/services/RutaAccesibleService');

const CalcularRutaSeguraUseCase = require('../../../../application/use-cases/navegacion/CalcularRutaSeguraUseCase');
const IniciarNavegacionUseCase = require('../../../../application/use-cases/navegacion/IniciarNavegacionUseCase');
const ActualizarPosicionUseCase = require('../../../../application/use-cases/navegacion/ActualizarPosicionUseCase');
const RecalcularRutaUseCase = require('../../../../application/use-cases/navegacion/RecalcularRutaUseCase');
const FinalizarNavegacionUseCase = require('../../../../application/use-cases/navegacion/FinalizarNavegacionUseCase');

const PreferenciasUsuarioRepository = require('../../../../domain/repositories/PreferenciasUsuarioRepository');
const ZonaSeguraRepository = require('../../../../domain/repositories/ZonaSeguraRepository');
const PuntoCriticoRepository = require('../../../../domain/repositories/PuntoCriticoRepository');
const TrackingUbicacionRepository = require('../../../../domain/repositories/TrackingUbicacionRepository');

const { apiResponse } = require('../../../../infrastructure/middlewares/response.middleware');

// Inicializar servicios y repositorios
const navigationService = new NavigationService();

const preferenciasRepo = new PreferenciasUsuarioRepository();
const zonaSeguraRepo = new ZonaSeguraRepository();
const puntoCriticoRepo = new PuntoCriticoRepository();
const trackingRepo = new TrackingUbicacionRepository();

const rutaAccesibleService = new RutaAccesibleService(
  navigationService,
  zonaSeguraRepo,
  puntoCriticoRepo
);

const navegacionTiempoRealService = new NavigacionTiempoRealService(
  navigationService,
  rutaAccesibleService,
  trackingRepo,
  puntoCriticoRepo
);

// Inicializar casos de uso
const calcularRutaSeguraUseCase = new CalcularRutaSeguraUseCase(rutaAccesibleService, preferenciasRepo);
const iniciarNavegacionUseCase = new IniciarNavegacionUseCase(navegacionTiempoRealService, preferenciasRepo);
const actualizarPosicionUseCase = new ActualizarPosicionUseCase(navegacionTiempoRealService);
const recalcularRutaUseCase = new RecalcularRutaUseCase(navegacionTiempoRealService);
const finalizarNavegacionUseCase = new FinalizarNavegacionUseCase(navegacionTiempoRealService);

/**
 * POST /api/navegacion/calcular-ruta
 * Calcula una ruta accesible entre dos puntos
 */
async function calcularRuta(req, res) {
  try {
    const { idUsuario, origen, destino } = req.body;

    if (!origen || !destino) {
      return apiResponse(res, 400, false, 'Se requieren origen y destino', null);
    }

    const resultado = await calcularRutaSeguraUseCase.execute(idUsuario, origen, destino);

    if (!resultado.success) {
      return apiResponse(res, 400, false, resultado.error, null);
    }

    return apiResponse(res, 200, true, 'Ruta calculada exitosamente', resultado.data);

  } catch (error) {
    console.error('[NavController] Error al calcular ruta:', error);
    return apiResponse(res, 500, false, 'Error al calcular ruta', null);
  }
}

/**
 * POST /api/navegacion/iniciar
 * Inicia una sesión de navegación en tiempo real
 */
async function iniciarNavegacion(req, res) {
  try {
    const { idUsuario, origen, destino } = req.body;

    if (!idUsuario) {
      return apiResponse(res, 400, false, 'ID de usuario requerido', null);
    }

    if (!origen || !destino) {
      return apiResponse(res, 400, false, 'Se requieren origen y destino', null);
    }

    const resultado = await iniciarNavegacionUseCase.execute(idUsuario, origen, destino);

    if (!resultado.success) {
      return apiResponse(res, 400, false, resultado.error, null);
    }

    return apiResponse(res, 200, true, 'Navegación iniciada', resultado.data);

  } catch (error) {
    console.error('[NavController] Error al iniciar navegación:', error);
    return apiResponse(res, 500, false, 'Error al iniciar navegación', null);
  }
}

/**
 * PUT /api/navegacion/actualizar-posicion
 * Actualiza la posición GPS durante la navegación
 */
async function actualizarPosicion(req, res) {
  try {
    const { idUsuario, latitud, longitud, precision } = req.body;

    if (!idUsuario) {
      return apiResponse(res, 400, false, 'ID de usuario requerido', null);
    }

    if (!latitud || !longitud) {
      return apiResponse(res, 400, false, 'Coordenadas requeridas', null);
    }

    const resultado = await actualizarPosicionUseCase.execute(
      idUsuario,
      parseFloat(latitud),
      parseFloat(longitud),
      precision ? parseFloat(precision) : 10
    );

    if (!resultado.success) {
      return apiResponse(res, 400, false, resultado.error, null);
    }

    return apiResponse(res, 200, true, 'Posición actualizada', resultado.data);

  } catch (error) {
    console.error('[NavController] Error al actualizar posición:', error);
    return apiResponse(res, 500, false, 'Error al actualizar posición', null);
  }
}

/**
 * POST /api/navegacion/recalcular
 * Recalcula la ruta desde la posición actual
 */
async function recalcularRuta(req, res) {
  try {
    const { idUsuario, latitud, longitud } = req.body;

    if (!idUsuario || !latitud || !longitud) {
      return apiResponse(res, 400, false, 'Se requieren idUsuario, latitud y longitud', null);
    }

    const resultado = await recalcularRutaUseCase.execute(
      idUsuario,
      parseFloat(latitud),
      parseFloat(longitud)
    );

    if (!resultado.success) {
      return apiResponse(res, 400, false, resultado.error, null);
    }

    return apiResponse(res, 200, true, 'Ruta recalculada', resultado.data);

  } catch (error) {
    console.error('[NavController] Error al recalcular ruta:', error);
    return apiResponse(res, 500, false, 'Error al recalcular ruta', null);
  }
}

/**
 * POST /api/navegacion/finalizar
 * Finaliza la navegación activa
 */
async function finalizarNavegacion(req, res) {
  try {
    const { idUsuario, completada } = req.body;

    if (!idUsuario) {
      return apiResponse(res, 400, false, 'ID de usuario requerido', null);
    }

    const resultado = await finalizarNavegacionUseCase.execute(
      idUsuario,
      completada !== false // Por defecto es true
    );

    if (!resultado.success) {
      return apiResponse(res, 400, false, resultado.error, null);
    }

    return apiResponse(res, 200, true, resultado.data.mensaje, resultado.data.resumen);

  } catch (error) {
    console.error('[NavController] Error al finalizar navegación:', error);
    return apiResponse(res, 500, false, 'Error al finalizar navegación', null);
  }
}

/**
 * GET /api/navegacion/estado/:idUsuario
 * Obtiene el estado actual de la navegación
 */
async function obtenerEstado(req, res) {
  try {
    const { idUsuario } = req.params;

    if (!idUsuario) {
      return apiResponse(res, 400, false, 'ID de usuario requerido', null);
    }

    const estado = navegacionTiempoRealService.obtenerEstadoNavegacion(parseInt(idUsuario));

    return apiResponse(res, 200, true, 'Estado de navegación', estado);

  } catch (error) {
    console.error('[NavController] Error al obtener estado:', error);
    return apiResponse(res, 500, false, 'Error al obtener estado', null);
  }
}

/**
 * POST /api/navegacion/rutas-alternativas
 * Calcula rutas alternativas
 */
async function calcularRutasAlternativas(req, res) {
  try {
    const { idUsuario, origen, destino } = req.body;

    if (!origen || !destino) {
      return apiResponse(res, 400, false, 'Se requieren origen y destino', null);
    }

    const preferencias = await preferenciasRepo.findByUsuarioId(idUsuario) || { idIdioma: 1 };

    const rutasAlternativas = await rutaAccesibleService.calcularRutasAlternativas(
      origen,
      destino,
      preferencias
    );

    return apiResponse(res, 200, true, 'Rutas alternativas calculadas', rutasAlternativas);

  } catch (error) {
    console.error('[NavController] Error al calcular rutas alternativas:', error);
    return apiResponse(res, 500, false, 'Error al calcular rutas alternativas', null);
  }
}

/**
 * GET /api/navegacion/configuracion
 * Obtiene la configuración global de navegación (Alias de configPantallas)
 */
async function getConfiguracion(req, res) {
  try {
    const configPantallasController = require('../configPantallas.controller');
    return await configPantallasController.getConfiguracion(req, res);
  } catch (error) {
    console.error('[NavController] Error al obtener configuración:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
}

/**
 * PUT /api/navegacion/configuracion
 * Actualiza la configuración global de navegación
 */
async function updateConfiguracion(req, res) {
  try {
    const configPantallasController = require('../configPantallas.controller');
    return await configPantallasController.updateConfiguracion(req, res);
  } catch (error) {
    console.error('[NavController] Error al actualizar configuración:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
}

module.exports = {
  calcularRuta,
  iniciarNavegacion,
  actualizarPosicion,
  recalcularRuta,
  finalizarNavegacion,
  obtenerEstado,
  calcularRutasAlternativas,
  getConfiguracion,
  updateConfiguracion
};
