import axios from 'axios';
import type {
  Mensaje,
  CreateMensajeRequest,
  UpdateMensajeRequest,
} from '../../shared/types/message.types';
import type { ApiResponse } from '../../shared/types/api.types';

// Cliente API base
const API_BASE_URL = (import.meta as any).env?.VITE_API_BASE_URL || 'http://localhost:8888';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Endpoints para mensajes
const MENSAJES_ENDPOINTS = {
  lista: '/api/mensajes',
  obtener: (id: number) => `/api/mensajes/${id}`,
  tipo: (tipoId: number) => `/api/mensajes/tipo/${tipoId}`,
  urgentes: '/api/mensajes/urgentes',
  crear: '/api/mensajes',
  visto: (id: number) => `/api/mensajes/${id}/visto`,
  leido: (id: number) => `/api/mensajes/${id}/leido`,
  actualizar: (id: number) => `/api/mensajes/${id}`,
  eliminar: (id: number) => `/api/mensajes/${id}`,
} as const;

export const mensajesService = {
  /**
   * Obtener todos los mensajes
   */
  async getAll(): Promise<Mensaje[]> {
    const response = await apiClient.get<ApiResponse<Mensaje[]>>(
      MENSAJES_ENDPOINTS.lista
    );
    return response.data.data;
  },

  /**
   * Obtener mensaje por ID
   */
  async getById(id: number): Promise<Mensaje> {
    const response = await apiClient.get<ApiResponse<Mensaje>>(
      MENSAJES_ENDPOINTS.obtener(id)
    );
    return response.data.data;
  },

  /**
   * Obtener mensajes por tipo
   */
  async getByType(tipoId: number): Promise<Mensaje[]> {
    const response = await apiClient.get<ApiResponse<Mensaje[]>>(
      MENSAJES_ENDPOINTS.tipo(tipoId)
    );
    return response.data.data;
  },

  /**
   * Obtener mensajes urgentes
   */
  async getUrgent(): Promise<Mensaje[]> {
    const response = await apiClient.get<ApiResponse<Mensaje[]>>(
      MENSAJES_ENDPOINTS.urgentes
    );
    return response.data.data;
  },

  /**
   * Crear mensaje
   */
  async create(data: CreateMensajeRequest): Promise<Mensaje> {
    const response = await apiClient.post<ApiResponse<Mensaje>>(
      MENSAJES_ENDPOINTS.crear,
      data
    );
    return response.data.data;
  },

  /**
   * Marcar mensaje como visto
   */
  async markAsViewed(id: number): Promise<void> {
    await apiClient.post(MENSAJES_ENDPOINTS.visto(id));
  },

  /**
   * Marcar mensaje como leído
   */
  async markAsRead(id: number): Promise<void> {
    await apiClient.post(MENSAJES_ENDPOINTS.leido(id));
  },

  /**
   * Actualizar mensaje
   */
  async update(id: number, data: UpdateMensajeRequest): Promise<Mensaje> {
    const response = await apiClient.put<ApiResponse<Mensaje>>(
      MENSAJES_ENDPOINTS.actualizar(id),
      data
    );
    return response.data.data;
  },

  /**
   * Eliminar mensaje
   */
  async delete(id: number): Promise<void> {
    await apiClient.delete(MENSAJES_ENDPOINTS.eliminar(id));
  },
};