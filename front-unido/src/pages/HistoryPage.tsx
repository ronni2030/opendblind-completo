import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useVoiceNavigation } from '../shared/contexts/VoiceNavigationContext';
import { historyService } from '../features/navigation-history/services/historyService';
import type { Route } from '../features/navigation-history/types/history.types';
import { PageLayout } from '../shared/components/layout/PageLayout';
import { Card, Button } from '../shared/components/ui';

// Extendemos la interfaz Route localmente si no está en el archivo types
// Asegúrate de que tu backend soporte 'isFavorite'
interface ExtendedRoute extends Route {
  isFavorite: boolean;
  notes?: string;
}

const HistoryPage: React.FC = () => {
  const navigate = useNavigate();
  const { speak } = useVoiceNavigation();
  const [userId] = useState(1);
  const [history, setHistory] = useState<ExtendedRoute[]>([]);
  const [filter, setFilter] = useState<'all' | 'favorites' | 'recent'>('all'); // Filtros

  // Estado para Notas
  const [editingNoteId, setEditingNoteId] = useState<number | null>(null);
  const [noteText, setNoteText] = useState('');

  // 1. CARGAR DATOS
  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const data = await historyService.getHistory(userId);
      // Ordenar por defecto: Más reciente arriba
      const sorted = (data || []).sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime());
      setHistory(sorted);
    } catch (e) { console.error(e); }
  };

  // 2. ACCIONES

  // Conectar con NavigationPage enviando el estado
  const handleRepeatRoute = (item: ExtendedRoute) => {
    speak(`Repitiendo ruta a ${item.destination}`);
    navigate('/navigation', {
      state: {
        destinationName: item.destination,
        destinationLat: item.destination_lat,
        destinationLng: item.destination_lng
      }
    });
  };

  const deleteRoute = async (id: any) => {
    if (window.confirm('¿Eliminar ruta permanentemente?')) {
      await historyService.deleteRoute(id.toString());
      speak('Ruta eliminada');
      loadHistory();
    }
  };

  const toggleFavorite = async (item: ExtendedRoute) => {
    // Actualización optimista en UI
    const updatedHistory = history.map(h =>
      h.id === item.id ? { ...h, isFavorite: !h.isFavorite } : h
    );
    setHistory(updatedHistory);

    const status = !item.isFavorite ? 'agregada a favoritos' : 'eliminada de favoritos';
    speak(`Ruta ${status}`);

    try {
      await historyService.toggleFavorite(item.id, !item.isFavorite);
    } catch (e) {
      console.error('Error persistiendo favorito:', e);
      // Revertir en UI si falla
      setHistory(history);
    }
  };

  const saveNote = (id: string) => {
    setHistory(prev => prev.map(h => h.id === id ? { ...h, notes: noteText } : h));
    setEditingNoteId(null);
    speak('Nota guardada');
    // historyService.updateNote(id, noteText);
  };

  // 3. LOGICA DE FILTRADO
  const getFilteredHistory = () => {
    switch (filter) {
      case 'favorites':
        return history.filter(h => h.isFavorite);
      case 'recent':
        // Definimos "reciente" como las últimas 3 rutas
        return history.slice(0, 3);
      case 'all':
      default:
        return history;
    }
  };

  const displayedHistory = getFilteredHistory();

  return (
    <PageLayout title="HISTORIAL">

      {/* BARRA DE FILTROS */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-1 rounded-full text-sm font-bold whitespace-nowrap transition ${filter === 'all' ? 'bg-purple-600 text-white' : 'bg-gray-800 text-gray-400'}`}
        >
          📂 Todas
        </button>
        <button
          onClick={() => setFilter('favorites')}
          className={`px-4 py-1 rounded-full text-sm font-bold whitespace-nowrap transition ${filter === 'favorites' ? 'bg-yellow-600 text-white' : 'bg-gray-800 text-gray-400'}`}
        >
          ⭐ Favoritos
        </button>
        <button
          onClick={() => setFilter('recent')}
          className={`px-4 py-1 rounded-full text-sm font-bold whitespace-nowrap transition ${filter === 'recent' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400'}`}
        >
          🕒 Recientes
        </button>
      </div>

      <div className="space-y-4 pb-24">
        {displayedHistory.length === 0 ? (
          <div className="text-center py-10 opacity-60">
            <p className="text-gray-300">No hay rutas en esta categoría.</p>
            {filter !== 'all' && <button onClick={() => setFilter('all')} className="text-purple-400 underline mt-2">Ver todas</button>}
          </div>
        ) : (
          displayedHistory.map((item) => (
            <Card key={item.id} className={`bg-gray-900 border ${item.isFavorite ? 'border-yellow-500/50' : 'border-gray-700'} animate-slide-up relative`}>

              {/* Botón Favorito Flotante */}
              <button
                onClick={(e) => { e.stopPropagation(); toggleFavorite(item); }}
                className="absolute top-3 right-3 text-2xl z-10 hover:scale-110 transition"
              >
                {item.isFavorite ? '⭐' : '☆'}
              </button>

              <div className="flex flex-col gap-2 pt-1">

                {/* Info Principal */}
                <div className="flex justify-between items-start pr-8"> {/* Padding right para no chocar con la estrella */}
                  <div>
                    <h3 className="font-bold text-white text-lg leading-tight mb-1">{item.destination}</h3>
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <span>📍 Origen: {item.origin || 'Desconocido'}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">📅 {new Date(item.date).toLocaleDateString()} • {new Date(item.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
                </div>

                {/* Métricas */}
                <div className="flex gap-4 mt-2 bg-gray-800/50 p-2 rounded">
                  <div className="flex items-center gap-1">
                    <span className="text-lg">📏</span>
                    <span className="text-green-400 font-mono font-bold text-sm">{item.distance}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-lg">⏱️</span>
                    <span className="text-blue-400 font-mono font-bold text-sm">{item.duration}</span>
                  </div>
                </div>

                {/* Sección de Notas */}
                <div className="mt-2 bg-gray-800 p-2 rounded border border-gray-600/50">
                  {editingNoteId?.toString() === item.id ? (
                    <div className="flex gap-2">
                      <input
                        className="flex-1 bg-gray-900 text-white px-2 rounded border border-gray-600 text-sm"
                        value={noteText}
                        onChange={(e) => setNoteText(e.target.value)}
                        placeholder="Escribe una nota..."
                        autoFocus
                      />
                      <button onClick={() => saveNote(item.id)} className="text-green-400 font-bold px-2">💾</button>
                    </div>
                  ) : (
                    <p onClick={() => { setEditingNoteId(item.id as any); setNoteText(item.notes || ''); }} className="text-sm text-gray-400 italic cursor-pointer hover:text-white transition">
                      {item.notes ? `📝 "${item.notes}"` : '+ Agregar nota personal'}
                    </p>
                  )}
                </div>

                {/* Botones de Acción */}
                <div className="flex gap-2 mt-2 pt-2 border-t border-gray-800">
                  <Button
                    onClick={() => handleRepeatRoute(item)}
                    className="flex-1 py-2 bg-purple-700 hover:bg-purple-600 text-sm flex items-center justify-center gap-2"
                  >
                    🧭 Repetir Ruta
                  </Button>
                  <button
                    onClick={() => deleteRoute(item.id)}
                    className="px-3 bg-red-900/30 text-red-400 rounded hover:bg-red-900/50 border border-red-900/50 transition"
                    title="Eliminar ruta"
                  >
                    🗑️
                  </button>
                </div>

              </div>
            </Card>
          ))
        )}

        {/* Botón de Limpieza General */}
        {history.length > 0 && filter === 'all' && (
          <Button
            onClick={async () => {
              if (confirm('¿Estás seguro de borrar TODO el historial? Esta acción no se puede deshacer.')) {
                await historyService.clearHistory(userId);
                setHistory([]);
                speak('Historial borrado completamente');
              }
            }}
            variant="danger"
            className="w-full mt-8 opacity-60 hover:opacity-100"
          >
            🗑️ Limpiar Todo el Historial
          </Button>
        )}
      </div>
    </PageLayout>
  );
};

export default HistoryPage;