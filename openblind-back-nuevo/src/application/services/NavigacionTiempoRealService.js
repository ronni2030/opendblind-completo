/**
 * Servicio de Navegación en Tiempo Real
 * Gestiona el seguimiento de rutas activas y alertas durante la navegación
 */

class NavigacionTiempoRealService {
  constructor(
    navigationService,
    rutaAccesibleService,
    trackingRepository,
    puntoCriticoRepository
  ) {
    this.navigationService = navigationService;
    this.rutaAccesibleService = rutaAccesibleService;
    this.trackingRepository = trackingRepository;
    this.puntoCriticoRepository = puntoCriticoRepository;

    // Almacenar navegaciones activas en memoria
    this.navegacionesActivas = new Map();
  }

  /**
   * Inicia una nueva sesión de navegación
   */
  async iniciarNavegacion(idUsuario, origen, destino, preferencias) {
    try {
      // 1. Calcular ruta segura
      const rutaCompleta = await this.rutaAccesibleService.calcularRutaSegura(
        origen,
        destino,
        preferencias
      );

      // 2. Crear sesión de navegación
      const sesionNavegacion = {
        idUsuario,
        origen,
        destino,
        ruta: rutaCompleta.ruta,
        pasoActual: 0,
        iniciado: new Date(),
        activo: true,
        seguridad: rutaCompleta.seguridad,
        puntosCriticos: rutaCompleta.puntosCriticos,
        zonasSeguras: rutaCompleta.zonasSeguras,
        advertencias: rutaCompleta.advertencias,
        historialUbicaciones: []
      };

      // 3. Guardar en memoria
      this.navegacionesActivas.set(idUsuario, sesionNavegacion);

      // 4. Crear tracking inicial
      await this.trackingRepository.create({
        idUser: idUsuario,
        latitud: origen.latitud,
        longitud: origen.longitud,
        precision: 10,
        timestamp: new Date()
      });

      return {
        sesionId: idUsuario,
        ruta: rutaCompleta.ruta,
        pasoActual: rutaCompleta.ruta.pasos[0],
        seguridad: rutaCompleta.seguridad,
        advertencias: rutaCompleta.advertencias,
        recomendaciones: rutaCompleta.recomendaciones,
        eta: this.navigationService.calcularETA(rutaCompleta.ruta.duracion.valor)
      };

    } catch (error) {
      console.error('[NavTiempoReal] Error al iniciar navegación:', error);
      throw error;
    }
  }

  /**
   * Actualiza la posición actual del usuario durante la navegación
   */
  async actualizarPosicion(idUsuario, latitud, longitud, precision = 10) {
    try {
      const sesion = this.navegacionesActivas.get(idUsuario);

      if (!sesion || !sesion.activo) {
        throw new Error('No hay navegación activa para este usuario');
      }

      // 1. Guardar tracking en BD
      await this.trackingRepository.create({
        idUser: idUsuario,
        latitud,
        longitud,
        precision,
        timestamp: new Date()
      });

      // 2. Actualizar historial en sesión
      sesion.historialUbicaciones.push({
        latitud,
        longitud,
        timestamp: new Date()
      });

      // 3. Calcular progreso en la ruta
      const progresoRuta = this.calcularProgresoRuta(sesion, latitud, longitud);

      // 4. Detectar si cambió de paso
      const pasoAnterior = sesion.pasoActual;
      const pasoActual = progresoRuta.pasoActual;

      if (pasoActual !== pasoAnterior) {
        sesion.pasoActual = pasoActual;
      }

      // 5. Buscar puntos críticos cercanos
      const puntosProximos = await this.detectarPuntosCriticosCercanos(
        latitud,
        longitud,
        sesion.puntosCriticos
      );

      // 6. Verificar si se desvió de la ruta
      const desvio = this.detectarDesvio(sesion.ruta, latitud, longitud);

      // 7. Calcular ETA actualizado
      const distanciaRestante = this.calcularDistanciaRestante(sesion.ruta, pasoActual);
      const duracionRestante = this.calcularDuracionRestante(sesion.ruta, pasoActual);
      const etaActualizado = this.navigationService.calcularETA(duracionRestante);

      return {
        posicionActual: { latitud, longitud },
        pasoActual: sesion.ruta.pasos[pasoActual],
        pasoAnterior: pasoAnterior !== pasoActual ? sesion.ruta.pasos[pasoAnterior] : null,
        progreso: {
          porcentaje: progresoRuta.porcentaje,
          pasosCompletados: pasoActual,
          pasosTotales: sesion.ruta.pasos.length,
          distanciaRecorrida: progresoRuta.distanciaRecorrida,
          distanciaRestante
        },
        puntosProximos: puntosProximos,
        desvio: desvio,
        eta: etaActualizado,
        alertas: this.generarAlertas(puntosProximos, desvio, sesion)
      };

    } catch (error) {
      console.error('[NavTiempoReal] Error al actualizar posición:', error);
      throw error;
    }
  }

