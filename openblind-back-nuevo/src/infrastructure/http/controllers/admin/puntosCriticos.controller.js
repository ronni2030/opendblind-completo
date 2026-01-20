const PuntoCriticoRepository = require('../../../../domain/repositories/PuntoCriticoRepository');
const CrearPuntoCriticoUseCase = require('../../../../application/use-cases/puntos/CrearPuntoCriticoUseCase');
const apiResponse = require('../../middlewares/apiResponse');

const puntoCriticoRepository = new PuntoCriticoRepository();

// Listar puntos críticos
exports.listarPuntosCriticos = async (req, res) => {
  try {
    const { estado, severidad, tipo } = req.query;
    let where = { activo: true };

    if (estado) where.estado = estado;
    if (severidad) where.severidad = severidad;
    if (tipo) where.tipo = tipo;

    const puntos = await puntoCriticoRepository.findAll(where);

    return apiResponse.successResponseWithData(
      res,
      'Puntos críticos obtenidos',
      puntos.map(p => p.toJSON())
    );
  } catch (error) {
    return apiResponse.errorResponse(res, error.message);
  }
};

// Obtener punto crítico por ID
exports.obtenerPuntoCritico = async (req, res) => {
  try {
    const { id } = req.params;
    const punto = await puntoCriticoRepository.findById(parseInt(id));

    if (!punto) {
      return apiResponse.notFoundResponse(res, 'Punto crítico no encontrado');
    }

    return apiResponse.successResponseWithData(res, 'Punto crítico obtenido', punto.toJSON());
  } catch (error) {
    return apiResponse.errorResponse(res, error.message);
  }
};

// Crear punto crítico
exports.crearPuntoCritico = async (req, res) => {
  try {
    const crearPuntoCriticoUseCase = new CrearPuntoCriticoUseCase(puntoCriticoRepository);
    const punto = await crearPuntoCriticoUseCase.execute(req.body);

    return apiResponse.successResponseWithData(res, 'Punto crítico creado', punto.toJSON());
  } catch (error) {
    return apiResponse.errorResponse(res, error.message);
  }
};

// Actualizar punto crítico
exports.actualizarPuntoCritico = async (req, res) => {
  try {
    const { id } = req.params;
    const punto = await puntoCriticoRepository.update(parseInt(id), req.body);

    if (!punto) {
      return apiResponse.notFoundResponse(res, 'Punto crítico no encontrado');
    }

    return apiResponse.successResponseWithData(res, 'Punto crítico actualizado', punto.toJSON());
  } catch (error) {
    return apiResponse.errorResponse(res, error.message);
  }
};

// Eliminar punto crítico
exports.eliminarPuntoCritico = async (req, res) => {
  try {
    const { id } = req.params;
    const eliminado = await puntoCriticoRepository.delete(parseInt(id));

    if (!eliminado) {
      return apiResponse.notFoundResponse(res, 'Punto crítico no encontrado');
    }

    return apiResponse.successResponse(res, 'Punto crítico eliminado');
  } catch (error) {
    return apiResponse.errorResponse(res, error.message);
  }
};

// Marcar como resuelto
exports.marcarComoResuelto = async (req, res) => {
  try {
    const { id } = req.params;
    const punto = await puntoCriticoRepository.update(parseInt(id), { estado: 'resuelto' });

    if (!punto) {
      return apiResponse.notFoundResponse(res, 'Punto crítico no encontrado');
    }

    return apiResponse.successResponseWithData(res, 'Punto crítico marcado como resuelto', punto.toJSON());
  } catch (error) {
    return apiResponse.errorResponse(res, error.message);
  }
};

// Verificar punto crítico
exports.verificarPuntoCritico = async (req, res) => {
  try {
    const { id } = req.params;
    const punto = await puntoCriticoRepository.update(parseInt(id), { verificado: true });

    if (!punto) {
      return apiResponse.notFoundResponse(res, 'Punto crítico no encontrado');
    }

    return apiResponse.successResponseWithData(res, 'Punto crítico verificado', punto.toJSON());
  } catch (error) {
    return apiResponse.errorResponse(res, error.message);
  }
};

// Buscar puntos críticos cercanos
exports.buscarPuntosCercanos = async (req, res) => {
  try {
    const { latitud, longitud, radio } = req.query;

    if (!latitud || !longitud) {
      return apiResponse.errorResponse(res, 'Las coordenadas son obligatorias');
    }

    const radioKm = radio ? parseFloat(radio) : 5;
    const puntos = await puntoCriticoRepository.findCercanos(
      parseFloat(latitud),
      parseFloat(longitud),
      radioKm
    );

    return apiResponse.successResponseWithData(
      res,
      `Puntos críticos cercanos (radio ${radioKm}km)`,
      puntos.map(p => p.toJSON())
    );
  } catch (error) {
    return apiResponse.errorResponse(res, error.message);
  }
};
