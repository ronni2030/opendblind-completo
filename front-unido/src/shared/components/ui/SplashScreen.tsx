import React from 'react';
// Importamos el logo. Ajusta la ruta si es necesario.
import logoData from '../../../assets/logo.png';

export const SplashScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-main transition-colors duration-500">
      
      {/* Contenedor de la animación */}
      <div className="animate-pulse flex flex-col items-center">
        
        {/* Tu Logo Circular y Grande */}
        <img 
          src={logoData} 
          alt="OpenBlind Loading" 
          className="h-42 w-42 rounded-full object-cover border-4 border-white/20 shadow-[0_0_50px_rgba(124,58,237,0.5)] mb-6 animate-bounce"
          style={{ animationDuration: '2s' }} 
        />
        
        {/* Texto de carga opcional */}
        <h2 className="text-2xl font-bold tracking-widest text-main opacity-80 animate-pulse">
          OPENBLIND
        </h2>
        
        <p className="text-sm text-main opacity-50 mt-2">
          Cargando entorno...
        </p>
      </div>
    </div>
  );
};