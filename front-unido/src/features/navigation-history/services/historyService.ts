/**
 * Servicio de Historial de Rutas - OpenBlind Cliente
 * VERSIÓN MOCK CON DATOS QUEMADOS (Sin backend)
 */

import type { Route } from '../types/history.types';

// ============================================
// DATOS QUEMADOS (MOCK DATA)
// ============================================
let mockRoutes: Route[] = [
  {
    id: '1',
    origin: 'Mi Casa',
    destination: 'Oficina Central',
    origin_lat: -0.1807,
    origin_lng: -78.4678,
    destination_lat: -0.1955,
    destination_lng: -78.4876,
    date: '2024-03-18T08:30:00Z',
    distance: '3.45 km',
    duration: '12 min',
    isFavorite: true,
  },
  {
    id: '2',
    origin: 'Oficina Central',
    destination: 'Centro Comercial El Jardín',
    origin_lat: -0.1955,
    origin_lng: -78.4876,
    destination_lat: -0.1765,
    destination_lng: -78.4823,
    date: '2024-03-18T13:15:00Z',
    distance: '2.80 km',
    duration: '9 min',
    isFavorite: false,
  },
  {
    id: '3',
    origin: 'Parada Bus Ecovía',
    destination: 'Parque La Carolina',
    origin_lat: -0.1845,
    origin_lng: -78.4735,
    destination_lat: -0.1698,
    destination_lng: -78.4856,
    date: '2024-03-17T16:45:00Z',
    distance: '1.95 km',
    duration: '7 min',
    isFavorite: true,
  },
  {
    id: '4',
    origin: 'Mi Casa',
    destination: 'Supermercado Santa María',
    origin_lat: -0.1807,
    origin_lng: -78.4678,
    destination_lat: -0.1823,
    destination_lng: -78.4701,
    date: '2024-03-16T10:20:00Z',
    distance: '0.45 km',
    duration: '5 min',
    isFavorite: true,
  },
  {
    id: '5',
    origin: 'Centro Comercial El Jardín',
    destination: 'Mi Casa',
    origin_lat: -0.1765,
    origin_lng: -78.4823,
    destination_lat: -0.1807,
    destination_lng: -78.4678,
    date: '2024-03-15T19:30:00Z',
    distance: '2.10 km',
    duration: '8 min',
    isFavorite: false,
  },
];

let nextId = 6;

// Simular delay de red
const delay = (ms: number = 400) => new Promise(resolve => setTimeout(resolve, ms));

// ============================================
// SERVICIO MOCK
// ============================================
export const historyService = {
  getHistory: async (_idUsuario: number): Promise<Route[]> => {
    await delay(300);
    return [...mockRoutes];
  },

  saveRoute: async (route: Route, _idUsuario: number): Promise<void> => {
    await delay(500);

    if (!route.id) {
      // Crear nueva ruta
      const newRoute: Route = {
        ...route,
        id: (nextId++).toString(),
        date: new Date().toISOString(),
        isFavorite: route.isFavorite ?? false,
      };
      mockRoutes.push(newRoute);
    } else {
      // Actualizar ruta existente (favorito)
      const index = mockRoutes.findIndex(r => r.id === route.id);
      if (index !== -1) {
        mockRoutes[index] = {
          ...mockRoutes[index]!,
          isFavorite: route.isFavorite ?? mockRoutes[index]!.isFavorite,
        };
      }
    }
  },

  deleteRoute: async (id: string): Promise<void> => {
    await delay(300);
    const index = mockRoutes.findIndex(r => r.id === id);
    if (index === -1) {
      throw new Error('Ruta no encontrada');
    }
    mockRoutes.splice(index, 1);
  },

  toggleFavorite: async (id: string, isFavorite: boolean): Promise<void> => {
    await delay(300);
    const index = mockRoutes.findIndex(r => r.id === id);
    if (index === -1) {
      throw new Error('Ruta no encontrada');
    }
    mockRoutes[index] = {
      ...mockRoutes[index]!,
      isFavorite,
    };
  },

  clearHistory: async (_idUsuario: number): Promise<void> => {
    await delay(400);
    mockRoutes = [];
  }
};
