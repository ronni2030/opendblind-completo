import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Importaciones corregidas según tu estructura
import { DashboardCarousel } from '../features/dashboard/screens/DashboardCarousel/DashboardCarousel';
import { ToggleThemeButton } from '../shared/components/ui/ToggleThemeButton';
import { useVoiceNavigation } from '../shared/contexts/VoiceNavigationContext';
import { useUsers } from '../features/users/hooks/useUsers';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { speak } = useVoiceNavigation();
  const { users, fetchUsers } = useUsers();

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const currentUser = users.find(u => u.id === 1) || users[0];
  const userName = currentUser ? currentUser.nameUsers : 'Usuario';

  // LISTA COMPLETA DE OPCIONES (No falta ninguna)
  const menuItems = [
    {
      id: 'nav',
      title: 'Navegación',
      description: 'Guía paso a paso',
      icon: '🧭',
      path: '/navigation',
      gradient: '' // El estilo lo maneja el CSS global ahora
    },
    {
      id: 'loc',
      title: 'Mi Ubicación',
      description: '¿Dónde estoy?',
      icon: '📍',
      path: '/location',
      gradient: ''
    },
    {
      id: 'places',
      title: 'Lugares',
      description: 'Sitios guardados',
      icon: '⭐',
      path: '/places',
      gradient: ''
    },
    {
      id: 'sos',
      title: 'Emergencia',
      description: 'Ayuda SOS',
      icon: '🚨',
      path: '/emergency-contacts',
      gradient: ''
    },
    {
      id: 'incidents',
      title: 'Incidencias',
      description: 'Reportar alertas',
      icon: '⚠️',
      path: '/incidents',
      gradient: ''
    },
    {
      id: 'id',
      title: 'Mi Tarjeta',
      description: 'Datos médicos',
      icon: '🪪',
      path: '/view-card',
      gradient: ''
    },
    {
      id: 'history',
      title: 'Historial',
      description: 'Rutas pasadas',
      icon: '🕒',
      path: '/history',
      gradient: ''
    },
    {
      id: 'support',
      title: 'Ayuda',
      description: 'Tutoriales',
      icon: '🦮',
      path: '/support',
      gradient: ''
    },
    {
      id: 'profile',
      title: 'Mi Perfil',
      description: 'Gestionar mi cuenta',
      icon: '👤',
      path: '/profile',
      gradient: ''
    },
    {
      id: 'settings',
      title: 'Ajustes',
      description: 'Configuración',
      icon: '⚙️',
      path: '/settings',
      gradient: ''
    },
  ];

  // Saludo inicial al cargar la pantalla
  useEffect(() => {
    const timer = setTimeout(() => {
      speak(`Bienvenido a OPEN BLIND, ${userName}. Estás en el menú principal. Desliza para ver las opciones.`);
    }, 1200);
    return () => clearTimeout(timer);
  }, [speak, userName]);

  const handleNavigate = (path: string) => {
    // Feedback de voz opcional antes de navegar
    // speak('Abriendo opción'); 
    navigate(path);
  };

  return (
    <div className="min-h-screen flex flex-col safe-area overflow-hidden bg-main transition-colors duration-500">

      {/* 1. Header Mejorado con Logo Grande Animado */}
      <header className="px-6 pt-8 pb-4 flex items-center justify-between z-20">
        <div>
          {/* Logo usando emoji como placeholder */}
          <div className="relative inline-block group">
            <div
              className="h-20 w-20 rounded-full mb-4 flex items-center justify-center text-5xl border-4 border-white/20 shadow-2xl transition-transform duration-500 ease-out transform group-hover:scale-110 group-hover:rotate-6 bg-linear-to-br from-purple-600 to-blue-500"
              style={{ animation: 'pulse-soft 3s infinite' }}
            >
              👁️
            </div>
          </div>

          <h1 className="text-3xl font-black tracking-tight text-main leading-none mt-2">
            Bienvenido <span className="text-gradient">{userName}</span>
          </h1>
        </div>

        {/* Botón de Tema (Sol/Luna) alineado arriba */}
        <div className="transform scale-90 -mt-10">
          <ToggleThemeButton />
        </div>
      </header>

      {/* 2. Área Central: Carrusel */}
      <main className="flex-1 flex flex-col justify-center pb-20 fade-in-up">
        <div className="pl-6 mb-2 opacity-60 text-sm font-medium">
          Selecciona una opción:
        </div>

        {/* Componente Carrusel con todas las opciones */}
        <DashboardCarousel items={menuItems} onNavigate={handleNavigate} />
      </main>

      {/* 3. Botón Flotante de Micrófono (Fijo) */}
      <button
        className="floating-button"
        onClick={() => speak("Escuchando comandos...")}
        aria-label="Activar comandos de voz"
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px', // Alineado a la derecha estilo Material Design o iOS moderno
          zIndex: 50
        }}
      >
        🎙️
      </button>

    </div>
  );
};

export default HomePage;