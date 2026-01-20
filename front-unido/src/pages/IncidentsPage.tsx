import React, { useState, useEffect, useCallback } from 'react';
import { useVoiceNavigation } from '../shared/contexts/VoiceNavigationContext';
import { useSpeechRecognition } from '../shared/hooks/useSpeechRecognition';
import { incidentsService } from '../features/incidents/services/incidentsService';
import { PageLayout } from '../shared/components/layout/PageLayout';
import { Card, Button, Textarea } from '../shared/components/ui';

interface Incident {
  idIncidencia?: number;
  idUsuario: number;
  tipo: string;
  descripcion: string;
  latitud: number;
  longitud: number;
  direccion?: string;
  estado?: string;
  createdAt?: string;
}

const incidentTypes = {
  obstaculo: '🚧 Obstáculo',
  obra: '🏗️ Obra',
  zona_peligrosa: '⚠️ Zona Peligrosa',
  otro: '❓ Otro',
};

const IncidentsPage: React.FC = () => {
  const { speak, captureVoiceValue } = useVoiceNavigation();
  const { registerCommands } = useSpeechRecognition();
  const [userId] = useState(1);

  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);

  // Formulario
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    tipo: 'obstaculo' as keyof typeof incidentTypes,
    descripcion: '',
    latitud: 0,
    longitud: 0
  });

  const [gpsStatus, setGpsStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const loadIncidents = useCallback(async () => {
    try {
      setLoading(true);
      const data = await incidentsService.getByUsuario(userId);
      setIncidents(data || []);
    } catch (error) {
      console.error(error);
      speak('Error al cargar reportes');
    } finally {
      setLoading(false);
    }
  }, [userId, speak]);

  useEffect(() => {
    loadIncidents();
  }, [loadIncidents]);

  const handleGetLocation = useCallback(() => {
    if (!navigator.geolocation) {
      speak('Sin soporte GPS.');
      return;
    }
    setGpsStatus('loading');
    speak('Actualizando ubicación...');

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setFormData(prev => ({
          ...prev,
          latitud: pos.coords.latitude,
          longitud: pos.coords.longitude
        }));
        setGpsStatus('success');
        speak('Ubicación obtenida.');
      },
      (err) => {
        console.error(err);
        setGpsStatus('error');
        speak('Error de GPS.');
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  }, [speak]);

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    if (!formData.descripcion.trim()) {
      speak('Describe la incidencia por favor.');
      return;
    }

    try {
      setLoading(true);
      await incidentsService.create({
        idUsuario: userId,
        tipo: formData.tipo,
        descripcion: formData.descripcion,
        latitud: formData.latitud,
        longitud: formData.longitud,
      });

      speak('Reporte enviado correctamente.');
      setShowForm(false);
      setFormData(prev => ({ ...prev, descripcion: '', latitud: 0, longitud: 0 }));
      loadIncidents();
    } catch (error) {
      console.error("Error backend:", error);
      speak('Error al enviar el reporte.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('¿Eliminar este reporte?')) {
      try {
        await incidentsService.delete(id);
        speak('Reporte eliminado.');
        loadIncidents();
      } catch (e) {
        console.error(e);
        speak('Error al eliminar reporte.');
      }
    }
  };

  // ==========================================
  // VOZ MÁGICA
  // ==========================================
  const reportByVoice = async () => {
    setShowForm(true);
    speak('Iniciando reporte por voz. ¿Qué problema quieres reportar? Dime la descripción.', 'high');

    try {
      const desc = await captureVoiceValue('Describe el problema que ves.');
      setFormData(prev => ({ ...prev, descripcion: desc }));
      speak(`Entendido: ${desc}`);

      speak('Obteniendo tu ubicación para el reporte...');
      handleGetLocation();

      speak('Enviando reporte automáticamente.');
      setTimeout(() => handleSubmit(), 3000);
    } catch (error) {
      speak('Error capturando datos.');
    }
  };

  useEffect(() => {
    const commands = [
      {
        command: 'Reportar por voz',
        name: 'Reportar por voz',
        keywords: ['reportar voz', 'nuevo reporte', 'incidencia voz'],
        action: () => reportByVoice(),
      },
      {
        command: 'Cancelar',
        name: 'Cancelar',
        keywords: ['cancelar', 'volver', 'atrás'],
        action: () => setShowForm(false),
      }
    ];
    registerCommands(commands);
  }, [registerCommands, reportByVoice]);

  return (
    <PageLayout title="Reportar Incidencias">
      <div className="space-y-6 pb-24">

        {/* Botón Nuevo Reporte */}
        {!showForm && (
          <Button
            onClick={() => { setShowForm(true); speak('Nuevo reporte de incidencia'); }}
            className="w-full py-4 bg-orange-600 hover:bg-orange-500 font-bold text-lg shadow-lg animate-slide-up flex items-center justify-center gap-2"
          >
            <span className="text-2xl">⚠️</span> Reportar Problema
          </Button>
        )}

        {/* --- FORMULARIO --- */}
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
            <Card className="w-full max-w-lg bg-gray-900 border-2 border-orange-500/50 shadow-2xl overflow-y-auto max-h-[90vh]">

              <div className="flex justify-between items-center mb-4 border-b border-gray-700 pb-2">
                <h2 className="text-xl font-bold text-white">📝 Nueva Incidencia</h2>
                <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-white text-2xl">✕</button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">

                {/* Selector de Tipo */}
                <div>
                  <label className="text-sm font-bold text-orange-200 block mb-2">Tipo de Problema</label>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(incidentTypes).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setFormData({ ...formData, tipo: key as any })}
                        className={`p-3 rounded-lg text-sm font-bold border transition-all ${formData.tipo === key
                          ? 'bg-orange-600 border-orange-400 text-white shadow-lg transform scale-105'
                          : 'bg-gray-800 border-gray-600 text-gray-400'
                          }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* GPS Status */}
                <div className={`p-2 rounded border flex justify-between items-center ${gpsStatus === 'success' ? 'bg-green-900/20 border-green-500/30' : 'bg-gray-800 border-gray-600'
                  }`}>
                  <div className="text-xs">
                    {gpsStatus === 'success' ? (
                      <span className="text-green-400">✅ Ubicación: {formData.latitud.toFixed(4)}, {formData.longitud.toFixed(4)}</span>
                    ) : (
                      <span className="text-gray-400">⚠️ Sin ubicación precisa</span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={handleGetLocation}
                    className="text-xs bg-blue-600 px-2 py-1 rounded text-white"
                  >
                    {gpsStatus === 'loading' ? '...' : 'Actualizar GPS'}
                  </button>
                </div>

                <Textarea
                  label="Descripción del Problema *"
                  value={formData.descripcion}
                  onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                  placeholder="Ej: Hay un hueco grande en la acera..."
                  required
                />

                <div className="flex gap-3 pt-4 border-t border-gray-700 mt-2">
                  <Button
                    type="button"
                    onClick={() => setShowForm(false)}
                    variant="danger"
                    className="flex-1 opacity-80"
                  >
                    Cancelar
                  </Button>
                  <Button
                    type="submit"
                    variant="success"
                    className="flex-1 font-bold py-3 text-lg shadow-lg shadow-orange-900/20"
                    disabled={loading}
                  >
                    {loading ? 'Enviando...' : '📤 Enviar Reporte'}
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        )}

        {/* --- LISTA DE INCIDENCIAS --- */}
        <div className="space-y-4">
          {/* Título de lista */}
          <div className="flex items-center gap-2 px-1 border-b border-gray-700 pb-2">
            <span className="text-orange-400 text-xl">📋</span>
            <h3 className="font-bold text-white">Mis Reportes</h3>
          </div>

          {incidents.map((inc) => (
            <Card key={inc.idIncidencia} className="flex justify-between items-start animate-slide-up group border-l-4 border-l-orange-500">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-2xl">
                    {inc.tipo === 'obstaculo' && '🚧'}
                    {inc.tipo === 'obra' && '🏗️'}
                    {inc.tipo === 'zona_peligrosa' && '⚠️'}
                    {inc.tipo === 'otro' && '❓'}
                  </span>
                  <span className="font-bold text-white capitalize">
                    {incidentTypes[inc.tipo as keyof typeof incidentTypes] || inc.tipo}
                  </span>
                </div>

                <p className="text-gray-300 text-sm mt-1">{inc.descripcion}</p>

                <div className="flex gap-2 mt-2">
                  <span className={`text-[10px] px-2 py-0.5 rounded border uppercase font-bold ${inc.estado === 'resuelto'
                    ? 'bg-green-900/40 text-green-300 border-green-500/30'
                    : 'bg-yellow-900/40 text-yellow-300 border-yellow-500/30'
                    }`}>
                    {inc.estado || 'Pendiente'}
                  </span>
                  <span className="text-[10px] text-gray-500 py-0.5">
                    {inc.createdAt ? new Date(inc.createdAt).toLocaleDateString() : 'Reciente'}
                  </span>
                </div>
              </div>

              <button
                onClick={() => inc.idIncidencia && handleDelete(inc.idIncidencia)}
                className="text-gray-500 hover:text-red-400 p-2"
              >
                🗑️
              </button>
            </Card>
          ))}

          {incidents.length === 0 && !loading && !showForm && (
            <div className="text-center py-12 opacity-60 border-2 border-dashed border-gray-700 rounded-xl">
              <span className="text-5xl block mb-4">📢</span>
              <p className="text-lg font-bold text-gray-300">No has reportado nada</p>
              <p className="text-sm text-gray-500 mt-2">Ayuda a la comunidad reportando peligros.</p>
            </div>
          )}
        </div>

      </div>
    </PageLayout>
  );
};

export default IncidentsPage;