// Configuración de la URL base de la API
const API_URL = (import.meta as any).env?.VITE_API_URL || 'http://localhost:8888';

/**
 * Función para realizar peticiones HTTP a la API
 * @param endpoint - Ruta del endpoint (ej: '/usuarios/crear')
 * @param options - Opciones de fetch (método, headers, body, etc.)
 * @returns Promise con la respuesta parseada
 */
export const apiFetch = async <T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> => {
  // Construir URL completa
  const url = endpoint.startsWith('http') ? endpoint : `${API_URL}${endpoint}`;
  
  try {
    // Realizar la petición
    const res = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });

    // Verificar si la respuesta fue exitosa
    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Error ${res.status}: ${errorText || res.statusText}`);
    }

    // Manejar respuestas vacías que podrían romper .json()
    const text = await res.text();
    return text ? JSON.parse(text) : {} as T;
  } catch (error) {
    // Re-lanzar el error con información adicional
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Error desconocido en la petición');
  }
};

/**
 * Helper para GET requests
 */
export const apiFetchGet = <T = any>(endpoint: string): Promise<T> => {
  return apiFetch<T>(endpoint, { method: 'GET' });
};

/**
 * Helper para POST requests
 */
export const apiFetchPost = <T = any>(endpoint: string, data: any): Promise<T> => {
  return apiFetch<T>(endpoint, {
    method: 'POST',
    body: JSON.stringify(data),
  });
};

/**
 * Helper para PUT requests
 */
export const apiFetchPut = <T = any>(endpoint: string, data: any): Promise<T> => {
  return apiFetch<T>(endpoint, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
};

/**
 * Helper para DELETE requests
 */
export const apiFetchDelete = <T = any>(endpoint: string): Promise<T> => {
  return apiFetch<T>(endpoint, { method: 'DELETE' });
};