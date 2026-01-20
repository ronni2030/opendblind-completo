import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useVoiceNavigation } from '../shared/contexts/VoiceNavigationContext';
import { useSpeechRecognition } from '../shared/hooks/useSpeechRecognition';
import { cardService } from '../features/identification-card/services/cardService';
import type { IdentificationCard } from '../features/identification-card/types/card.types';
import { QRCodeSVG } from 'qrcode.react';
import { PageLayout } from '../shared/components/layout/PageLayout';
import { Card, Button, Input } from '../shared/components/ui';

// =========================================================
// 1. COMPONENTE: VISUALIZACIÓN COMPLETA (GAFETE GRANDE)
// =========================================================
const VisualIDCard: React.FC<{ data: IdentificationCard; onClose: () => void }> = ({ data, onClose }) => {
  const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(data.nombreCompleto || 'U')}&background=random&size=128`;
  const sinceDate = new Date().toLocaleDateString();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in" onClick={onClose}>
      <div className="relative w-full max-w-85" onClick={(e) => e.stopPropagation()}>
        <div className="bg-[#9ab07e] text-[#1a1f16] rounded-lg shadow-2xl overflow-hidden flex flex-col p-5 font-sans relative border border-[#839768]">

          <button
            onClick={onClose}
            className="absolute top-2 right-2 z-30 bg-black/20 hover:bg-black/40 text-white rounded-full w-8 h-8 flex items-center justify-center transition-colors"
          >✕</button>

          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none"
            style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '15px 15px' }}></div>

          <div className="flex justify-between items-start mt-2 mb-3 z-10">
            <div className="w-16 h-16 rounded-full border-[3px] border-[#74865b] overflow-hidden bg-gray-200 shadow-md">
              <img src={avatarUrl} alt="Perfil" className="w-full h-full object-cover" />
            </div>
            <div className="bg-white/90 p-1 rounded-md shadow-sm">
              <QRCodeSVG value={JSON.stringify(data)} size={60} level="M" />
            </div>
          </div>

          <div className="z-10 text-left border-b border-[#74865b]/40 pb-2 mb-2">
            <h2 className="text-lg font-black uppercase leading-tight text-black/90 wrap-break-word">{data.nombreCompleto}</h2>
            <p className="font-mono text-base font-bold text-[#2c3523]">ID: {data.cedula}</p>
          </div>

          <div className="z-10 grid grid-cols-2 gap-2 mb-2 text-sm font-bold text-[#2c3523]">
            <div><p className="uppercase opacity-60 text-[9px]">Since</p><p>{sinceDate}</p></div>
            <div className="text-right"><p className="uppercase opacity-60 text-[9px]">Blood Type</p><p className="text-lg">{data.tipoSangre}</p></div>
          </div>

          <div className="z-10 bg-[#8a9f6e]/40 p-2 rounded mb-2 border border-[#74865b]/20">
            <p className="uppercase opacity-70 text-[9px] font-bold mb-1">📞 Contacto De Emergencia</p>
            <div className="flex justify-between items-baseline">
              <span className="text-xs font-bold truncate pr-2">{data.contactoEmergencia || 'N/A'}</span>
              <span className="text-xs font-mono">{data.telefonoEmergencia || 'N/A'}</span>
            </div>
          </div>

          <div className="z-10 space-y-2 pt-1">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <p className="uppercase opacity-60 text-[9px] font-bold">Condiciones Medicas</p>
                <p className="text-[11px] leading-tight font-semibold">{data.condicionesMedicas || 'None'}</p>
              </div>
              <div>
                <p className="uppercase opacity-60 text-[9px] font-bold">Alergias</p>
                <p className="text-[11px] leading-tight font-semibold">{data.alergias || 'None'}</p>
              </div>
            </div>
            <div>
              <p className="uppercase opacity-60 text-[9px] font-bold">Medicamentos</p>
              <p className="text-[11px] leading-tight font-semibold">{data.medicamentos || 'None'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// =========================================================
// 2. PÁGINA PRINCIPAL
// =========================================================
const IDCardPage: React.FC = () => {
  const { speak, captureVoiceValue } = useVoiceNavigation();
  const { registerCommands } = useSpeechRecognition();
  const [loading, setLoading] = useState(false);
  const [showVisual, setShowVisual] = useState(false);

  const topRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const initialFormState: IdentificationCard = {
    id: 0,
    nombreCompleto: '',
    cedula: '',
    tipoSangre: 'O+',
    alergias: '',
    medicamentos: '',
    condicionesMedicas: '',
    contactoEmergencia: '',
    telefonoEmergencia: '',
  };

  const [formData, setFormData] = useState<IdentificationCard>(initialFormState);
  const [hasCard, setHasCard] = useState(false);

  const loadCard = useCallback(async () => {
    try {
      setLoading(true);
      const data = await cardService.getCard(1);
      if (data) {
        setFormData(data);
        setHasCard(true);
      }
    } catch (e) {
      console.error(e);
      speak('Error al cargar la tarjeta');
    } finally {
      setLoading(false);
    }
  }, [speak]);

  useEffect(() => {
    loadCard();
  }, [loadCard]);

  // --- VALIDACIONES DE ECUADOR ---
  const validarCedula = (cedula: string) => {
    if (cedula.length !== 10) return false;
    const [provincia] = [parseInt(cedula.substring(0, 2))];
    if (provincia < 1 || provincia > 24) return false;

    const digitos = cedula.split('').map(Number);
    const verificador = digitos.pop();
    const suma = digitos.reduce((acc, curr, i) => {
      let val = (i % 2 === 0) ? curr * 2 : curr;
      if (val > 9) val -= 9;
      return acc + val;
    }, 0);
    const obtenido = (10 - (suma % 10)) % 10;
    return obtenido === verificador;
  };

  const handleSave = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!formData.nombreCompleto || !formData.cedula) {
      speak('Nombre y cédula son obligatorios'); return;
    }

    // Validar Cédula Ecuador
    if (!validarCedula(formData.cedula)) {
      speak('La cédula ingresada no es válida para Ecuador');
      return;
    }

    // Validar Teléfono Ecuador (Empieza con 09 y tiene 10 dígitos o 02/0X para fijos)
    const telRegex = /^(09|02|03|04|05|06|07)\d{7,8}$/;
    if (formData.telefonoEmergencia && !telRegex.test(formData.telefonoEmergencia.replace(/\s/g, ''))) {
      speak('El teléfono de emergencia no tiene un formato válido');
      return;
    }

    try {
      setLoading(true);
      await cardService.saveCard(formData, 1);
      speak('Tarjeta guardada exitosamente.');
      setHasCard(true);
      loadCard();
    } catch (error) {
      console.error(error);
      speak('Error al guardar');
    } finally {
      setLoading(false);
    }
  };

  const handleRevoke = async () => {
    if (window.confirm('¿Desactivar esta tarjeta?')) {
      try {
        await cardService.revokeCard(formData.id);
        speak('Tarjeta desactivada.');
        setFormData(initialFormState);
        setHasCard(false);
      } catch (e) {
        console.error(e);
        speak('Error al desactivar');
      }
    }
  };

  const createCardByVoice = async () => {
    speak('Iniciando registro de tarjeta de identificación. Dime tu nombre completo.', 'high');
    try {
      const nombre = await captureVoiceValue('¿Cuál es tu nombre completo?');
      const cedula = await captureVoiceValue('¿Cuál es tu número de cédula?');
      const sangre = await captureVoiceValue('¿Cuál es tu tipo de sangre?');
      const emergencia = await captureVoiceValue('¿Nombre de contacto de emergencia?');
      const tel = await captureVoiceValue('¿Teléfono de emergencia?');

      setFormData(prev => ({
        ...prev,
        nombreCompleto: nombre,
        cedula: cedula.replace(/\s/g, ''),
        tipoSangre: sangre.toUpperCase().replace(/\s/g, ''),
        contactoEmergencia: emergencia,
        telefonoEmergencia: tel.replace(/\s/g, '')
      }));

      speak('Datos capturados. Guardando tarjeta.');
      setTimeout(() => handleSave(), 2000);
    } catch (e) {
      speak('Error capturando datos por voz.');
    }
  };

  useEffect(() => {
    const commands = [
      {
        command: 'Crear tarjeta por voz',
        name: 'Crear tarjeta por voz',
        keywords: ['nueva tarjeta voz', 'crear id por voz', 'identificación voz'],
        action: () => createCardByVoice(),
      },
      {
        command: 'Ver tarjeta',
        name: 'Ver tarjeta',
        keywords: ['mostrar tarjeta', 'visualizar id'],
        action: () => {
          if (hasCard) {
            setShowVisual(true);
            speak('Mostrando tarjeta de identificación');
          } else {
            speak('Primero debes crear una tarjeta');
          }
        },
      },
      {
        command: 'Borrar tarjeta',
        name: 'Borrar tarjeta',
        keywords: ['eliminar id', 'quitar tarjeta', 'desactivar identificación'],
        action: () => {
          if (hasCard) {
            handleRevoke();
          } else {
            speak('No hay ninguna tarjeta para borrar');
          }
        },
      }
    ];
    registerCommands(commands);
  }, [registerCommands, createCardByVoice, hasCard]);

  return (
    <PageLayout title="Tarjeta ID">
      <div ref={topRef}></div>

      {showVisual && (
        <VisualIDCard data={formData} onClose={() => setShowVisual(false)} />
      )}

      <div className="space-y-8 pb-24 relative">
        <Card>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="bg-purple-900/40 p-2 rounded border border-purple-500/20 flex justify-between items-center mb-2">
              <p className="text-sm text-purple-200 font-bold">
                {hasCard ? '✏️ Tu Tarjeta ID' : '📝 Crear Nueva Tarjeta'}
              </p>
              {hasCard && (
                <button type="button" onClick={() => setShowVisual(true)} className="text-xs text-blue-300 hover:text-blue-100 underline">
                  Ver Visualización
                </button>
              )}
            </div>

            <div className="space-y-3">
              <div>
                <input
                  ref={nameInputRef}
                  type="text"
                  value={formData.nombreCompleto}
                  onChange={(e) => setFormData({ ...formData, nombreCompleto: e.target.value })}
                  placeholder="Ej: Juan Pérez"
                  required
                  className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Input label="Cédula/ID" value={formData.cedula} onChange={(e) => setFormData({ ...formData, cedula: e.target.value })} required />
                <div>
                  <label className="text-xs text-gray-300 font-bold ml-1">Sangre</label>
                  <select className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-600 mt-1 focus:ring-2 focus:ring-purple-500" value={formData.tipoSangre} onChange={e => setFormData({ ...formData, tipoSangre: e.target.value })}>
                    {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Input label="Contacto Emergencia" value={formData.contactoEmergencia} onChange={e => setFormData({ ...formData, contactoEmergencia: e.target.value })} />
                <Input label="Tel. Emergencia" type="tel" value={formData.telefonoEmergencia} onChange={e => setFormData({ ...formData, telefonoEmergencia: e.target.value })} />
              </div>
            </div>

            <div className="pt-3 border-t border-gray-700 space-y-3">
              <p className="text-xs text-purple-300 font-bold uppercase tracking-wider">Información Médica</p>
              <Input label="Condiciones Médicas" value={formData.condicionesMedicas} onChange={e => setFormData({ ...formData, condicionesMedicas: e.target.value })} placeholder="Ej: Diabetes" />
              <Input label="Alergias" value={formData.alergias} onChange={e => setFormData({ ...formData, alergias: e.target.value })} placeholder="Ej: Penicilina" />
              <Input label="Medicamentos" value={formData.medicamentos} onChange={e => setFormData({ ...formData, medicamentos: e.target.value })} placeholder="Ej: Insulina" />
            </div>

            <div className="flex gap-3 mt-4">
              <Button type="submit" variant="success" className="flex-1 font-bold py-3 text-lg" disabled={loading}>
                {loading ? 'Guardando...' : '💾 Guardar'}
              </Button>
              {hasCard && (
                <Button type="button" onClick={handleRevoke} variant="danger" className="px-4 opacity-70">
                  🗑️
                </Button>
              )}
            </div>
          </form>
        </Card>
      </div>
    </PageLayout>
  );
};

export default IDCardPage;