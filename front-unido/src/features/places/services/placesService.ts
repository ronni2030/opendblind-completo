/**
 * Servicio de Lugares Favoritos - OpenBlind Cliente
 * VERSIÓN MOCK CON DATOS QUEMADOS (Sin backend)
 */

import type { Place, PlaceFormData, PlacesListResponse, PlaceType } from '../types/place.types';

// ============================================
// DATOS QUEMADOS (MOCK DATA)
// ============================================
let mockPlaces: Place[] = [
  {
    id: '1',
    name: 'Mi Casa',
    address: 'Av. 6 de Diciembre N34-345 y Naciones Unidas, Quito',
    description: 'Casa familiar, portón azul',
    type: 'casa',
    latitude: -0.1807,
    longitude: -78.4678,
    userId: '1',
    createdAt: '2024-01-10T08:00:00Z',
    updatedAt: '2024-01-10T08:00:00Z',
  },
  {
    id: '2',
    name: 'Oficina Central',
    address: 'Av. Amazonas N24-155 y Colón, Quito',
    description: 'Edificio Banco Pichincha, piso 5',
    type: 'trabajo',
    latitude: -0.1955,
    longitude: -78.4876,
    userId: '1',
    createdAt: '2024-01-12T09:30:00Z',
    updatedAt: '2024-01-12T09:30:00Z',
  },
  {
    id: '3',
    name: 'Parada Bus Ecovía',
    address: 'Estación Ecovía La Y, Av. 6 de Diciembre',
    description: 'Parada principal, rampa accesible',
    type: 'parada segura',
    latitude: -0.1845,
    longitude: -78.4735,
    userId: '1',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '4',
    name: 'Centro Comercial El Jardín',
    address: 'Av. República del Salvador N34-183 y Moscú',
    description: 'Entrada principal con rampa',
    type: 'destino frecuente',
    latitude: -0.1765,
    longitude: -78.4823,
    userId: '1',
    createdAt: '2024-01-20T14:00:00Z',
    updatedAt: '2024-01-20T14:00:00Z',
  },
  {
    id: '5',
    name: 'Parque La Carolina',
    address: 'Av. Naciones Unidas y Av. República',
    description: 'Entrada norte, cerca del lago',
    type: 'destino frecuente',
    latitude: -0.1698,
    longitude: -78.4856,
    userId: '1',
    createdAt: '2024-02-01T16:30:00Z',
    updatedAt: '2024-02-01T16:30:00Z',
  },
  {
    id: '6',
    name: 'Supermercado Santa María',
    address: 'Av. 6 de Diciembre N33-155',
    description: 'Supermercado del barrio',
    type: 'destino frecuente',
    latitude: -0.1823,
    longitude: -78.4701,
    userId: '1',
    createdAt: '2024-02-10T11:00:00Z',
    updatedAt: '2024-02-10T11:00:00Z',
  },
];

let nextId = 7;

// Simular delay de red
const delay = (ms: number = 400) => new Promise(resolve => setTimeout(resolve, ms));

// ============================================
// SERVICIO MOCK
// ============================================
export const placesService = {
  /**
   * Obtener lugares favoritos de un usuario
   */
  async getByUsuario(_idUsuario: number): Promise<Place[]> {
    await delay(300);
    return [...mockPlaces];
  },

  /**
   * Obtener lugares con paginación
   */
  async getPlaces(
    page = 1,
    limit = 10,
    filters?: { search?: string; type?: string; userId?: number }
  ): Promise<PlacesListResponse> {
    await delay(400);

    let filteredPlaces = [...mockPlaces];

    // Filtrar por búsqueda
    if (filters?.search) {
      const searchLower = filters.search.toLowerCase();
      filteredPlaces = filteredPlaces.filter(
        p =>
          p.name.toLowerCase().includes(searchLower) ||
          p.address.toLowerCase().includes(searchLower) ||
          p.description.toLowerCase().includes(searchLower)
      );
    }

    // Filtrar por tipo
    if (filters?.type) {
      filteredPlaces = filteredPlaces.filter(p => p.type === filters.type);
    }

    // Paginar
    const start = (page - 1) * limit;
    const end = start + limit;
    const paginatedPlaces = filteredPlaces.slice(start, end);

    return {
      places: paginatedPlaces,
      pagination: {
        page,
        limit,
        total: filteredPlaces.length,
        totalPages: Math.ceil(filteredPlaces.length / limit),
      },
    };
  },

  /**
   * Obtener un lugar por ID
   */
  async getPlaceById(id: string): Promise<Place> {
    await delay(200);
    const place = mockPlaces.find(p => p.id === id);
    if (!place) {
      throw new Error('Lugar no encontrado');
    }
    return { ...place };
  },

  /**
   * Crear nuevo lugar favorito
   */
  async createPlace(data: PlaceFormData & { userId: string }): Promise<Place> {
    await delay(500);

    const newPlace: Place = {
      id: (nextId++).toString(),
      name: data.name,
      address: data.address,
      description: data.description,
      type: data.type,
      latitude: data.latitude,
      longitude: data.longitude,
      userId: data.userId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    mockPlaces.push(newPlace);
    return { ...newPlace };
  },

  /**
   * Actualizar lugar favorito
   */
  async updatePlace(id: string, data: Partial<PlaceFormData>): Promise<Place> {
    await delay(400);

    const index = mockPlaces.findIndex(p => p.id === id);
    if (index === -1) {
      throw new Error('Lugar no encontrado');
    }

    const placeActual = mockPlaces[index]!;
    mockPlaces[index] = {
      ...placeActual,
      name: data.name ?? placeActual.name,
      address: data.address ?? placeActual.address,
      description: data.description ?? placeActual.description,
      type: data.type ?? placeActual.type,
      latitude: data.latitude ?? placeActual.latitude,
      longitude: data.longitude ?? placeActual.longitude,
      updatedAt: new Date().toISOString(),
    };

    return { ...mockPlaces[index] };
  },

  /**
   * Eliminar lugar favorito
   */
  async deletePlace(id: string): Promise<void> {
    await delay(300);
    const index = mockPlaces.findIndex(p => p.id === id);
    if (index === -1) {
      throw new Error('Lugar no encontrado');
    }
    mockPlaces.splice(index, 1);
  },

  /**
   * Obtener lugares por tipo
   */
  async getPlacesByType(type: string, _userId?: number): Promise<Place[]> {
    await delay(300);
    return mockPlaces.filter(p => p.type === type);
  },

  /**
   * Obtener lugares cercanos (cálculo simple de distancia)
   */
  async getNearbyPlaces(
    latitude: number,
    longitude: number,
    radius = 1000
  ): Promise<Place[]> {
    await delay(400);

    // Fórmula simple de distancia (Haversine simplificada)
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

    return mockPlaces.filter(place => {
      const distancia = calcularDistancia(latitude, longitude, place.latitude, place.longitude);
      return distancia <= radius;
    });
  },
};
