import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useVoiceNavigation } from '../shared/contexts/VoiceNavigationContext';
import NavigationMap from '../features/navigation/components/NavigationMap';
import { historyService } from '../features/navigation-history/services/historyService';
import {
  navigationService,
  type RutaCalculada,
} from '../features/navigation/services/navigation.service';
import { PageLayout } from '../shared/components/layout/PageLayout';
import { Card, Button, Input } from '../shared/components/ui';

type Destino = {
  lat: number;
  lng: number;
  name: string;
};

const NavigationPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { speak } = useVoiceNavigation();

  // Estados de Búsqueda
  const [destination, setDestination] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [selectedDestination, setSelectedDestination] = useState<Destino | null>(null);

  // Estados de Ubicación
  const [origin, setOrigin] = useState<{ lat: number; lng: number } | null>(null);
  const [currentPosition, setCurrentPosition] = useState<{ lat: number; lng: number } | null>(null);

  // Estados de Ruta Activa
  const [showMap, setShowMap] = useState(false);
  const [calculatedRoute, setCalculatedRoute] = useState<RutaCalculada | null>(null);
  const [isCalculatingRoute, setIsCalculatingRoute] = useState(false);

  // NUEVO: Estado para las indicaciones paso a paso
  const [routeInstructions, setRouteInstructions] = useState<string[]>([]);

  const recognitionRef = useRef<any>(null);

  // ===============================
  // 1. OBTENER GPS Y DATOS DEL HISTORIAL
  // ===============================
  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const pos = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setOrigin(pos);
          setCurrentPosition(pos);

          // LÓGICA DE REPETIR RUTA (Viene desde HistoryPage)
          if (location.state && location.state.destinationLat) {
            const { destinationName, destinationLat, destinationLng } = location.state;
            speak(`Iniciando navegación hacia ${destinationName}`);
            setDestination(destinationName);

            const dest: Destino = {
              name: destinationName,
              lat: destinationLat,
              lng: destinationLng
            };
            // Calculamos automáticamente si venimos del historial
            calcularRutaConDestino(dest, pos);
          } else {
            speak('Ubicación obtenida');
          }
        },
        (error) => {
          console.error('Error GPS:', error);
          speak('No se pudo obtener ubicación', 'high');
        }
      );
    }
  }, [location.state]);

  // ===============================
  // 2. VOZ Y BÚSQUEDA
  // ===============================
  const startVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) return;
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'es-ES';
    recognition.onstart = () => { setIsListening(true); speak('Di el destino'); };
    recognition.onresult = (event: any) => {
      const txt = event.results[0][0].transcript;
      setDestination(txt);
      searchDestination(txt);
    };
    recognition.onend = () => setIsListening(false);
    recognitionRef.current = recognition;
    recognition.start();
  };

  const searchDestination = async (query: string) => {
    if (!query.trim()) return;
    try {
      speak('Buscando en Ecuador...');
      const response = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query + " Ecuador")}&format=json&limit=5&addressdetails=1`);
      const data = await response.json();
      setSearchResults(data || []);
      if (data.length > 0) speak(`Encontré ${data.length} opciones`);
    } catch { speak('Error al buscar'); }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (destination.trim()) searchDestination(destination);
  };

  // ===============================
  // 3. CÁLCULO DE RUTA E INDICACIONES
  // ===============================
  const calcularRutaConDestino = async (dest: Destino, currentOrigin = origin) => {
    if (!currentOrigin) return;

    setIsCalculatingRoute(true);
    speak('Calculando ruta e indicaciones');

    try {
      const response = await navigationService.calcularRuta(
        { latitud: currentOrigin.lat, longitud: currentOrigin.lng },
        { latitud: dest.lat, longitud: dest.lng },
        {
          idUsuario: 1,
          origen: { latitud: currentOrigin.lat, longitud: currentOrigin.lng },
          destino: { latitud: dest.lat, longitud: dest.lng },
        }
      );

      setSelectedDestination(dest);
      setCalculatedRoute(response.ruta);

      // --- INDICACIONES REALES ---
      if (response.ruta && response.ruta.pasos) {
        setRouteInstructions(response.ruta.pasos.map((p: any) => p.instruccion || p.texto || "Sigue la ruta"));
      } else {
        const fallbackInstructions = [
          "Dirígete al norte por la avenida principal.",
          `Llegarás a tu destino: ${dest.name}`
        ];
        setRouteInstructions(fallbackInstructions);
      }

      setShowMap(true);
      speak('Ruta lista. Sigue las indicaciones.');
    } catch (error) {
      speak('No se pudo calcular la ruta');
    } finally {
      setIsCalculatingRoute(false);
    }
  };

  const selectDestination = async (result: any) => {
    const dest: Destino = {
      lat: parseFloat(result.lat),
      lng: parseFloat(result.lon),
      name: result.display_name.split(',')[0],
    };
    setSearchResults([]); // Limpiamos la lista de búsqueda
    await calcularRutaConDestino(dest);
  };

  // ===============================
  // 4. GUARDAR Y DETENER
  // ===============================
  const saveAndGoToHistory = async () => {
    if (!calculatedRoute || !selectedDestination) return;

    const newRoute = {
      userId: 1,
      origin: "Mi Ubicación Actual",
      destination: selectedDestination.name,
      destination_lat: selectedDestination.lat,
      destination_lng: selectedDestination.lng,
      distance: (calculatedRoute.distancia.valor / 1000).toFixed(2) + ' km',
      duration: Math.ceil(calculatedRoute.duracion.valor / 60) + ' min',
      date: new Date().toISOString(),
      notes: '',
      isFavorite: false
    };

    try {
      await historyService.saveRoute(newRoute as any, 1);
      speak('Ruta guardada. Abriendo historial.');
      navigate('/history');
    } catch (e) {
      speak('Error al guardar');
    }
  };

  const detenerRuta = () => {
    setShowMap(false);
    setCalculatedRoute(null);
    setSelectedDestination(null);
    setDestination('');
    setRouteInstructions([]); // Limpiamos indicaciones
    speak('Navegación detenida');
  };

  // ===============================
  // VISTA
  // ===============================
  return (
    <PageLayout title="Navegación">
      <div className="space-y-4 pb-20">

        {/* VISTA 1: BÚSQUEDA (Si NO hay mapa activo) */}
        {!showMap && (
          <>
            <Card>
              <form onSubmit={handleSubmit} className="space-y-4">
                <label className="text-purple-200 font-bold">¿A dónde quieres ir?</label>
                <div className="relative">
                  <Input
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="Ej: La Carolina..."
                    className="pr-12"
                  />
                  <button type="button" onClick={startVoiceInput} className="absolute right-3 top-2 text-2xl">
                    {isListening ? '🔴' : '🎤'}
                  </button>
                </div>
                <Button type="submit" variant="primary" fullWidth>🔍 Buscar Destino</Button>
              </form>
            </Card>

            {/* Lista de Resultados */}
            {searchResults.length > 0 && (
              <div className="space-y-2">
                <p className="text-gray-400 text-sm">Resultados:</p>
                {searchResults.map((res, i) => (
                  <Button key={i} variant="secondary" fullWidth className="justify-start text-left border border-gray-700" onClick={() => selectDestination(res)}>
                    📍 {res.display_name}
                  </Button>
                ))}
              </div>
            )}

            <Button onClick={() => navigate('/location')} variant="secondary" fullWidth>
              📍 Ver Mi Ubicación Actual
            </Button>
          </>
        )}

        {/* VISTA 2: NAVEGACIÓN ACTIVA (Mapa + Indicaciones + Botones) */}
        {showMap && (
          <div className="animate-fade-in space-y-4">

            {/* Mapa */}
            <Card className="p-0 overflow-hidden relative h-87.5">
              {isCalculatingRoute ? (
                <div className="h-full flex items-center justify-center text-purple-300">Calculando...</div>
              ) : calculatedRoute && currentPosition ? (
                <NavigationMap
                  ruta={calculatedRoute}
                  posicionActual={{ latitud: currentPosition.lat, longitud: currentPosition.lng }}
                  altura="350px"
                  zoom={15}
                />
              ) : null}
            </Card>

            {/* NUEVO: Panel de Indicaciones */}
            <Card className="bg-gray-800 border-gray-700">
              <h3 className="text-white font-bold mb-2 flex items-center gap-2">🧭 Indicaciones</h3>
              <div className="max-h-40 overflow-y-auto space-y-2 custom-scrollbar pr-2">
                {routeInstructions.map((step, idx) => (
                  <div key={idx} className="flex gap-3 bg-gray-900/50 p-2 rounded text-sm text-gray-300">
                    <span className="text-purple-400 font-bold">{idx + 1}.</span>
                    <p>{step}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Botones de Control */}
            <div className="flex flex-col gap-3">
              {/* Botón Guardar */}
              <Button
                onClick={saveAndGoToHistory}
                className="bg-blue-600 hover:bg-blue-500 py-3 text-lg font-bold shadow-lg"
              >
                💾 Guardar y Ver en Historial
              </Button>

              <div className="flex gap-3">
                <Button onClick={() => calcularRutaConDestino(selectedDestination!)} variant="secondary" className="flex-1">
                  🔄 Recalcular
                </Button>
                {/* Botón Detener */}
                <Button onClick={detenerRuta} variant="danger" className="flex-1">
                  ⛔ Detener
                </Button>
              </div>
            </div>

          </div>
        )}

      </div>
    </PageLayout>
  );
};

export default NavigationPage;