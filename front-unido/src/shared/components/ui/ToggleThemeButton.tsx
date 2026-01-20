import React from 'react';
import { useTheme } from '../../contexts/ThemeContext'; // Ajusta la ruta a tu contexto

export const ToggleThemeButton = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="w-12 h-12 rounded-full glass-panel flex items-center justify-center text-xl hover:bg-white/10 active:scale-90 transition-transform"
      aria-label="Cambiar tema"
    >
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
  );
};