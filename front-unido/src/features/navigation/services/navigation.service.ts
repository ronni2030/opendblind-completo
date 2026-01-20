/**
 * Servicio de Navegación - OpenBlind Cliente
 * VERSIÓN MOCK CON DATOS QUEMADOS (Sin backend)
 */

export interface RutaCalculada {
  resumen: string;
  duracion: {
    valor: number; // segundos
    texto: string; // "20 min"
  };
  distancia: {
    valor: number; // metros
    texto: string; // "1.5 km"
  };
  inicio: {
    direccion: string;
    latitud: number;
    longitud: number;
  };
  fin: {
    direccion: string;
    latitud: number;
    longitud: number;
  };
  pasos: PasoRuta[];
  polyline?: string;
  geometria?: any;
  proveedor: string; // "openroute"
}

export interface PasoRuta {
  numero: number;
  instruccion: string;
  distancia: {
    valor: number;
    texto: string;
  };
  duracion: {
    valor: number;
    texto: string;
  };
  inicio: {
    latitud: number;
    longitud: number;
  };
  fin: {
    latitud: number;
    longitud: number;
  };
  maniobra: string;
}

// ============================================
// ESTADO DE NAVEGACIÓN EN MEMORIA
// ============================================
let sesionActiva: {
  sesionId: string;
  idUsuario: number;
  ruta: RutaCalculada;
  posicionActual: { latitud: number; longitud: number };
  pasoActual: number;
  iniciada: Date;
} | null = null;

let nextSesionId = 1;

// Simular delay de red
const delay = (ms: number = 400) => new Promise(resolve => setTimeout(resolve, ms));

// Calcular distancia entre dos puntos (Haversine)
const calcularDistancia = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
  const R = 6371000; // Radio de la Tierra en metros
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

// Generar ruta mock entre dos puntos
const generarRutaMock = (
  origen: { latitud: number; longitud: number },
  destino: { latitud: number; longitud: number }
): RutaCalculada => {
  const distanciaTotal = calcularDistancia(
    origen.latitud,
    origen.longitud,
    destino.latitud,
    destino.longitud
  );

  const duracionTotal = Math.round(distanciaTotal / 1.2); // ~1.2 m/s velocidad peatonal

  // Generar 3-5 pasos intermedios
  const numPasos = Math.min(5, Math.max(3, Math.floor(distanciaTotal / 500)));
  const pasos: PasoRuta[] = [];

  const instrucciones = [
    'Continúe recto',
    'Gire a la derecha',
    'Gire a la izquierda',
    'Continúe por la avenida',
    'Cruce la calle con precaución',
  ];

  for (let i = 0; i < numPasos; i++) {
    const progreso = (i + 1) / numPasos;
    const latInicio = origen.latitud + (destino.latitud - origen.latitud) * (i / numPasos);
    const lonInicio = origen.longitud + (destino.longitud - origen.longitud) * (i / numPasos);
    const latFin = origen.latitud + (destino.latitud - origen.latitud) * progreso;
    const lonFin = origen.longitud + (destino.longitud - origen.longitud) * progreso;

    const distanciaPaso = distanciaTotal / numPasos;
    const duracionPaso = duracionTotal / numPasos;

    pasos.push({
      numero: i + 1,
      instruccion: instrucciones[i % instrucciones.length] || 'Continúe recto',
      distancia: {
        valor: Math.round(distanciaPaso),
        texto: `${Math.round(distanciaPaso)} m`,
      },
      duracion: {
        valor: Math.round(duracionPaso),
        texto: `${Math.round(duracionPaso / 60)} min`,
      },
      inicio: { latitud: latInicio, longitud: lonInicio },
      fin: { latitud: latFin, longitud: lonFin },
      maniobra: i === 0 ? 'salir' : i === numPasos - 1 ? 'llegar' : 'continuar',
    });
  }

  return {
    resumen: `Ruta de ${Math.round(distanciaTotal)} metros`,
    duracion: {
      valor: duracionTotal,
      texto: `${Math.round(duracionTotal / 60)} min`,
    },
    distancia: {
      valor: Math.round(distanciaTotal),
      texto: distanciaTotal > 1000
        ? `${(distanciaTotal / 1000).toFixed(1)} km`
        : `${Math.round(distanciaTotal)} m`,
    },
    inicio: {
      direccion: 'Origen',
      latitud: origen.latitud,
      longitud: origen.longitud,
    },
    fin: {
      direccion: 'Destino',
      latitud: destino.latitud,
      longitud: destino.longitud,
    },
    pasos,
    proveedor: 'mock',
  };
};

