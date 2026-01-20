/**
 * Servicio de dominio para calcular rutas accesibles
 * Contiene la lógica de negocio para rutas seguras para personas ciegas
 */

class RutaAccesibleService {
  constructor(navigationService, zonaSeguraRepository, puntoCriticoRepository) {
    this.navigationService = navigationService;
    this.zonaSeguraRepository = zonaSeguraRepository;
    this.puntoCriticoRepository = puntoCriticoRepository;
  }

  /**
   * Calcula la ruta más segura para una persona ciega
   */
  async calcularRutaSegura(origen, destino, preferenciasUsuario) {
    try {
      // 1. Obtener ruta base de Google Maps
      const rutaBase = await this.navigationService.calcularRuta(origen, destino, {
        modo: 'walking',
        idioma: this.obtenerCodigoIdioma(preferenciasUsuario.idIdioma)
      });

      // 2. Buscar puntos críticos cercanos a la ruta
      const puntosCriticos = await this.buscarPuntosCriticosEnRuta(rutaBase);

      // 3. Buscar zonas seguras cercanas
      const zonasSeguras = await this.buscarZonasSeguraEnRuta(rutaBase);

      // 4. Analizar seguridad de la ruta
      const analisisSeguridad = this.analizarSeguridadRuta(rutaBase, puntosCriticos, zonasSeguras);

      // 5. Generar advertencias y recomendaciones
      const advertencias = this.generarAdvertencias(puntosCriticos, analisisSeguridad);
      const recomendaciones = this.generarRecomendaciones(zonasSeguras, rutaBase);

      // 6. Sugerir paradas seguras
      const paradasSugeridas = this.sugerirParadasSeguras(zonasSeguras, rutaBase);

      return {
        ruta: rutaBase,
        seguridad: analisisSeguridad,
        puntosCriticos: puntosCriticos.filter(p => p.estaActivo()),
        zonasSeguras: zonasSeguras.filter(z => z.activo),
        advertencias: advertencias,
        recomendaciones: recomendaciones,
        paradasSugeridas: paradasSugeridas,
        nivelSeguridad: analisisSeguridad.nivelSeguridad
      };

    } catch (error) {
      console.error('[RutaAccesible] Error al calcular ruta segura:', error);
      throw error;
    }
  }

  /**
   * Busca puntos críticos cerca de la ruta
   */
  async buscarPuntosCriticosEnRuta(ruta) {
    const puntosCriticos = [];
    const radioBusqueda = 0.1; // 100 metros en km

    // Buscar puntos críticos cerca de cada paso de la ruta
    for (const paso of ruta.pasos) {
      const puntosCercanos = await this.puntoCriticoRepository.findCercanos(
        paso.inicio.latitud,
        paso.inicio.longitud,
        radioBusqueda
      );

      puntosCriticos.push(...puntosCercanos);
    }

    // Eliminar duplicados
    return this.eliminarDuplicados(puntosCriticos, 'idPuntoCritico');
  }

  /**
   * Busca zonas seguras cerca de la ruta
   */
  async buscarZonasSeguraEnRuta(ruta) {
    const zonasSeguras = [];
    const radioBusqueda = 0.2; // 200 metros

    for (const paso of ruta.pasos) {
      const zonasCercanas = await this.zonaSeguraRepository.findCercanas(
        paso.inicio.latitud,
        paso.inicio.longitud,
        radioBusqueda
      );

      zonasSeguras.push(...zonasCercanas);
    }

    return this.eliminarDuplicados(zonasSeguras, 'idZonaSegura');
  }

  /**
   * Analiza la seguridad general de la ruta
   */
  analizarSeguridadRuta(ruta, puntosCriticos, zonasSeguras) {
    let puntuacionSeguridad = 100; // Empieza en 100

    // Penalizar por puntos críticos
    const puntosCriticosActivos = puntosCriticos.filter(p => p.estaActivo());
    const puntosCriticosAltos = puntosCriticosActivos.filter(p => p.esCritico());

    puntuacionSeguridad -= puntosCriticosActivos.length * 10;
    puntuacionSeguridad -= puntosCriticosAltos.length * 20;

    // Bonificar por zonas seguras
    const zonasVerificadas = zonasSeguras.filter(z => z.verificado);
    puntuacionSeguridad += zonasVerificadas.length * 5;

    // Ajustar según distancia
    if (ruta.distancia.valor > 2000) { // más de 2km
      puntuacionSeguridad -= 10;
    }

    // Normalizar entre 0 y 100
    puntuacionSeguridad = Math.max(0, Math.min(100, puntuacionSeguridad));

    return {
      puntuacion: puntuacionSeguridad,
      nivelSeguridad: this.obtenerNivelSeguridad(puntuacionSeguridad),
      puntosCriticosEncontrados: puntosCriticosActivos.length,
      puntosCriticosAltos: puntosCriticosAltos.length,
      zonasSeguraEncontradas: zonasSeguras.length,
      zonasVerificadas: zonasVerificadas.length
    };
  }

