/**
 * Servicio de Contactos de Emergencia - OpenBlind Cliente
 * VERSIÓN MOCK CON DATOS QUEMADOS (Sin backend)
 */

import type { ContactoEmergencia } from '../types';

// ============================================
// DATOS QUEMADOS (MOCK DATA)
// ============================================
let mockContactos: ContactoEmergencia[] = [
  {
    id: '1',
    nombre: 'María',
    apellido: 'González',
    telefono: '0991234567',
    parentesco: 'Mamá'
  },
  {
    id: '2',
    nombre: 'Pedro',
    apellido: 'González',
    telefono: '0987654321',
    parentesco: 'Papá'
  },
  {
    id: '3',
    nombre: 'Ana',
    apellido: 'González',
    telefono: '0998765432',
    parentesco: 'Hermana'
  },
  {
    id: '4',
    nombre: 'Dr. Carlos',
    apellido: 'Ramírez',
    telefono: '0991111111',
    parentesco: 'Médico de cabecera'
  },
  {
    id: '5',
    nombre: 'Luis',
    apellido: 'Torres',
    telefono: '0992222222',
    parentesco: 'Mejor amigo'
  }
];

let nextId = 6;

// Simular delay de red para realismo
const delay = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms));

// ============================================
// SERVICIO MOCK
// ============================================
export const contactsService = {
  /**
   * Obtener contactos de emergencia de un usuario
   */
  async getByUsuario(_idUsuario: number): Promise<ContactoEmergencia[]> {
    await delay(300);
    // Retornar todos los contactos (sin filtrar por usuario en mock)
    return [...mockContactos];
  },

  /**
   * Obtener un contacto por ID
   */
  async getById(id: number): Promise<ContactoEmergencia> {
    await delay(200);
    const contacto = mockContactos.find(c => c.id === id.toString());
    if (!contacto) {
      throw new Error('Contacto no encontrado');
    }
    return { ...contacto };
  },

  /**
   * Crear nuevo contacto de emergencia
   */
  async create(data: Omit<ContactoEmergencia, 'id'> & { idUsuario: number }): Promise<ContactoEmergencia> {
    await delay(400);

    const nuevoContacto: ContactoEmergencia = {
      id: (nextId++).toString(),
      nombre: data.nombre,
      apellido: data.apellido,
      telefono: data.telefono,
      parentesco: data.parentesco,
    };

    mockContactos.push(nuevoContacto);
    return { ...nuevoContacto };
  },

  /**
   * Actualizar contacto existente
   */
  async update(
    id: number,
    data: Partial<Omit<ContactoEmergencia, 'id'>>
  ): Promise<ContactoEmergencia> {
    await delay(300);

    const index = mockContactos.findIndex(c => c.id === id.toString());
    if (index === -1) {
      throw new Error('Contacto no encontrado');
    }

    const contactoActual = mockContactos[index]!;
    mockContactos[index] = {
      id: contactoActual.id,
      nombre: data.nombre ?? contactoActual.nombre,
      apellido: data.apellido ?? contactoActual.apellido,
      telefono: data.telefono ?? contactoActual.telefono,
      parentesco: data.parentesco ?? contactoActual.parentesco,
    };

    return { ...mockContactos[index] };
  },

  /**
   * Eliminar contacto (borrado físico)
   */
  async delete(id: number): Promise<void> {
    await delay(300);
    const index = mockContactos.findIndex(c => c.id === id.toString());
    if (index === -1) {
      throw new Error('Contacto no encontrado');
    }
    mockContactos.splice(index, 1);
  },
};
