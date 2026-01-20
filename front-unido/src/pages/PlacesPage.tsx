import React, { useState, useEffect, useCallback } from 'react';
import { useVoiceNavigation } from '../shared/contexts/VoiceNavigationContext';
import { useSpeechRecognition } from '../shared/hooks/useSpeechRecognition';
import { placesService } from '../features/places/services/placesService';
import type { Place } from '../features/places/types/place.types';
import { PageLayout } from '../shared/components/layout/PageLayout';
import { Card, Button, Input } from '../shared/components/ui';

const typeLabels: Record<string, string> = {
  casa: '🏠 Casa',
  trabajo: '💼 Trabajo',
  'parada segura': '🚏 Parada Segura',
  'destino frecuente': '⭐ Frecuente',
  otro: '📍 Otro',
};

const PlacesPage: React.FC = () => {
  const { speak, captureVoiceValue } = useVoiceNavigation();
  const { registerCommands } = useSpeechRecognition();
  const [userId] = useState('1'); // En producción vendría del Auth
  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);

  // Estados del Formulario
  const [showForm, setShowForm] = useState(false);
  const [editingPlace, setEditingPlace] = useState<Place | null>(null);

  // Estado de carga del GPS (visual)
  const [gpsStatus, setGpsStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const initialForm = {
    name: '',
    address: '',
    description: '',
    type: 'destino frecuente' as const,
    latitude: 0,
    longitude: 0,
  };

  const [formData, setFormData] = useState(initialForm);

  const loadPlaces = useCallback(async () => {
    try {
      setLoading(true);
      const data = await placesService.getByUsuario(parseInt(userId));
      setPlaces(data || []);
    } catch (error) {
      console.error(error);
      speak('Error al cargar tus lugares');
    } finally {
      setLoading(false);
    }
  }, [userId, speak]);

  useEffect(() => {
    loadPlaces();
  }, [loadPlaces]);

  // ==========================================
  // 1. FUNCIÓN GPS (Optimizada)
  // ==========================================
  const handleGetLocation = useCallback(() => {
    if (!navigator.geolocation) {
      speak('Tu dispositivo no tiene GPS.');
      setGpsStatus('error');
      return;
    }

    setGpsStatus('loading');
    speak('Obteniendo ubicación satelital...');

    const options = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0
    };

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setFormData(prev => ({ ...prev, latitude, longitude }));

        try {
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
          const data = await res.json();
          if (data.display_name) {
            setFormData(prev => ({ ...prev, address: data.display_name }));
            speak('Dirección detectada correctamente.');
          }
        } catch (e) {
          speak('Coordenadas guardadas.');
        }
        setGpsStatus('success');
      },
      (error) => {
        console.error("GPS Error:", error);
        speak('Error de GPS. Por favor escribe la dirección manualmente.');
        setGpsStatus('error');
      },
      options
    );
  }, [speak]);

  // ==========================================
  // 2. FUNCIÓN GUARDAR
  // ==========================================
  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    if (!formData.name.trim()) {
      speak('El nombre es obligatorio.');
      return;
    }

    const placeToSave: any = {
      id: editingPlace ? editingPlace.id : Date.now().toString(),
      userId: userId,
      name: formData.name,
      address: formData.address || 'Dirección manual',
      description: formData.description || '',
      type: formData.type,
      latitude: formData.latitude || 0,
      longitude: formData.longitude || 0,
    };

    try {
      if (editingPlace) {
        await placesService.updatePlace(placeToSave.id, placeToSave);
        speak('Lugar actualizado correctamente');
      } else {
        await placesService.createPlace(placeToSave);
        speak('Lugar guardado exitosamente');
      }
      setShowForm(false);
      setEditingPlace(null);
      setFormData(initialForm);
      loadPlaces();
    } catch (error) {
      console.error(error);
      speak('Error al guardar el lugar');
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('¿Eliminar lugar?')) {
      try {
        await placesService.deletePlace(id);
        speak('Lugar eliminado correctamente');
        loadPlaces();
      } catch (e) {
        console.error(e);
        speak('Error al eliminar el lugar');
      }
    }
  };

  const handleEdit = (place: Place) => {
    setEditingPlace(place);
    setFormData({
      name: place.name,
      address: place.address,
      description: place.description || '',
      type: place.type as any,
      latitude: place.latitude,
      longitude: place.longitude,
    });
    setGpsStatus('idle');
    setShowForm(true);
    speak(`Editando ${place.name}`);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingPlace(null);
    setFormData(initialForm);
    setGpsStatus('idle');
    speak('Acción cancelada');
  };

  // ==========================================
  // 3. CONTROL POR VOZ MÁGICO
  // ==========================================
  const fillPlaceByVoice = async () => {
    setShowForm(true);
    speak('Iniciando guardado de lugar por voz. Dime el nombre del sitio.', 'high');

    try {
      const name = await captureVoiceValue('¿Cómo quieres llamar a este lugar?');
      setFormData(prev => ({ ...prev, name }));
      speak(`Nombre capturado: ${name}`);

      speak('¿Quieres que use tu ubicación actual o me dices la dirección? Di GPS o Di dirección.');
      // Aquí se podría extender para capturar "GPS" o "Dirección"
      // Por defecto intentaremos GPS para facilitar
      handleGetLocation();

      speak('Guardando lugar automáticamente...');
      // En una versión más pro, esperaríamos confirmación
      setTimeout(() => handleSubmit(), 3000);
    } catch (error) {
      speak('Error capturando datos.');
    }
  };

  useEffect(() => {
    const commands = [
      {
        command: 'Nuevo lugar por voz',
        name: 'Nuevo lugar por voz',
        keywords: ['nuevo lugar', 'crear lugar', 'guardar sitio'],
        action: () => fillPlaceByVoice(),
      },
      {
        command: 'Cancelar',
        name: 'Cancelar',
        keywords: ['cancelar', 'volver', 'atrás'],
        action: () => handleCancel(),
      }
    ];
    registerCommands(commands);
  }, [registerCommands, fillPlaceByVoice, handleCancel]);


  return (
    <PageLayout title="Mis Lugares">
      <div className="space-y-6 pb-24">

        {/* BOTÓN NUEVO (Solo si no hay formulario) */}
        {!showForm && (
          <Button
            onClick={() => { setShowForm(true); setGpsStatus('idle'); setFormData(initialForm); }}
            className="w-full py-4 bg-green-600 font-bold text-lg shadow-lg animate-slide-up"
          >
            ➕ Nuevo Lugar
          </Button>
        )}

        {/* MODAL FORMULARIO */}
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
            <Card className="w-full max-w-lg bg-gray-900 border-2 border-purple-500/50 overflow-y-auto max-h-[90vh]">

              {/* Header Modal */}
              <div className="flex justify-between mb-4 border-b border-gray-700 pb-2">
                <h2 className="text-xl font-bold text-white">
                  {editingPlace ? '✏️ Editar' : '📍 Crear Lugar'}
                </h2>
                <button onClick={handleCancel} className="text-2xl text-gray-400">✕</button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">

                {/* --- MÓDULO GPS --- */}
                <div className={`p-3 rounded-xl border transition-colors ${gpsStatus === 'error' ? 'bg-red-900/20 border-red-500/50' :
                  gpsStatus === 'success' ? 'bg-green-900/20 border-green-500/50' :
                    'bg-blue-900/20 border-blue-500/30'
                  }`}>
                  <Button
                    type="button"
                    onClick={handleGetLocation}
                    disabled={gpsStatus === 'loading'}
                    className={`w-full py-3 text-base font-bold flex items-center justify-center gap-2 ${gpsStatus === 'loading' ? 'bg-gray-600' :
                      gpsStatus === 'success' ? 'bg-green-600' : 'bg-blue-600'
                      }`}
                  >
                    {gpsStatus === 'loading' && '🛰️ Buscando...'}
                    {gpsStatus === 'idle' && '📍 Usar GPS (Detectar Dirección)'}
                    {gpsStatus === 'success' && '✅ Ubicación Actualizada'}
                    {gpsStatus === 'error' && '⚠️ Reintentar GPS'}
                  </Button>

                  {gpsStatus === 'error' && (
                    <p className="text-red-300 text-xs text-center mt-2 font-bold">
                      El GPS falló. Por favor escribe la dirección abajo.
                    </p>
                  )}
                </div>

                {/* --- CAMPOS --- */}
                <Input
                  label="Nombre (Ej: Casa, Trabajo)"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />

                <div>
                  <label className="block text-sm font-bold text-gray-200 mb-1">Dirección</label>
                  <textarea
                    className="w-full p-3 bg-gray-800 rounded-lg text-white border border-gray-600 text-sm h-20 focus:ring-2 focus:ring-purple-500 outline-none"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="La dirección aparecerá aquí o escríbela tú mismo..."
                  />
                </div>

                {/* Coordenadas (Info visual) */}
                <div className="flex justify-between px-1">
                  <span className="text-[10px] text-gray-500">Lat: {formData.latitude.toFixed(5)}</span>
                  <span className="text-[10px] text-gray-500">Lng: {formData.longitude.toFixed(5)}</span>
                </div>

                <div>
                  <label className="text-sm font-bold text-purple-200">Icono</label>
                  <div className="grid grid-cols-2 gap-2 mt-1">
                    {Object.entries(typeLabels).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setFormData({ ...formData, type: key as any })}
                        className={`p-2 rounded-lg text-xs font-bold border transition-all ${formData.type === key
                          ? 'bg-purple-600 border-purple-400 text-white scale-105 shadow'
                          : 'bg-gray-800 border-gray-600 text-gray-400'
                          }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* --- BOTONES ACCIÓN --- */}
                <div className="flex gap-3 pt-4 border-t border-gray-700 mt-2">
                  <Button type="button" onClick={handleCancel} variant="danger" className="flex-1">
                    Cancelar
                  </Button>
                  <Button
                    type="submit"
                    variant="success"
                    className="flex-1 font-bold py-3 text-lg shadow-lg shadow-green-900/20"
                  >
                    {editingPlace ? '💾 Actualizar' : '💾 Crear Lugar'}
                  </Button>
                </div>

              </form>
            </Card>
          </div>
        )}

        {/* --- LISTA DE LUGARES --- */}
        <div className="grid gap-4">
          {places.map((place) => (
            <Card key={place.id} className="flex justify-between items-center group hover:border-purple-500/50 animate-slide-up">
              <div className="flex-1 min-w-0 pr-2">
                <h3 className="font-bold text-lg text-white truncate">{place.name}</h3>
                <p className="text-sm text-gray-300 line-clamp-2">{place.address}</p>
                <div className="flex gap-2 mt-1">
                  <span className="text-[10px] bg-purple-900/50 text-purple-200 px-2 rounded inline-block border border-purple-500/20">
                    {typeLabels[place.type]}
                  </span>
                  {place.latitude !== 0 && (
                    <span className="text-[10px] bg-blue-900/40 text-blue-200 px-2 rounded inline-block border border-blue-500/20">
                      GPS
                    </span>
                  )}
                </div>
              </div>
              <div className="flex flex-col gap-3 shrink-0">
                <button onClick={() => handleEdit(place)} className="p-2 bg-gray-800 border border-gray-600 rounded hover:bg-yellow-600/20 text-xl transition-colors">✏️</button>
                <button onClick={() => handleDelete(place.id)} className="p-2 bg-gray-800 border border-gray-600 rounded hover:bg-red-600/20 text-xl transition-colors">🗑️</button>
              </div>
            </Card>
          ))}

          {places.length === 0 && !loading && !showForm && (
            <div className="text-center py-12 opacity-60 border-2 border-dashed border-gray-700 rounded-xl">
              <span className="text-5xl block mb-4">🗺️</span>
              <p className="text-lg font-bold">No hay lugares</p>
              <p className="text-sm text-gray-400">Presiona "Nuevo Lugar" para empezar.</p>
            </div>
          )}
        </div>
      </div>
    </PageLayout>
  );
};

export default PlacesPage;