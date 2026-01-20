/**
 * Controlador de Lugares Favoritos (Compartido: Cliente)
 * Arquitectura Hexagonal
 */

const LugarFavoritoRepository = require('../../../../domain/repositories/LugarFavoritoRepository');
const CrearLugarFavoritoUseCase = require('../../../../application/use-cases/lugaresFavoritos/CrearLugarFavoritoUseCase');
const ActualizarLugarFavoritoUseCase = require('../../../../application/use-cases/lugaresFavoritos/ActualizarLugarFavoritoUseCase');
const { apiResponse } = require('../../../../infrastructure/middlewares/response.middleware');

const lugarFavoritoRepository = new LugarFavoritoRepository();
const crearLugarUseCase = new CrearLugarFavoritoUseCase(lugarFavoritoRepository);
const actualizarLugarUseCase = new ActualizarLugarFavoritoUseCase(lugarFavoritoRepository);

const lugarFavoritoController = {};

lugarFavoritoController.obtenerPorUsuario = async (req, res) => {
  try {
    const { idUsuario } = req.params;
    const lugares = await lugarFavoritoRepository.findByUsuarioId(idUsuario);
    return apiResponse(res, 200, true, 'Lugares favoritos obtenidos', lugares);
  } catch (error) {
    console.error('[LugarFavoritoController] Error:', error);
    return apiResponse(res, 500, false, 'Error al obtener lugares', null);
  }
};

lugarFavoritoController.obtenerPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const lugar = await lugarFavoritoRepository.findById(id);
    if (!lugar) return apiResponse(res, 404, false, 'Lugar no encontrado', null);
    return apiResponse(res, 200, true, 'Lugar obtenido', lugar);
  } catch (error) {
    console.error('[LugarFavoritoController] Error:', error);
    return apiResponse(res, 500, false, 'Error al obtener lugar', null);
  }
};

lugarFavoritoController.crear = async (req, res) => {
  try {
    const resultado = await crearLugarUseCase.execute(req.body);
    if (!resultado.success) return apiResponse(res, 400, false, resultado.error, null);
    return apiResponse(res, 201, true, 'Lugar creado exitosamente', resultado.data);
  } catch (error) {
    console.error('[LugarFavoritoController] Error:', error);
    return apiResponse(res, 500, false, 'Error al crear lugar', null);
  }
};

lugarFavoritoController.actualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const resultado = await actualizarLugarUseCase.execute(id, req.body);
    if (!resultado.success) return apiResponse(res, 400, false, resultado.error, null);
    return apiResponse(res, 200, true, 'Lugar actualizado', resultado.data);
  } catch (error) {
    console.error('[LugarFavoritoController] Error:', error);
    return apiResponse(res, 500, false, 'Error al actualizar lugar', null);
  }
};

lugarFavoritoController.eliminar = async (req, res) => {
  try {
    const { id } = req.params;
    const lugar = await lugarFavoritoRepository.findById(id);
    if (!lugar) return apiResponse(res, 404, false, 'Lugar no encontrado', null);
    await lugarFavoritoRepository.delete(id);
    return apiResponse(res, 200, true, 'Lugar eliminado', null);
  } catch (error) {
    console.error('[LugarFavoritoController] Error:', error);
    return apiResponse(res, 500, false, 'Error al eliminar lugar', null);
  }
};

lugarFavoritoController.buscarCercanos = async (req, res) => {
  try {
    const { latitud, longitud, radio } = req.query;
    if (!latitud || !longitud) return apiResponse(res, 400, false, 'Latitud y longitud requeridas', null);

    const lugares = await lugarFavoritoRepository.findCercanos(
      parseFloat(latitud),
      parseFloat(longitud),
      radio ? parseFloat(radio) : 1
    );
    return apiResponse(res, 200, true, 'Lugares cercanos obtenidos', lugares);
  } catch (error) {
    console.error('[LugarFavoritoController] Error:', error);
    return apiResponse(res, 500, false, 'Error al buscar lugares cercanos', null);
  }
};

module.exports = lugarFavoritoController;
