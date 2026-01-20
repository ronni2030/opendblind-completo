/**
 * SettingsPage.tsx
 * Versión Funcional:
 * 1. Traducción en tiempo real (Español/Inglés/Kichwa).
 * 2. Cambio de tamaño de letra REAL (Afecta a toda la app).
 */

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useVoiceNavigation } from '../shared/contexts/VoiceNavigationContext';
import { usePreferences } from '../features/settings/hooks/usePreferences';
import { PageLayout } from '../shared/components/layout/PageLayout';
import { Card, Button } from '../shared/components/ui';

// --- 1. DICCIONARIO DE TRADUCCIONES ---
const translations = {
  1: { // Español
    title: "Configuración",
    langTitle: "Idioma",
    voiceTitle: "Voz y Audio",
    visualTitle: "Visual",
    sysTitle: "Sistema",
    speed: "Velocidad",
    volume: "Volumen",
    size: "Tamaño de Letra",
    vibration: "Vibración Táctil",
    instrTitle: "Nivel de Instrucciones",
    instrDetail: ["Básico", "Medio", "Avanzado"],
    privacyLink: "Privacidad y Notificaciones",
    reset: "Restaurar Fábrica",
    processing: "Procesando..."
  },
  2: { // Inglés
    title: "Settings",
    langTitle: "Language",
    voiceTitle: "Voice & Audio",
    visualTitle: "Visual & Display",
    sysTitle: "System",
    speed: "Speed",
    volume: "Volume",
    size: "Font Size",
    vibration: "Haptic Feedback",
    instrTitle: "Instructions Level",
    instrDetail: ["Basic", "Medium", "Advanced"],
    privacyLink: "Privacy & Notifications",
    reset: "Factory Reset",
    processing: "Processing..."
  },
  3: { // Kichwa
    title: "Allichiykuna",
    langTitle: "Shimi",
    voiceTitle: "Rimay",
    visualTitle: "Rikuy",
    sysTitle: "Llikachay",
    speed: "Utkay",
    volume: "Uyarik",
    size: "Killka Jatun",
    vibration: "Kuyuy",
    instrTitle: "Shimiku Tantay",
    instrDetail: ["Pishi", "Chawpi", "Yapa"],
    privacyLink: "Willay kawsay",
    reset: "Kallari Allichiy",
    processing: "Kati..."
  }
};

