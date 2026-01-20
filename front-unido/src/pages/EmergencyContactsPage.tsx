import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useVoiceNavigation } from '../shared/contexts/VoiceNavigationContext';
import { useSpeechRecognition } from '../shared/hooks/useSpeechRecognition';
import { contactsService } from '../features/emergency-contacts/services/contactsService';
import type { ContactoEmergencia } from '../features/emergency-contacts/types';
import { PageLayout } from '../shared/components/layout/PageLayout';
import { Card, Button, Input } from '../shared/components/ui';

const EmergencyContactsPage: React.FC = () => {
  const { speak, captureVoiceValue } = useVoiceNavigation();
  const { registerCommands } = useSpeechRecognition();
  const [userId] = useState(1);

  const [contacts, setContacts] = useState<ContactoEmergencia[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  // Estado del Formulario
  const initialForm = {
    nombre: '',
    apellido: '',
    telefono: '',
    parentesco: '',
  };
  const [formData, setFormData] = useState(initialForm);

  const loadContacts = useCallback(async () => {
    try {
      setLoading(true);
      const data = await contactsService.getByUsuario(userId);
      setContacts(data || []);
    } catch (error) {
      console.error(error);
      speak('Error al cargar contactos');
    } finally {
      setLoading(false);
    }
  }, [userId, speak]);

  useEffect(() => {
    loadContacts();
  }, [loadContacts]);

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    if (!formData.nombre.trim() || !formData.telefono.trim()) {
      speak('El nombre y el teléfono son obligatorios.', 'high');
      return;
    }

    try {
      setLoading(true);
      await contactsService.create({
        nombre: formData.nombre,
        apellido: formData.apellido,
        telefono: formData.telefono,
        parentesco: formData.parentesco,
        idUsuario: userId,
      });

      speak(`Contacto ${formData.nombre} guardado correctamente.`);
      setFormData(initialForm);
      setShowForm(false);
      loadContacts();
    } catch (error) {
      console.error("Error guardando en backend", error);
      speak('Error al guardar contacto');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string, nombre: string) => {
    if (window.confirm(`¿Eliminar a ${nombre}?`)) {
      try {
        await contactsService.delete(parseInt(id));
        speak('Contacto eliminado.');
        loadContacts();
      } catch (error) {
        console.error(error);
        speak('Error al eliminar contacto');
      }
    }
  };

  // ==========================================
  // VOZ MÁGICA
  // ==========================================
  const addContactByVoice = async () => {
    setShowForm(true);
    speak('Iniciando registro de contacto por voz. Dime el nombre de la persona.', 'high');

    try {
      const nombre = await captureVoiceValue('¿Cuál es su nombre?');
      setFormData(prev => ({ ...prev, nombre }));
      speak(`Nombre: ${nombre}`);

      const apellido = await captureVoiceValue('¿Cuál es su apellido?');
      setFormData(prev => ({ ...prev, apellido }));
      speak(`Apellido: ${apellido}`);

      const telefono = await captureVoiceValue('¿Cuál es su número de teléfono?');
      // Limpiar espacios en el teléfono
      const cleanTel = telefono.replace(/\s/g, '');
      setFormData(prev => ({ ...prev, telefono: cleanTel }));
      speak(`Teléfono: ${cleanTel}`);

      const parentesco = await captureVoiceValue('¿Cuál es tu parentesco o relación con esta persona?');
      setFormData(prev => ({ ...prev, parentesco }));
      speak(`Relación: ${parentesco}`);

      speak('Guardando contacto automáticamente.');
      setTimeout(() => handleSubmit(), 2000);
    } catch (error) {
      speak('Error capturando datos.');
    }
  };

  useEffect(() => {
    const commands = [
      {
        command: 'Nuevo contacto por voz',
        name: 'Nuevo contacto por voz',
        keywords: ['nuevo contacto', 'agregar contacto', 'añadir contacto'],
        action: () => addContactByVoice(),
      },
      {
        command: 'Cancelar',
        name: 'Cancelar',
        keywords: ['cancelar', 'volver', 'atrás'],
        action: () => {
          setShowForm(false);
          setFormData(initialForm);
          speak('Cancelado');
        },
      }
    ];
    registerCommands(commands);
  }, [registerCommands, addContactByVoice]);

  return (
    <PageLayout title="Contactos de Emergencia">
      <div className="space-y-6 pb-24">

        {/* BOTÓN AGREGAR (Visible solo si no hay formulario abierto) */}
        {!showForm && (
          <Button
            onClick={() => { setShowForm(true); speak('Agregando nuevo contacto'); }}
            className="w-full py-4 bg-red-600 hover:bg-red-500 font-bold text-lg shadow-lg animate-slide-up flex items-center justify-center gap-2"
          >
            <span className="text-2xl">🚑</span> Nuevo Contacto
          </Button>
        )}

        {/* --- FORMULARIO (MODAL) --- */}
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
            <Card className="w-full max-w-lg bg-gray-900 border-2 border-red-500/50 shadow-2xl overflow-y-auto max-h-[90vh]">

              <div className="flex justify-between items-center mb-4 border-b border-gray-700 pb-2">
                <h2 className="text-xl font-bold text-white">👤 Nuevo Contacto</h2>
                <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-white text-2xl">✕</button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="bg-red-900/20 p-3 rounded border border-red-500/30 mb-2">
                  <p className="text-sm text-red-200">
                    ℹ️ Estos contactos aparecerán en tu tarjeta de identificación.
                  </p>
                </div>

                <Input
                  label="Nombre *"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  placeholder="Ej: María"
                  required
                />

                <Input
                  label="Apellido"
                  value={formData.apellido}
                  onChange={(e) => setFormData({ ...formData, apellido: e.target.value })}
                  placeholder="Ej: Pérez"
                />

                <Input
                  label="Teléfono *"
                  type="tel"
                  value={formData.telefono}
                  onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                  placeholder="Ej: 0991234567"
                  required
                />

                <Input
                  label="Parentesco (Opcional)"
                  value={formData.parentesco}
                  onChange={(e) => setFormData({ ...formData, parentesco: e.target.value })}
                  placeholder="Ej: Mamá, Hermano, Doctor..."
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
                    className="flex-1 font-bold py-3 text-lg shadow-lg shadow-green-900/20"
                    disabled={loading}
                  >
                    {loading ? 'Guardando...' : '💾 Guardar Contacto'}
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        )}

        {/* --- LISTA DE CONTACTOS --- */}
        <div className="grid gap-4">
          {contacts.map((contact, index) => (
            <Card key={contact.id} className="flex items-center gap-4 animate-slide-up hover:border-red-500/40 group">
              {/* Avatar / Icono */}
              <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center text-xl font-bold text-red-400 border border-gray-600 shrink-0">
                {contact.nombre.charAt(0).toUpperCase()}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-lg text-white truncate">
                  {contact.nombre} {contact.apellido}
                </h4>
                <p className="text-gray-300 font-mono text-sm">📞 {contact.telefono}</p>
                {contact.parentesco && (
                  <span className="text-xs bg-gray-700 text-gray-300 px-2 py-0.5 rounded mt-1 inline-block">
                    {contact.parentesco}
                  </span>
                )}
              </div>

              {/* Botones de Acción */}
              <div className="flex flex-col gap-2 shrink-0">
                <a
                  href={`tel:${contact.telefono}`}
                  onClick={() => speak(`Llamando a ${contact.nombre}`, 'high')}
                  className="p-3 bg-green-600 rounded-lg text-white hover:bg-green-500 shadow-lg text-center"
                  aria-label={`Llamar a ${contact.nombre}`}
                >
                  📞
                </a>
                <button
                  onClick={() => handleDelete(contact.id, contact.nombre)}
                  className="p-3 bg-gray-800 border border-gray-600 rounded-lg text-red-400 hover:bg-red-900/30"
                  aria-label="Eliminar contacto"
                >
                  🗑️
                </button>
              </div>
            </Card>
          ))}

          {contacts.length === 0 && !loading && !showForm && (
            <div className="text-center py-12 opacity-60 border-2 border-dashed border-gray-700 rounded-xl bg-gray-800/30">
              <span className="text-5xl block mb-4">🚑</span>
              <p className="text-lg font-bold text-gray-300">Lista Vacía</p>
              <p className="text-sm text-gray-500 mt-2">Agrega contactos para casos de emergencia.</p>
            </div>
          )}
        </div>
      </div>
    </PageLayout>
  );
};

export default EmergencyContactsPage;