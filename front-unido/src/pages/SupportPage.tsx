import React, { useState, useEffect, useCallback } from 'react';
import { useVoiceNavigation } from '../shared/contexts/VoiceNavigationContext';
import { useSpeechRecognition } from '../shared/hooks/useSpeechRecognition';
import { supportService, type TicketSoporte } from '../features/support/services/supportService';
import { PageLayout } from '../shared/components/layout/PageLayout';
import { Card, Button, Input, Textarea } from '../shared/components/ui';

// =========================================================
// COMPONENTE: VISUALIZACIÓN DE TICKET PREMIUM
// =========================================================
const VisualTicket: React.FC<{ ticket: TicketSoporte; onClose: () => void }> = ({ ticket, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in" onClick={onClose}>
      <div className="relative w-full max-w-85" onClick={(e) => e.stopPropagation()}>
        <div className="bg-[#1a1c2c] text-white rounded-xl shadow-2xl overflow-hidden flex flex-col font-sans border-2 border-blue-500/30">

          <div className="bg-blue-600 p-4 text-center relative">
            <h2 className="text-xl font-black uppercase tracking-widest">OPEN BLIND</h2>
            <p className="text-[10px] opacity-80">SOPORTE TÉCNICO • TICKET #{ticket.idTicket}</p>
            <div className="absolute -bottom-3 left-0 w-full flex justify-around opacity-30">
              {[...Array(15)].map((_, i) => <div key={i} className="w-2 h-2 bg-blue-600 rounded-full border-2 border-[#1a1c2c]"></div>)}
            </div>
            <button onClick={onClose} className="absolute top-2 right-2 text-white/50 hover:text-white">✕</button>
          </div>

          <div className="p-6 pt-8 space-y-4">
            <div className="border-b border-white/10 pb-2">
              <p className="text-[9px] uppercase font-bold text-blue-400 mb-1">Asunto</p>
              <h3 className="text-lg font-bold leading-tight">{ticket.asunto}</h3>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[9px] uppercase font-bold text-blue-400 mb-1">Estado</p>
                <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${ticket.estado === 'abierto' ? 'bg-green-600' : 'bg-blue-600'
                  }`}>{ticket.estado || 'abierto'}</span>
              </div>
              <div>
                <p className="text-[9px] uppercase font-bold text-blue-400 mb-1">Prioridad</p>
                <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${ticket.prioridad === 'alta' ? 'bg-red-600' : 'bg-yellow-600'
                  }`}>{ticket.prioridad}</span>
              </div>
            </div>

            <div>
              <p className="text-[9px] uppercase font-bold text-blue-400 mb-1">Descripción</p>
              <p className="text-xs text-gray-300 leading-relaxed italic">"{ticket.descripcion}"</p>
            </div>

            {ticket.respuesta && (
              <div className="bg-white/5 p-3 rounded-lg border border-white/10">
                <p className="text-[9px] uppercase font-bold text-green-400 mb-1">Respuesta Oficial</p>
                <p className="text-xs text-blue-100">{ticket.respuesta}</p>
              </div>
            )}
          </div>

          <div className="bg-blue-600/10 p-4 border-t-2 border-dashed border-white/10 flex flex-col items-center">
            <p className="text-[8px] opacity-50 mb-1">PRESENTA ESTE TICKET SI ES NECESARIO</p>
            <div className="font-mono text-xs opacity-80 tracking-widest">
              {ticket.createdAt ? new Date(ticket.createdAt).toLocaleDateString() : 'SIN FECHA'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SupportPage: React.FC = () => {
  const { speak, captureVoiceValue } = useVoiceNavigation();
  const { registerCommands } = useSpeechRecognition();
  const [userId] = useState(1);

  const [tickets, setTickets] = useState<TicketSoporte[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<TicketSoporte | null>(null);

  const initialForm = {
    asunto: '',
    descripcion: '',
    prioridad: 'media' as 'baja' | 'media' | 'alta'
  };
  const [formData, setFormData] = useState(initialForm);

  const loadTickets = useCallback(async () => {
    try {
      setLoading(true);
      const data = await supportService.getByUsuario(userId);
      setTickets(data || []);
    } catch (error) {
      console.error(error);
      setTickets([]);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    loadTickets();
  }, [loadTickets]);

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    if (!formData.asunto.trim() || !formData.descripcion.trim()) {
      speak('Por favor completa el asunto y la descripción.');
      return;
    }

    try {
      setLoading(true);
      await supportService.create({
        idUsuario: userId,
        asunto: formData.asunto,
        descripcion: formData.descripcion,
        prioridad: formData.prioridad
      });
      speak('Ticket de soporte enviado correctamente.');
      setShowForm(false);
      setFormData(initialForm);
      loadTickets();
    } catch (error) {
      console.error("Error backend:", error);
      speak('Error al enviar el ticket.');
    } finally {
      setLoading(false);
    }
  };

  const createTicketByVoice = useCallback(async () => {
    setShowForm(true);
    speak('Iniciando ticket por voz. Dime el asunto de tu problema.', 'high');
    try {
      const asunto = await captureVoiceValue('¿Cuál es el asunto?');
      setFormData(prev => ({ ...prev, asunto }));

      const descripcion = await captureVoiceValue('Describe detalladamente el problema.');
      setFormData(prev => ({ ...prev, descripcion }));

      speak('Datos listos. Enviando ticket.');
      setTimeout(() => handleSubmit(), 2000);
    } catch (e) {
      speak('Error capturando datos por voz.');
    }
  }, [captureVoiceValue, speak]);

  useEffect(() => {
    const commands = [
      {
        command: 'Nuevo ticket por voz',
        name: 'Nuevo ticket por voz',
        keywords: ['crear ticket voz', 'soporte por voz', 'problema voz'],
        action: () => createTicketByVoice(),
      },
      {
        command: 'Cancelar',
        name: 'Cancelar',
        keywords: ['cancelar', 'cerrar formulario'],
        action: () => { setShowForm(false); setFormData(initialForm); }
      },
      {
        command: 'Ver mis tickets',
        name: 'Ver mis tickets',
        keywords: ['mostrar solicitudes', 'actualizar soporte', 'ver ayuda'],
        action: () => { loadTickets(); speak('Actualizando tu lista de solicitudes'); }
      }
    ];
    registerCommands(commands);
  }, [registerCommands, createTicketByVoice, loadTickets, speak]);

  return (
    <PageLayout title="Soporte Técnico">
      <div className="space-y-6 pb-24">

        {!showForm && (
          <Button
            onClick={() => { setShowForm(true); speak('Abriendo formulario de soporte'); }}
            className="w-full py-4 bg-blue-600 hover:bg-blue-500 font-bold text-lg shadow-lg flex items-center justify-center gap-2"
          >
            <span className="text-2xl">🎫</span> Crear Nuevo Ticket
          </Button>
        )}

        {selectedTicket && (
          <VisualTicket ticket={selectedTicket} onClose={() => setSelectedTicket(null)} />
        )}

        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
            <Card className="w-full max-w-lg bg-gray-900 border-2 border-blue-500/50 shadow-2xl overflow-y-auto max-h-[90vh]">

              <div className="flex justify-between items-center mb-4 border-b border-gray-700 pb-2">
                <h2 className="text-xl font-bold text-white">🛠️ Ingreso de solicitudes</h2>
                <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-white text-2xl">✕</button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  label="Asunto *"
                  value={formData.asunto}
                  onChange={(e) => setFormData({ ...formData, asunto: e.target.value })}
                  placeholder="Ej: Problema con el GPS"
                  required
                />

                <div className="space-y-2">
                  <label className="text-sm font-bold text-blue-200">Prioridad</label>
                  <div className="flex gap-2">
                    {['baja', 'media', 'alta'].map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setFormData({ ...formData, prioridad: p as any })}
                        className={`flex-1 py-2 rounded text-sm font-bold border capitalize ${formData.prioridad === p
                          ? p === 'alta' ? 'bg-red-600 border-red-400 text-white' :
                            p === 'media' ? 'bg-yellow-600 border-yellow-400 text-white' :
                              'bg-green-600 border-green-400 text-white'
                          : 'bg-gray-800 border-gray-600 text-gray-400'
                          }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                <Textarea
                  label="Descripción Detallada *"
                  value={formData.descripcion}
                  onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                  placeholder="Explica qué está sucediendo..."
                  required
                />

                <div className="flex gap-3 pt-4 border-t border-gray-700 mt-2">
                  <Button
                    type="button"
                    onClick={() => { setShowForm(false); setFormData(initialForm); speak('Cancelado'); }}
                    variant="danger"
                    className="flex-1 opacity-80"
                  >
                    Cancelar
                  </Button>
                  <Button
                    type="submit"
                    variant="success"
                    className="flex-1 font-bold py-3 text-lg shadow-lg"
                    disabled={loading}
                  >
                    {loading ? 'Enviando...' : '💾 Enviar Ticket'}
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        )}

        <div className="space-y-4">
          <div className="flex items-center gap-2 px-1 border-b border-gray-700 pb-2">
            <span className="text-blue-400 text-xl">📂</span>
            <h3 className="font-bold text-white">Mis Solicitudes</h3>
          </div>

          {tickets.map((ticket) => (
            <Card
              key={ticket.idTicket}
              className="animate-slide-up group border-l-4 border-l-blue-500 cursor-pointer hover:bg-white/5 transition-colors"
              onClick={() => { setSelectedTicket(ticket); speak('Viendo detalles del ticket'); }}
            >
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-lg text-white">{ticket.asunto}</h4>
                <div className="flex gap-1">
                  <span className={`text-[10px] px-2 py-1 rounded font-bold uppercase ${ticket.estado === 'abierto' ? 'bg-green-900/50 text-green-300 border border-green-500/30' :
                    ticket.estado === 'en_proceso' ? 'bg-blue-900/50 text-blue-300 border border-blue-500/30' :
                      'bg-gray-700 text-gray-300'
                    }`}>
                    {ticket.estado?.replace('_', ' ') || 'abierto'}
                  </span>

                  <span className={`text-[10px] px-2 py-1 rounded font-bold uppercase ${ticket.prioridad === 'alta' ? 'bg-red-900/50 text-red-300 border border-red-500/30' :
                    ticket.prioridad === 'media' ? 'bg-yellow-900/50 text-yellow-300 border border-yellow-500/30' :
                      'bg-blue-900/30 text-blue-200'
                    }`}>
                    {ticket.prioridad}
                  </span>
                </div>
              </div>

              <p className="text-gray-300 text-sm mb-3">{ticket.descripcion}</p>

              {ticket.respuesta && (
                <div className="bg-blue-900/20 p-3 rounded border border-blue-500/20 text-sm">
                  <p className="font-bold text-blue-400 text-xs mb-1">💬 Respuesta:</p>
                  <p className="text-gray-200">{ticket.respuesta}</p>
                </div>
              )}

              <div className="mt-2 text-[10px] text-gray-500 text-right">
                ID: #{ticket.idTicket} • {ticket.createdAt ? new Date(ticket.createdAt).toLocaleDateString() : 'Reciente'}
              </div>
            </Card>
          ))}

          {tickets.length === 0 && !loading && !showForm && (
            <div className="text-center py-12 opacity-60 border-2 border-dashed border-gray-700 rounded-xl">
              <span className="text-5xl block mb-4">🙌</span>
              <p className="text-lg font-bold text-gray-300">Sin tickets</p>
            </div>
          )}
        </div>
      </div>
    </PageLayout>
  );
};

export default SupportPage;