  /**
   * Calcula el progreso del usuario en la ruta
   */
  calcularProgresoRuta(sesion, latitud, longitud) {
    const ruta = sesion.ruta;
    let distanciaRecorrida = 0;
    let pasoActual = sesion.pasoActual;

    // Calcular distancia a cada paso
    const distanciasAPasos = ruta.pasos.map((paso, index) => {
      const distancia = this.calcularDistancia(
        latitud,
        longitud,
        paso.inicio.latitud,
        paso.inicio.longitud
      );
      return { index, distancia };
    });

    // Encontrar el paso más cercano
    distanciasAPasos.sort((a, b) => a.distancia - b.distancia);
    pasoActual = distanciasAPasos[0].index;

    // Calcular distancia recorrida
    for (let i = 0; i < pasoActual; i++) {
      distanciaRecorrida += ruta.pasos[i].distancia.valor;
    }

    const porcentaje = Math.round((distanciaRecorrida / ruta.distancia.valor) * 100);

    return {
      pasoActual,
      distanciaRecorrida,
      porcentaje: Math.min(100, porcentaje)
    };
  }

  /**
   * Detecta puntos críticos cercanos (radio de 50m)
   */
  async detectarPuntosCriticosCercanos(latitud, longitud, puntosCriticos) {
    const radioAlerta = 0.05; // 50 metros en km
    const puntosProximos = [];

    for (const punto of puntosCriticos) {
      const distancia = this.calcularDistancia(
        latitud,
        longitud,
        punto.latitud,
        punto.longitud
      );

      if (distancia <= radioAlerta) {
        puntosProximos.push({
          ...punto,
          distanciaMetros: Math.round(distancia * 1000)
        });
      }
    }

    return puntosProximos.sort((a, b) => a.distanciaMetros - b.distanciaMetros);
  }

  /**
   * Detecta si el usuario se desvió de la ruta
   */
  detectarDesvio(ruta, latitud, longitud) {
    const radioPermitido = 0.03; // 30 metros de tolerancia

    // Verificar distancia mínima a cualquier paso de la ruta
    const distanciaMinima = Math.min(
      ...ruta.pasos.map(paso =>
        this.calcularDistancia(
          latitud,
          longitud,
          paso.inicio.latitud,
          paso.inicio.longitud
        )
      )
    );

    if (distanciaMinima > radioPermitido) {
      return {
        desviado: true,
        distanciaDesvio: Math.round(distanciaMinima * 1000), // en metros
        sugerencia: 'Se ha desviado de la ruta. ¿Desea recalcular?'
      };
    }

    return {
      desviado: false,
      distanciaDesvio: 0
    };
  }

  /**
   * Calcula distancia restante desde el paso actual
   */
  calcularDistanciaRestante(ruta, pasoActual) {
    let distanciaRestante = 0;
    for (let i = pasoActual; i < ruta.pasos.length; i++) {
      distanciaRestante += ruta.pasos[i].distancia.valor;
    }
    return distanciaRestante;
  }

  /**
   * Calcula duración restante desde el paso actual
   */
  calcularDuracionRestante(ruta, pasoActual) {
    let duracionRestante = 0;
    for (let i = pasoActual; i < ruta.pasos.length; i++) {
      duracionRestante += ruta.pasos[i].duracion.valor;
    }
    return duracionRestante;
  }

