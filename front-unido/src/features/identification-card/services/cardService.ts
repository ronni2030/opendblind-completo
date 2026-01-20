/**
 * Servicio de Tarjeta Médica - OpenBlind Cliente
 * VERSIÓN MOCK CON DATOS QUEMADOS (Sin backend)
 */

import type { IdentificationCard } from '../types/card.types';

// ============================================
// DATOS QUEMADOS (MOCK DATA)
// ============================================
let mockCards: Map<number, IdentificationCard> = new Map([
  [1, {
    id: 1,
    nombreCompleto: 'Juan Carlos Pérez González',
    cedula: '1712345678',
    tipoSangre: 'O+',
    alergias: 'Penicilina, Mariscos',
    medicamentos: 'Metformina 850mg (2 veces al día)',
    condicionesMedicas: 'Diabetes tipo 2, Hipertensión arterial controlada',
    contactoEmergencia: 'María González (Madre)',
    telefonoEmergencia: '0991234567',
  }]
]);

let nextId = 2;

// Simular delay de red para realismo
const delay = (ms: number = 400) => new Promise(resolve => setTimeout(resolve, ms));

// ============================================
// SERVICIO MOCK
// ============================================
export const cardService = {
  /**
   * Obtener tarjeta médica por usuario
   */
  getCard: async (idUsuario: number): Promise<IdentificationCard | null> => {
    await delay(300);
    const card = mockCards.get(idUsuario);
    return card ? { ...card } : null;
  },

  /**
   * Crear o actualizar tarjeta médica
   */
  saveCard: async (card: IdentificationCard, idUsuario: number): Promise<void> => {
    await delay(500);

    if (card.id && card.id > 0) {
      // Actualizar tarjeta existente
      mockCards.set(idUsuario, {
        ...card,
        id: card.id,
      });
    } else {
      // Crear nueva tarjeta
      const newCard: IdentificationCard = {
        ...card,
        id: nextId++,
      };
      mockCards.set(idUsuario, newCard);
    }
  },

  /**
   * Desactivar tarjeta médica
   */
  revokeCard: async (id: number): Promise<void> => {
    await delay(300);

    // Buscar y eliminar la tarjeta por ID
    for (const [userId, card] of mockCards.entries()) {
      if (card.id === id) {
        mockCards.delete(userId);
        return;
      }
    }

    throw new Error('Tarjeta no encontrada');
  }
};
