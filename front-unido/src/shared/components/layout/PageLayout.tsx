import React from 'react';
import { useNavigate } from 'react-router-dom';

interface PageLayoutProps {
  children: React.ReactNode;
  title?: string;
  showBack?: boolean;
}

export const PageLayout: React.FC<PageLayoutProps> = ({
  children,
  title,
  showBack = true
}) => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen pb-24 px-4 pt-4 safe-area">

      {/* Header Flotante Glass */}
      <header className="flex items-center justify-between mb-8 z-50 sticky top-4">
        <div className="glass-panel px-4 py-3 flex items-center gap-4 w-full">
          {showBack && (
            <button
              onClick={() => {
                if (window.history.length <= 2) {
                  navigate('/');
                } else {
                  navigate(-1);
                }
              }}
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-xl hover:bg-white/20 transition-all active:scale-90"
            >
              ←
            </button>
          )}
          {title && (
            <h1 className="text-xl font-bold tracking-wide text-white drop-shadow-md flex-1 text-center mr-10">
              {title}
            </h1>
          )}
        </div>
      </header>

      {/* Contenido con Animación */}
      <main className="flex-1 fade-in-up">
        {children}
      </main>

    </div>
  );
};