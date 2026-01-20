export const AppHeader = () => {
  return (
    // Agregamos estilos inline simples (flex) para que el logo y el texto queden alineados al centro
    <header 
      className="openblind-header" 
      style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        gap: '12px' 
      }}
    >
      {/* Logo usando emoji como placeholder */}
      <div 
        style={{ 
          height: '40px',
          width: '40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '32px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '50%',
          boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
        }} 
      >
        👁️
      </div>

      <h1>OpenBlind</h1>
    </header>
  );
};