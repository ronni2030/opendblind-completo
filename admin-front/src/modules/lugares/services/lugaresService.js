/**
 * Servicio de Gestión de Lugares y Zonas
 */

// Función helper para simular delay de red
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Datos mock de lugares favoritos
let mockLugares = [
  { idLugarFavorito: 1, nombre: 'Hospital General', direccion: 'Av. Reforma 123', tipo: 'salud', latitud: 19.4326, longitud: -99.1332 },
  { idLugarFavorito: 2, nombre: 'Parque Central', direccion: 'Calle Principal 45', tipo: 'recreacion', latitud: 19.4340, longitud: -99.1350 },
  { idLugarFavorito: 3, nombre: 'Mercado Municipal', direccion: 'Av. Juárez 78', tipo: 'comercio', latitud: 19.4360, longitud: -99.1370 },
  { idLugarFavorito: 4, nombre: 'Biblioteca Pública', direccion: 'Calle Hidalgo 234', tipo: 'educacion', latitud: 19.4380, longitud: -99.1390 },
  { idLugarFavorito: 5, nombre: 'Centro Comercial Plaza', direccion: 'Blvd. Independencia 567', tipo: 'comercio', latitud: 19.4400, longitud: -99.1410 },
  { idLugarFavorito: 6, nombre: 'Estación de Bomberos', direccion: 'Av. Libertad 89', tipo: 'emergencia', latitud: 19.4420, longitud: -99.1430 },
  { idLugarFavorito: 7, nombre: 'Centro Deportivo', direccion: 'Calle Morelos 156', tipo: 'recreacion', latitud: 19.4440, longitud: -99.1450 },
  { idLugarFavorito: 8, nombre: 'Farmacia del Ahorro', direccion: 'Av. Universidad 345', tipo: 'salud', latitud: 19.4460, longitud: -99.1470 },
  { idLugarFavorito: 9, nombre: 'Terminal de Autobuses', direccion: 'Carretera Norte Km 5', tipo: 'transporte', latitud: 19.4480, longitud: -99.1490 },
  { idLugarFavorito: 10, nombre: 'Oficinas Municipales', direccion: 'Plaza de la Constitución 1', tipo: 'gobierno', latitud: 19.4500, longitud: -99.1510 },
  { idLugarFavorito: 11, nombre: 'Clínica Santa María', direccion: 'Av. Insurgentes 678', tipo: 'salud', latitud: 19.4520, longitud: -99.1530 },
  { idLugarFavorito: 12, nombre: 'Restaurante El Buen Sabor', direccion: 'Calle Allende 234', tipo: 'restaurante', latitud: 19.4540, longitud: -99.1550 }
];

// Datos mock de zonas seguras
let mockZonasSeguras = [
  { idZonaSegura: 1, nombre: 'Centro Histórico', descripcion: 'Zona peatonal protegida', latitud: 19.4326, longitud: -99.1332, radio: 500, activa: true },
  { idZonaSegura: 2, nombre: 'Parque Industrial Norte', descripcion: 'Área con alta vigilancia', latitud: 19.4550, longitud: -99.1400, radio: 800, activa: true },
  { idZonaSegura: 3, nombre: 'Zona Escolar', descripcion: 'Perímetro de escuelas', latitud: 19.4280, longitud: -99.1420, radio: 300, activa: true },
  { idZonaSegura: 4, nombre: 'Distrito Comercial', descripcion: 'Zona de negocios con seguridad', latitud: 19.4400, longitud: -99.1500, radio: 600, activa: true },
  { idZonaSegura: 5, nombre: 'Corredor Recreativo', descripcion: 'Ruta para ciclistas y peatones', latitud: 19.4350, longitud: -99.1380, radio: 400, activa: true },
  { idZonaSegura: 6, nombre: 'Plaza Central', descripcion: 'Zona pública monitoreada', latitud: 19.4320, longitud: -99.1450, radio: 250, activa: false },
  { idZonaSegura: 7, nombre: 'Campus Universitario', descripcion: 'Instalaciones educativas', latitud: 19.4480, longitud: -99.1520, radio: 700, activa: true },
  { idZonaSegura: 8, nombre: 'Barrio Residencial Sur', descripcion: 'Zona habitacional vigilada', latitud: 19.4250, longitud: -99.1350, radio: 550, activa: true }
];

let nextLugarId = 13;
let nextZonaId = 9;

const lugaresService = {
  // LUGARES FAVORITOS
  async getLugares() {
    await delay(300);
    return {
      success: true,
      data: mockLugares
    };
  },

  async createLugar(data) {
    await delay(300);
    const nuevoLugar = {
      idLugarFavorito: nextLugarId++,
      ...data
    };
    mockLugares.push(nuevoLugar);
    return {
      success: true,
      data: nuevoLugar
    };
  },

  async updateLugar(id, data) {
    await delay(300);
    const index = mockLugares.findIndex(l => l.idLugarFavorito === parseInt(id));
    if (index === -1) {
      return {
        success: false,
        error: 'Lugar no encontrado'
      };
    }
    mockLugares[index] = {
      ...mockLugares[index],
      ...data,
      idLugarFavorito: mockLugares[index].idLugarFavorito
    };
    return {
      success: true,
      data: mockLugares[index]
    };
  },

  async deleteLugar(id) {
    await delay(300);
    const index = mockLugares.findIndex(l => l.idLugarFavorito === parseInt(id));
    if (index === -1) {
      return {
        success: false,
        error: 'Lugar no encontrado'
      };
    }
    mockLugares.splice(index, 1);
    return {
      success: true,
      message: 'Lugar eliminado correctamente'
    };
  },

  // ZONAS SEGURAS
  async getZonasSeguras() {
    await delay(300);
    return {
      success: true,
      data: mockZonasSeguras
    };
  },

  async createZona(data) {
    await delay(300);
    const nuevaZona = {
      idZonaSegura: nextZonaId++,
      ...data,
      activa: data.activa !== undefined ? data.activa : true
    };
    mockZonasSeguras.push(nuevaZona);
    return {
      success: true,
      data: nuevaZona
    };
  },

  async updateZona(id, data) {
    await delay(300);
    const index = mockZonasSeguras.findIndex(z => z.idZonaSegura === parseInt(id));
    if (index === -1) {
      return {
        success: false,
        error: 'Zona no encontrada'
      };
    }
    mockZonasSeguras[index] = {
      ...mockZonasSeguras[index],
      ...data,
      idZonaSegura: mockZonasSeguras[index].idZonaSegura
    };
    return {
      success: true,
      data: mockZonasSeguras[index]
    };
  },

  async deleteZona(id) {
    await delay(300);
    const index = mockZonasSeguras.findIndex(z => z.idZonaSegura === parseInt(id));
    if (index === -1) {
      return {
        success: false,
        error: 'Zona no encontrada'
      };
    }
    mockZonasSeguras.splice(index, 1);
    return {
      success: true,
      message: 'Zona eliminada correctamente'
    };
  }
};

export default lugaresService;

export const {
  getLugares,
  createLugar,
  updateLugar,
  deleteLugar,
  getZonasSeguras,
  createZona,
  updateZona,
  deleteZona
} = lugaresService;