// ============================================
// SERVICIO MOCK
// ============================================
export const navigationService = {
  /**
   * Calcular ruta segura entre dos puntos
   */
  async calcularRuta(
    _p0: { latitud: number; longitud: number },
    _p1: { latitud: number; longitud: number },
    data: {
      idUsuario: number;
      origen: { latitud: number; longitud: number };
      destino: { latitud: number; longitud: number };
    }
  ): Promise<{ ruta: RutaCalculada }> {
    await delay(600);
    const ruta = generarRutaMock(data.origen, data.destino);
    return { ruta };
  },

  /**
   * Iniciar navegación en tiempo real
   */
  async iniciarNavegacion(data: {
    idUsuario: number;
    origen: { latitud: number; longitud: number };
    destino: { latitud: number; longitud: number };
  }): Promise<{
    sesionId: string;
    ruta: RutaCalculada;
    mensaje: string;
  }> {
    await delay(500);

    const ruta = generarRutaMock(data.origen, data.destino);
    const sesionId = `sesion-${nextSesionId++}`;

    sesionActiva = {
      sesionId,
      idUsuario: data.idUsuario,
      ruta,
      posicionActual: data.origen,
      pasoActual: 0,
      iniciada: new Date(),
    };

    return {
      sesionId,
      ruta,
      mensaje: 'Navegación iniciada correctamente',
    };
  },

  /**
   * Actualizar posición durante navegación
   */
  async actualizarPosicion(data: {
    idUsuario: number;
    latitud: number;
    longitud: number;
    precision?: number;
  }): Promise<{
    enRuta: boolean;
    distanciaDestino: number;
    siguientePaso?: PasoRuta;
    alertas?: any[];
  }> {
    await delay(200);

    if (!sesionActiva || sesionActiva.idUsuario !== data.idUsuario) {
      return {
        enRuta: false,
        distanciaDestino: 0,
        alertas: [{ tipo: 'error', mensaje: 'No hay navegación activa' }],
      };
    }

    // Actualizar posición
    sesionActiva.posicionActual = {
      latitud: data.latitud,
      longitud: data.longitud,
    };

    // Calcular distancia al destino
    const distanciaDestino = calcularDistancia(
      data.latitud,
      data.longitud,
      sesionActiva.ruta.fin.latitud,
      sesionActiva.ruta.fin.longitud
    );

    // Determinar siguiente paso
    const siguientePaso = sesionActiva.ruta.pasos[sesionActiva.pasoActual];

    return {
      enRuta: true,
      distanciaDestino: Math.round(distanciaDestino),
      siguientePaso,
      alertas: [],
    };
  },

  /**
   * Recalcular ruta si el usuario se desvió
   */
  async recalcularRuta(data: {
    idUsuario: number;
    latitud: number;
    longitud: number;
  }): Promise<{ ruta: RutaCalculada; mensaje: string }> {
    await delay(600);

    if (!sesionActiva || sesionActiva.idUsuario !== data.idUsuario) {
      throw new Error('No hay navegación activa');
    }

    // Recalcular desde posición actual al destino original
    const nuevaRuta = generarRutaMock(
      { latitud: data.latitud, longitud: data.longitud },
      {
        latitud: sesionActiva.ruta.fin.latitud,
        longitud: sesionActiva.ruta.fin.longitud,
      }
    );

    sesionActiva.ruta = nuevaRuta;
    sesionActiva.pasoActual = 0;

    return {
      ruta: nuevaRuta,
      mensaje: 'Ruta recalculada exitosamente',
    };
  },

  /**
   * Finalizar navegación
   */
  async finalizarNavegacion(data: {
    idUsuario: number;
    completada?: boolean;
  }): Promise<{ mensaje: string; resumen: any }> {
    await delay(300);

    if (!sesionActiva || sesionActiva.idUsuario !== data.idUsuario) {
      return {
        mensaje: 'No hay navegación activa',
        resumen: null,
      };
    }

    const resumen = {
      distanciaTotal: sesionActiva.ruta.distancia.texto,
      duracionTotal: sesionActiva.ruta.duracion.texto,
      completada: data.completada ?? false,
      tiempoTranscurrido: Math.round(
        (new Date().getTime() - sesionActiva.iniciada.getTime()) / 1000
      ),
    };

    sesionActiva = null;

    return {
      mensaje: data.completada
        ? 'Has llegado a tu destino'
        : 'Navegación finalizada',
      resumen,
    };
  },

  /**
   * Obtener estado actual de la navegación
   */
  async obtenerEstado(idUsuario: number): Promise<{
    activa: boolean;
    sesionId?: string;
    ruta?: RutaCalculada;
    posicionActual?: { latitud: number; longitud: number };
  }> {
    await delay(200);

    if (!sesionActiva || sesionActiva.idUsuario !== idUsuario) {
      return { activa: false };
    }

    return {
      activa: true,
      sesionId: sesionActiva.sesionId,
      ruta: sesionActiva.ruta,
      posicionActual: sesionActiva.posicionActual,
    };
  },

  /**
   * Calcular rutas alternativas
   */
  async calcularRutasAlternativas(data: {
    idUsuario?: number;
    origen: { latitud: number; longitud: number };
    destino: { latitud: number; longitud: number };
  }): Promise<RutaCalculada[]> {
    await delay(800);

    const rutaPrincipal = generarRutaMock(data.origen, data.destino);

    // Generar 2 rutas alternativas con ligeras variaciones
    const rutaAlternativa1 = {
      ...rutaPrincipal,
      resumen: 'Ruta alternativa 1 (más rápida)',
      duracion: {
        valor: Math.round(rutaPrincipal.duracion.valor * 0.9),
        texto: `${Math.round((rutaPrincipal.duracion.valor * 0.9) / 60)} min`,
      },
    };

    const rutaAlternativa2 = {
      ...rutaPrincipal,
      resumen: 'Ruta alternativa 2 (más segura)',
      distancia: {
        valor: Math.round(rutaPrincipal.distancia.valor * 1.1),
        texto: `${(rutaPrincipal.distancia.valor * 1.1 / 1000).toFixed(1)} km`,
      },
    };

    return [rutaPrincipal, rutaAlternativa1, rutaAlternativa2];
  },
};