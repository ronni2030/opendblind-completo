import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // No mostrar el navbar si ya estamos en el Home
  if (location.pathname === '/') return null;

  return (
    <div className="fixed bottom-6 left-6 z-50">
      <button
        onClick={() => navigate('/')}
        className="glass-panel w-14 h-14 rounded-full flex items-center justify-center text-2xl hover:bg-white/10 active:scale-90 transition-transform shadow-lg"
        aria-label="Volver al Inicio"
      >
        🏠
      </button>
    </div>
  );
};