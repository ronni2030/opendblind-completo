const ZonaSeguraRepository = require('../../../../domain/repositories/ZonaSeguraRepository');
const CrearZonaSeguraUseCase = require('../../../../application/use-cases/zonas/CrearZonaSeguraUseCase');

const zonaSeguraRepository = new ZonaSeguraRepository();

// Listar todas las zonas seguras
exports.listarZonasSeguras = async (req, res) => {
  try {
    const { tipo, verificado } = req.query;
    let where = { activo: true };

    if (tipo) where.tipo = tipo;
    if (verificado !== undefined) where.verificado = verificado === 'true';

    const zonas = await zonaSeguraRepository.findAll(where);

    return res.apiResponse(
      zonas.map(z => z.toJSON()),
      200,
      'Zonas seguras obtenidas'
    );
  } catch (error) {
    return res.apiError(error.message, 500);
  }
};

// Obtener zona segura por ID
exports.obtenerZonaSegura = async (req, res) => {
  try {
    const { id } = req.params;
    const zona = await zonaSeguraRepository.findById(parseInt(id));

    if (!zona) {
      return res.apiError('Zona segura no encontrada', 404);
    }

    return res.apiResponse(zona.toJSON(), 200, 'Zona segura obtenida');
  } catch (error) {
    return res.apiError(error.message, 500);
  }
};

// Crear zona segura
exports.crearZonaSegura = async (req, res) => {
  try {
    const crearZonaSeguraUseCase = new CrearZonaSeguraUseCase(zonaSeguraRepository);
    const zona = await crearZonaSeguraUseCase.execute(req.body);

    return res.apiResponse(zona.toJSON(), 201, 'Zona segura creada');
  } catch (error) {
    return res.apiError(error.message, 500);
  }
};

// Actualizar zona segura
exports.actualizarZonaSegura = async (req, res) => {
  try {
    const { id } = req.params;
    const zona = await zonaSeguraRepository.update(parseInt(id), req.body);

    if (!zona) {
      return res.apiError('Zona segura no encontrada', 404);
    }

    return res.apiResponse(zona.toJSON(), 200, 'Zona segura actualizada');
  } catch (error) {
    return res.apiError(error.message, 500);
  }
};

// Eliminar zona segura (soft delete)
exports.eliminarZonaSegura = async (req, res) => {
  try {
    const { id} = req.params;
    const eliminada = await zonaSeguraRepository.delete(parseInt(id));

    if (!eliminada) {
      return res.apiError('Zona segura no encontrada', 404);
    }

    return res.apiResponse(null, 200, 'Zona segura eliminada');
  } catch (error) {
    return res.apiError(error.message, 500);
  }
};

// Verificar zona segura (solo admin)
exports.verificarZonaSegura = async (req, res) => {
  try {
    const { id } = req.params;
    const zona = await zonaSeguraRepository.update(parseInt(id), { verificado: true });

    if (!zona) {
      return res.apiError('Zona segura no encontrada', 404);
    }

    return res.apiResponse(zona.toJSON(), 200, 'Zona segura verificada');
  } catch (error) {
    return res.apiError(error.message, 500);
  }
};

// Buscar zonas cercanas a una ubicación
exports.buscarZonasCercanas = async (req, res) => {
  try {
    const { latitud, longitud, radio } = req.query;

    if (!latitud || !longitud) {
      return res.apiError('Las coordenadas son obligatorias', 400);
    }

    const radioKm = radio ? parseFloat(radio) : 5;
    const zonas = await zonaSeguraRepository.findCercanas(
      parseFloat(latitud),
      parseFloat(longitud),
      radioKm
    );

    return res.apiResponse(
      zonas.map(z => z.toJSON()),
      200,
      `Zonas cercanas (radio ${radioKm}km)`
    );
  } catch (error) {
    return res.apiError(error.message, 500);
  }
};