  /**
   * Genera alertas basadas en el estado actual
   */
  generarAlertas(puntosProximos, desvio, sesion) {
    const alertas = [];

    // Alerta por puntos críticos cercanos
    if (puntosProximos.length > 0) {
      puntosProximos.forEach(punto => {
        alertas.push({
          tipo: 'punto_critico',
          severidad: punto.severidad,
          mensaje: `${punto.nombrePunto} a ${punto.distanciaMetros} metros`,
          distancia: punto.distanciaMetros,
          accion: 'precaucion'
        });
      });
    }

    // Alerta por desvío
    if (desvio.desviado) {
      alertas.push({
        tipo: 'desvio_ruta',
        severidad: 'media',
        mensaje: desvio.sugerencia,
        distanciaDesvio: desvio.distanciaDesvio,
        accion: 'recalcular'
      });
    }

    // Alerta por seguridad baja
    if (sesion.seguridad.nivelSeguridad === 'baja' || sesion.seguridad.nivelSeguridad === 'muy_baja') {
      alertas.push({
        tipo: 'seguridad_baja',
        severidad: 'alta',
        mensaje: 'Zona con nivel de seguridad bajo',
        accion: 'precaucion_maxima'
      });
    }

    return alertas;
  }

  /**
   * Recalcula la ruta desde la posición actual
   */
  async recalcularRuta(idUsuario, latitud, longitud) {
    try {
      const sesion = this.navegacionesActivas.get(idUsuario);

      if (!sesion) {
        throw new Error('No hay navegación activa');
      }

      // Recalcular desde posición actual hasta destino original
      const nuevaRuta = await this.rutaAccesibleService.calcularRutaSegura(
        { latitud, longitud },
        sesion.destino,
        { idIdioma: 1 } // Default español
      );

      // Actualizar sesión
      sesion.ruta = nuevaRuta.ruta;
      sesion.pasoActual = 0;
      sesion.seguridad = nuevaRuta.seguridad;
      sesion.puntosCriticos = nuevaRuta.puntosCriticos;
      sesion.zonasSeguras = nuevaRuta.zonasSeguras;

      return {
        rutaRecalculada: true,
        ruta: nuevaRuta.ruta,
        seguridad: nuevaRuta.seguridad,
        advertencias: nuevaRuta.advertencias
      };

    } catch (error) {
      console.error('[NavTiempoReal] Error al recalcular ruta:', error);
      throw error;
    }
  }

  /**
   * Finaliza la navegación
   */
  async finalizarNavegacion(idUsuario, completada = true) {
    try {
      const sesion = this.navegacionesActivas.get(idUsuario);

      if (!sesion) {
        throw new Error('No hay navegación activa');
      }

      sesion.activo = false;
      sesion.finalizado = new Date();
      sesion.completada = completada;

      const resumen = {
        duracionTotal: Math.round((sesion.finalizado - sesion.iniciado) / 1000), // segundos
        distanciaRecorrida: sesion.ruta.distancia.valor,
        pasosCompletados: sesion.pasoActual + 1,
        pasosTotales: sesion.ruta.pasos.length,
        completada: completada,
        puntosRegistrados: sesion.historialUbicaciones.length
      };

      // Eliminar de memoria
      this.navegacionesActivas.delete(idUsuario);

      return resumen;

    } catch (error) {
      console.error('[NavTiempoReal] Error al finalizar navegación:', error);
      throw error;
    }
  }

  /**
   * Obtiene el estado actual de la navegación
   */
  obtenerEstadoNavegacion(idUsuario) {
    const sesion = this.navegacionesActivas.get(idUsuario);

    if (!sesion) {
      return { activo: false, mensaje: 'No hay navegación activa' };
    }

    return {
      activo: sesion.activo,
      pasoActual: sesion.ruta.pasos[sesion.pasoActual],
      progreso: {
        paso: sesion.pasoActual + 1,
        total: sesion.ruta.pasos.length,
        porcentaje: Math.round(((sesion.pasoActual + 1) / sesion.ruta.pasos.length) * 100)
      },
      duracionEstimada: sesion.ruta.duracion.texto,
      distanciaTotal: sesion.ruta.distancia.texto
    };
  }

  /**
   * Calcula distancia entre dos coordenadas (fórmula de Haversine)
   */
  calcularDistancia(lat1, lon1, lat2, lon2) {
    const R = 6371; // Radio de la Tierra en km
    const dLat = this.toRadians(lat2 - lat1);
    const dLon = this.toRadians(lon2 - lon1);

    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(this.toRadians(lat1)) * Math.cos(this.toRadians(lat2)) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  toRadians(grados) {
    return grados * (Math.PI / 180);
  }
}

module.exports = NavigacionTiempoRealService;
