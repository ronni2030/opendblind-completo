//exporta todo lo relacionado a el historial de rutas

export interface Route {
  id: string;
  origin: string;
  destination: string;
  origin_lat?: number;
  origin_lng?: number;
  destination_lat: number;
  destination_lng: number;
  date: string;
  distance: string;
  duration: string;
  isFavorite: boolean;
}

