/**
 * Servicio de Preferencias de Usuario - OpenBlind Cliente
 * VERSIÓN MOCK CON DATOS QUEMADOS (Sin backend)
 */

export interface PreferenciasUsuario {
  voiceVolume: number;
  voiceRate: number;
  language: number;
  fontSize?: string;
  detailLevel: string;
  hapticFeedback?: boolean;
  instructionLevel?: number; // 1=Básico, 2=Medio, 3=Avanzado
  idPreferencias?: number;
  idUsuario: number;
  idIdioma: number;
  velocidadVoz: number; // 0.5 a 2.0
  volumenVoz: number; // 0 a 100
  feedbackHaptico: boolean;
  nivelDetalleInstrucciones: 'basico' | 'medio' | 'detallado';
  modoAltoContraste: boolean;
  tamanoFuente: 'pequeno' | 'mediano' | 'grande' | 'extra_grande';
  createdAt?: string;
  updatedAt?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// ============================================
// DATOS QUEMADOS (MOCK DATA)
// ============================================

// Preferencias por defecto
const defaultPreferences: Omit<PreferenciasUsuario, 'idPreferencias' | 'idUsuario' | 'createdAt' | 'updatedAt'> = {
  voiceVolume: 80,
  voiceRate: 1.0,
  language: 1, // Español
  fontSize: '16px',
  detailLevel: 'medio',
  hapticFeedback: true,
  instructionLevel: 2, // Medio
  idIdioma: 1,
  velocidadVoz: 1.0,
  volumenVoz: 80,
  feedbackHaptico: true,
  nivelDetalleInstrucciones: 'medio',
  modoAltoContraste: false,
  tamanoFuente: 'mediano',
};

let mockPreferencias: Map<number, PreferenciasUsuario> = new Map([
  [1, {
    idPreferencias: 1,
    idUsuario: 1,
    ...defaultPreferences,
    velocidadVoz: 1.2,
    volumenVoz: 85,
    nivelDetalleInstrucciones: 'detallado',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-03-10T14:30:00Z',
  }],
  [2, {
    idPreferencias: 2,
    idUsuario: 2,
    ...defaultPreferences,
    tamanoFuente: 'grande',
    modoAltoContraste: true,
    createdAt: '2024-02-20T14:30:00Z',
    updatedAt: '2024-02-20T14:30:00Z',
  }],
]);

let nextId = 3;

// Simular delay de red
const delay = (ms: number = 400) => new Promise(resolve => setTimeout(resolve, ms));

// ============================================
// SERVICIO MOCK
// ============================================
export const preferencesService = {
  /**
   * Obtener preferencias de un usuario
   */
  async getByUsuario(idUsuario: number): Promise<PreferenciasUsuario> {
    await delay(300);

    const preferencias = mockPreferencias.get(idUsuario);
    if (!preferencias) {
      // Si no existen preferencias, crear con valores por defecto
      const nuevasPreferencias: PreferenciasUsuario = {
        idPreferencias: nextId++,
        idUsuario,
        ...defaultPreferences,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      mockPreferencias.set(idUsuario, nuevasPreferencias);
      return { ...nuevasPreferencias };
    }

    return { ...preferencias };
  },

  /**
   * Crear preferencias iniciales al registrarse
   */
  async create(data: {
    idUsuario: number;
    idIdioma?: number;
    velocidadVoz?: number;
    volumenVoz?: number;
    feedbackHaptico?: boolean;
    nivelDetalleInstrucciones?: 'basico' | 'medio' | 'detallado';
    modoAltoContraste?: boolean;
    tamanoFuente?: 'pequeno' | 'mediano' | 'grande' | 'extra_grande';
  }): Promise<PreferenciasUsuario> {
    await delay(500);

    const nuevasPreferencias: PreferenciasUsuario = {
      idPreferencias: nextId++,
      idUsuario: data.idUsuario,
      voiceVolume: data.volumenVoz || defaultPreferences.voiceVolume,
      voiceRate: data.velocidadVoz || defaultPreferences.voiceRate,
      language: data.idIdioma || defaultPreferences.language,
      fontSize: defaultPreferences.fontSize,
      detailLevel: data.nivelDetalleInstrucciones || defaultPreferences.detailLevel,
      hapticFeedback: data.feedbackHaptico ?? defaultPreferences.hapticFeedback,
      instructionLevel: data.nivelDetalleInstrucciones === 'basico' ? 1 : data.nivelDetalleInstrucciones === 'detallado' ? 3 : 2,
      idIdioma: data.idIdioma || defaultPreferences.idIdioma,
      velocidadVoz: data.velocidadVoz || defaultPreferences.velocidadVoz,
      volumenVoz: data.volumenVoz || defaultPreferences.volumenVoz,
      feedbackHaptico: data.feedbackHaptico ?? defaultPreferences.feedbackHaptico,
      nivelDetalleInstrucciones: data.nivelDetalleInstrucciones || defaultPreferences.nivelDetalleInstrucciones,
      modoAltoContraste: data.modoAltoContraste || defaultPreferences.modoAltoContraste,
      tamanoFuente: data.tamanoFuente || defaultPreferences.tamanoFuente,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    mockPreferencias.set(data.idUsuario, nuevasPreferencias);
    return { ...nuevasPreferencias };
  },

  /**
   * Actualizar preferencias
   */
  async update(
    id: number,
    data: Partial<Omit<PreferenciasUsuario, 'idPreferencias' | 'idUsuario' | 'createdAt' | 'updatedAt'>>
  ): Promise<PreferenciasUsuario> {
    await delay(400);

    // Buscar preferencias por ID
    let usuarioId: number | undefined;
    for (const [userId, prefs] of mockPreferencias.entries()) {
      if (prefs.idPreferencias === id) {
        usuarioId = userId;
        break;
      }
    }

    if (!usuarioId) {
      throw new Error('Preferencias no encontradas');
    }

    const preferenciasActuales = mockPreferencias.get(usuarioId)!;
    const preferenciasActualizadas: PreferenciasUsuario = {
      ...preferenciasActuales,
      ...data,
      voiceVolume: data.volumenVoz ?? data.voiceVolume ?? preferenciasActuales.voiceVolume,
      voiceRate: data.velocidadVoz ?? data.voiceRate ?? preferenciasActuales.voiceRate,
      detailLevel: data.nivelDetalleInstrucciones ?? data.detailLevel ?? preferenciasActuales.detailLevel,
      updatedAt: new Date().toISOString(),
    };

    mockPreferencias.set(usuarioId, preferenciasActualizadas);
    return { ...preferenciasActualizadas };
  },

  /**
   * Resetear preferencias a valores por defecto
   */
  async reset(id: number): Promise<PreferenciasUsuario> {
    await delay(300);

    // Buscar preferencias por ID
    let usuarioId: number | undefined;
    for (const [userId, prefs] of mockPreferencias.entries()) {
      if (prefs.idPreferencias === id) {
        usuarioId = userId;
        break;
      }
    }

    if (!usuarioId) {
      throw new Error('Preferencias no encontradas');
    }

    const preferenciasReseteadas: PreferenciasUsuario = {
      idPreferencias: id,
      idUsuario: usuarioId,
      ...defaultPreferences,
      createdAt: mockPreferencias.get(usuarioId)!.createdAt,
      updatedAt: new Date().toISOString(),
    };

    mockPreferencias.set(usuarioId, preferenciasReseteadas);
    return { ...preferenciasReseteadas };
  },
};