const SettingsPage: React.FC = () => {
  const { speak } = useVoiceNavigation();
  const navigate = useNavigate();
  const [userId] = useState(1);

  // Hook de base de datos
  const { preferences, updatePreferences, resetPreferences } = usePreferences(userId);

  // --- ESTADOS LOCALES ---
  const [langId, setLangId] = useState(1); // 1=ESP, 2=ENG, 3=KIC
  const [fontSize, setFontSize] = useState<'pequeno' | 'mediano' | 'grande'>('mediano');
  const [volume, setVolume] = useState(100);
  const [rate, setRate] = useState(1.0);
  const [haptic, setHaptic] = useState(true);
  const [instrLevel, setInstrLevel] = useState(1); // 1=Básico, 2=Medio, 3=Avanzado

  const [isResetting, setIsResetting] = useState(false);

  // Texto actual basado en el idioma seleccionado
  const t = translations[langId as 1 | 2 | 3];

  // --- SINCRONIZACIÓN INICIAL ---
  useEffect(() => {
    if (preferences) {
      if (preferences.language) setLangId(preferences.language);
      if (preferences.fontSize) applyFontSize(preferences.fontSize as 'pequeno' | 'mediano' | 'grande'); // Aplicar al cargar
      if (preferences.voiceVolume) setVolume(preferences.voiceVolume);
      if (preferences.voiceRate) setRate(preferences.voiceRate);
      if (preferences.hapticFeedback !== undefined) setHaptic(preferences.hapticFeedback);
    }
  }, [preferences]);

  // --- 2. LÓGICA DE TAMAÑO DE FUENTE REAL ---
  const applyFontSize = (size: 'pequeno' | 'mediano' | 'grande') => {
    setFontSize(size);
    const root = document.documentElement;
    // Esto cambia el tamaño base de la fuente en todo el HTML
    if (size === 'pequeno') root.style.fontSize = '14px';
    if (size === 'mediano') root.style.fontSize = '16px';
    if (size === 'grande') root.style.fontSize = '20px';
  };

  // --- MANEJADORES ---

  const handleLanguage = (id: number) => {
    setLangId(id); // Cambia el texto visualmente AL INSTANTE
    updatePreferences({ language: id });

    const msgs = { 1: 'Idioma Español', 2: 'Language English', 3: 'Kichwa Shimi' };
    speak(msgs[id as 1 | 2 | 3], 'high');
  };

  const handleFontSize = (size: 'pequeno' | 'mediano' | 'grande') => {
    applyFontSize(size); // Aplica el zoom AL INSTANTE
    updatePreferences({ fontSize: size });
    speak(t.size);
  };

  const handleVolume = (val: number) => {
    setVolume(val);
    updatePreferences({ voiceVolume: val });
  };

  const handleRate = (val: number) => {
    setRate(val);
    updatePreferences({ voiceRate: val });
  };

  const handleHaptic = () => {
    const newVal = !haptic;
    setHaptic(newVal);
    updatePreferences({ hapticFeedback: newVal });
    if (newVal && navigator.vibrate) navigator.vibrate(50);
    speak(newVal ? 'On' : 'Off');
  };

  const handleInstrLevel = (level: number) => {
    setInstrLevel(level);
    updatePreferences({ instructionLevel: level });
    const msg = level === 1 ? 'Instrucciones básicas' : level === 2 ? 'Instrucciones completas' : 'Guía experta';
    speak(msg);
  };

  const handleReset = async () => {
    if (window.confirm('Reset?')) {
      setIsResetting(true);
      await resetPreferences();
      // Restaurar visualmente
      setLangId(1);
      setInstrLevel(1);
      applyFontSize('mediano');
      setVolume(100);
      setRate(1.0);
      setIsResetting(false);
      speak('Reset completo');
    }
  };


  return (
    <PageLayout title={t.title}>
      <div className="space-y-6 pb-24">

        {/* SECCIÓN IDIOMA */}
        <section>
          <div className="flex items-center gap-2 mb-2 px-1">
            <span className="text-2xl">🌍</span>
            <h2 className="text-lg font-bold text-white">{t.langTitle}</h2>
          </div>
          <Card className="grid grid-cols-3 gap-2 p-3 bg-gray-900 border border-gray-700">
            {[
              { id: 1, label: 'ESP', flag: '🇪🇸' },
              { id: 2, label: 'ENG', flag: '🇺🇸' },
              { id: 3, label: 'KIC', flag: '🏳️‍🌈' }
            ].map((opt) => (
              <button
                key={opt.id}
                onClick={() => handleLanguage(opt.id)}
                className={`py-3 rounded-xl border-2 transition-all flex flex-col items-center ${langId === opt.id
                  ? 'bg-purple-600 border-purple-400 shadow-lg scale-105'
                  : 'bg-gray-800 border-gray-700 text-gray-400'
                  }`}
              >
                <span className="text-2xl">{opt.flag}</span>
                <span className="text-xs font-bold mt-1 text-white">{opt.label}</span>
              </button>
            ))}
          </Card>
        </section>

        {/* SECCIÓN VISUAL (TAMAÑO) */}
        <section>
          <div className="flex items-center gap-2 mb-2 px-1">
            <span className="text-2xl">👁️</span>
            <h2 className="text-lg font-bold text-white">{t.visualTitle}</h2>
          </div>
          <Card className="p-4 bg-gray-900 border border-gray-700">
            <label className="block text-sm font-bold text-purple-200 mb-3">{t.size}</label>
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => handleFontSize('pequeno')}
                className={`h-12 rounded-lg border-2 font-bold transition-all text-sm ${fontSize === 'pequeno' ? 'bg-blue-600 border-blue-400 text-white' : 'bg-gray-800 border-gray-600 text-gray-400'
                  }`}
              >
                A (S)
              </button>
              <button
                onClick={() => handleFontSize('mediano')}
                className={`h-12 rounded-lg border-2 font-bold transition-all text-lg ${fontSize === 'mediano' ? 'bg-blue-600 border-blue-400 text-white' : 'bg-gray-800 border-gray-600 text-gray-400'
                  }`}
              >
                A (M)
              </button>
              <button
                onClick={() => handleFontSize('grande')}
                className={`h-12 rounded-lg border-2 font-bold transition-all text-2xl ${fontSize === 'grande' ? 'bg-blue-600 border-blue-400 text-white' : 'bg-gray-800 border-gray-600 text-gray-400'
                  }`}
              >
                A (L)
              </button>
            </div>
            <p className="text-xs text-center text-gray-500 mt-2">
              {fontSize === 'grande' ? 'Tamaño máximo activado' : 'Ajuste el tamaño para mejor lectura'}
            </p>
          </Card>
        </section>

        {/* SECCIÓN AUDIO */}
        <section>
          <div className="flex items-center gap-2 mb-2 px-1">
            <span className="text-2xl">🔊</span>
            <h2 className="text-lg font-bold text-white">{t.voiceTitle}</h2>
          </div>
          <Card className="space-y-5 bg-gray-900 border border-gray-700">
            <div>
              <div className="flex justify-between mb-1">
                <label className="text-sm font-bold text-gray-300">{t.speed}</label>
                <span className="text-xs font-mono text-purple-300">x{rate}</span>
              </div>
              <input
                type="range" min="0.5" max="2.0" step="0.1"
                value={rate}
                onChange={(e) => handleRate(parseFloat(e.target.value))}
                className="w-full h-4 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <label className="text-sm font-bold text-gray-300">{t.volume}</label>
                <span className="text-xs font-mono text-green-300">{volume}%</span>
              </div>
              <input
                type="range" min="0" max="100" step="10"
                value={volume}
                onChange={(e) => handleVolume(parseInt(e.target.value))}
                className="w-full h-4 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-green-500"
              />
            </div>
          </Card>
        </section>

        {/* SECCIÓN INSTRUCCIONES (NUEVO SEGÚN REQUISITO) */}
        <section>
          <div className="flex items-center gap-2 mb-2 px-1">
            <span className="text-2xl">🧠</span>
            <h2 className="text-lg font-bold text-white">{t.instrTitle}</h2>
          </div>
          <Card className="p-3 bg-gray-900 border border-gray-700">
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3].map((level) => (
                <button
                  key={level}
                  onClick={() => handleInstrLevel(level)}
                  className={`py-2 rounded-lg border-2 text-[10px] font-black uppercase transition-all ${instrLevel === level ? 'bg-purple-600 border-purple-400' : 'bg-gray-800 border-gray-700 text-gray-500'
                    }`}
                >
                  {t.instrDetail[level - 1]}
                </button>
              ))}
            </div>
          </Card>
        </section>

        {/* ENLACE PRIVACIDAD (NUEVO SEGÚN REQUISITO VILLA VILLA) */}
        <section className="pt-2">
          <Button
            onClick={() => navigate('/privacy-notifications')}
            className="w-full bg-blue-900/40 border border-blue-500/30 py-4 flex items-center justify-center gap-3 hover:bg-blue-800/50"
          >
            <span className="text-xl">🛡️</span>
            <span className="font-bold text-sm uppercase tracking-widest">{t.privacyLink}</span>
          </Button>
        </section>

        {/* SECCIÓN SISTEMA */}
        <section>
          <h2 className="text-lg font-bold text-white mb-2 px-1">{t.sysTitle}</h2>
          <Card className="bg-gray-900 border border-gray-700 flex items-center justify-between">
            <span className="text-white font-bold">{t.vibration}</span>
            <button
              onClick={handleHaptic}
              className={`w-14 h-8 rounded-full p-1 transition-colors ${haptic ? 'bg-green-500' : 'bg-gray-600'}`}
            >
              <div className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform ${haptic ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
          </Card>
        </section>

        {/* RESET */}
        <div className="pt-4">
          <Button
            onClick={handleReset}
            variant="danger"
            className="w-full py-3 text-sm opacity-80"
            disabled={isResetting}
          >
            {isResetting ? t.processing : `🔄 ${t.reset}`}
          </Button>
        </div>

      </div>
    </PageLayout>
  );
};

export default SettingsPage;