import React, { useState, useRef } from 'react';
import './DashboardCarousel.css';

interface CarouselItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  path: string;
  colorClass?: string; // Para dar un tinte de color opcional
}

interface Props {
  items: CarouselItem[];
  onNavigate: (path: string) => void;
}

export const DashboardCarousel: React.FC<Props> = ({ items, onNavigate }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Detectar qué tarjeta está visible al hacer scroll
  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollPosition = scrollRef.current.scrollLeft;
      const width = scrollRef.current.offsetWidth;
      // Calculamos el índice basado en el scroll (aproximado)
      const index = Math.round(scrollPosition / (width * 0.8)); // 0.8 por el ancho del item
      // Ajuste simple para asegurar límites
      const safeIndex = Math.min(Math.max(index, 0), items.length - 1);
      setActiveIndex(safeIndex);
    }
  };

  return (
    <div className="flex flex-col w-full h-full">
      
      {/* Carrusel Deslizable */}
      <div 
        className="carousel-container" 
        ref={scrollRef} 
        onScroll={handleScroll}
      >
        {items.map((item, index) => (
          <div key={item.id} className="carousel-item">
            <button
              onClick={() => onNavigate(item.path)}
              className={`carousel-card glass-panel text-left group hover:border-purple-400/50 transition-all ${
                index === activeIndex ? 'scale-100 opacity-100' : 'scale-95 opacity-70'
              }`}
            >
              {/* Contenido Superior */}
              <div className="z-10">
                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-4xl mb-4 backdrop-blur-md shadow-inner">
                  {item.icon}
                </div>
                <h3 className="text-3xl font-bold text-white mb-2 leading-tight">
                  {item.title}
                </h3>
                <p className="text-purple-200 text-lg font-medium leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Botón visual "Ir" */}
              <div className="mt-auto z-10">
                <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 text-white font-bold backdrop-blur-sm group-hover:bg-purple-600 transition-colors">
                  Abrir {item.title} →
                </span>
              </div>

              {/* Icono decorativo fondo */}
              <div className="bg-icon">{item.icon}</div>
            </button>
          </div>
        ))}
      </div>

      {/* Indicadores (Puntitos) */}
      <div className="carousel-indicators">
        {items.map((_, index) => (
          <div 
            key={index} 
            className={`indicator ${index === activeIndex ? 'active' : ''}`}
          />
        ))}
      </div>
    </div>
  );
};