  /**
   * Obtiene el nivel de seguridad según la puntuación
   */
  obtenerNivelSeguridad(puntuacion) {
    if (puntuacion >= 80) return 'alta';
    if (puntuacion >= 60) return 'media';
    if (puntuacion >= 40) return 'baja';
    return 'muy_baja';
  }

  /**
   * Genera advertencias para el usuario
   */
  generarAdvertencias(puntosCriticos, analisisSeguridad) {
    const advertencias = [];

    const puntosCriticosActivos = puntosCriticos.filter(p => p.estaActivo());

    if (puntosCriticosActivos.length > 0) {
      advertencias.push({
        tipo: 'puntos_criticos',
        severidad: 'alta',
        mensaje: `Se encontraron ${puntosCriticosActivos.length} obstáculos en la ruta`,
        puntos: puntosCriticosActivos.map(p => ({
          nombre: p.nombrePunto,
          tipo: p.tipo,
          severidad: p.severidad,
          distancia: null // Se calculará después
        }))
      });
    }

    if (analisisSeguridad.nivelSeguridad === 'muy_baja') {
      advertencias.push({
        tipo: 'seguridad_baja',
        severidad: 'critica',
        mensaje: 'Esta ruta tiene nivel de seguridad muy bajo. Se recomienda buscar una alternativa.'
      });
    }

    return advertencias;
  }

  /**
   * Genera recomendaciones para el usuario
   */
  generarRecomendaciones(zonasSeguras, ruta) {
    const recomendaciones = [];

    const zonasVerificadas = zonasSeguras.filter(z => z.verificado);

    if (zonasVerificadas.length > 0) {
      recomendaciones.push({
        tipo: 'zonas_seguras',
        mensaje: `Hay ${zonasVerificadas.length} zonas seguras verificadas cerca de la ruta`,
        zonas: zonasVerificadas.slice(0, 3) // Mostrar solo las 3 primeras
      });
    }

    if (ruta.duracion.valor > 1800) { // más de 30 minutos
      recomendaciones.push({
        tipo: 'duracion_larga',
        mensaje: 'El trayecto es largo. Considera hacer paradas en zonas seguras.'
      });
    }

    return recomendaciones;
  }

  /**
   * Sugiere paradas seguras durante la ruta
   */
  sugerirParadasSeguras(zonasSeguras, ruta) {
    // Filtrar zonas verificadas y accesibles
    const zonasAptas = zonasSeguras.filter(z =>
      z.verificado &&
      z.tieneRampa &&
      (z.tieneSenalAuditiva || z.tieneSenalTactil)
    );

    // Ordenar por nivel de accesibilidad
    const zonasOrdenadas = zonasAptas.sort((a, b) => {
      const nivelA = a.nivelAccesibilidad();
      const nivelB = b.nivelAccesibilidad();
      const orden = { 'alto': 3, 'medio': 2, 'bajo': 1 };
      return (orden[nivelB] || 0) - (orden[nivelA] || 0);
    });

    return zonasOrdenadas.slice(0, 5).map(zona => ({
      id: zona.idZonaSegura,
      nombre: zona.nombreZona,
      tipo: zona.tipo,
      caracteristicas: {
        rampa: zona.tieneRampa,
        senalAuditiva: zona.tieneSenalAuditiva,
        senalTactil: zona.tieneSenalTactil,
        iluminacion: zona.iluminacion
      },
      nivelAccesibilidad: zona.nivelAccesibilidad(),
      ubicacion: {
        latitud: zona.latitud,
        longitud: zona.longitud
      }
    }));
  }

  /**
   * Calcula rutas alternativas si la principal es insegura
   */
  async calcularRutasAlternativas(origen, destino, preferenciasUsuario) {
    const rutasAlternativas = await this.navigationService.calcularRutasAlternativas(
      origen,
      destino,
      {
        modo: 'walking',
        idioma: this.obtenerCodigoIdioma(preferenciasUsuario.idIdioma)
      }
    );

    // Analizar seguridad de cada ruta
    const rutasConSeguridad = await Promise.all(
      rutasAlternativas.map(async (ruta) => {
        const puntosCriticos = await this.buscarPuntosCriticosEnRuta(ruta);
        const zonasSeguras = await this.buscarZonasSeguraEnRuta(ruta);
        const analisisSeguridad = this.analizarSeguridadRuta(ruta, puntosCriticos, zonasSeguras);

        return {
          ruta,
          seguridad: analisisSeguridad
        };
      })
    );

    // Ordenar por seguridad
    return rutasConSeguridad.sort((a, b) =>
      b.seguridad.puntuacion - a.seguridad.puntuacion
    );
  }

  /**
   * Elimina elementos duplicados de un array
   */
  eliminarDuplicados(array, campo) {
    const unicos = new Map();
    array.forEach(item => unicos.set(item[campo], item));
    return Array.from(unicos.values());
  }

  /**
   * Obtiene código de idioma
   */
  obtenerCodigoIdioma(idIdioma) {
    const idiomasMap = {
      1: 'es',
      2: 'en'
    };
    return idiomasMap[idIdioma] || 'es';
  }
}

module.exports = RutaAccesibleService;
