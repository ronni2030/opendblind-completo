/**
 * ThemeContext
 * Soporte para:
 * - Modo claro
 * - Modo oscuro
 * - (Preparado) Alto contraste
 * - Persistencia en localStorage
 * - Compatible con CSS por data-theme
 */

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';

/* =======================
   Tipos
======================= */
export type ThemeMode = 'light' | 'dark';

interface ThemeContextType {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
}

/* =======================
   Contexto
======================= */
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/* =======================
   Hook
======================= */
export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme debe usarse dentro de ThemeProvider');
  }
  return context;
};

/* =======================
   Provider
======================= */
interface Props {
  children: ReactNode;
}

export const ThemeProvider: React.FC<Props> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeMode>('dark');

  /* Cargar preferencia guardada */
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as ThemeMode | null;
    if (savedTheme) {
      setThemeState(savedTheme);
    }
  }, []);

  /* Aplicar tema al HTML */
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  /* Cambiar tema */
  const setTheme = (newTheme: ThemeMode) => {
    setThemeState(newTheme);

    // Feedback de voz (opcional)
    if ('speechSynthesis' in window) {
      const text =
        newTheme === 'dark'
          ? 'Modo oscuro activado'
          : 'Modo claro activado';

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
    }
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
