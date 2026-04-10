// src/components/ThemeSwitcher.jsx
const ThemeSwitcher = ({ isDarkMode, toggleMode }) => {
  return (
    <button 
      onClick={toggleMode} 
      className={`btn mode-toggle ${isDarkMode ? 'btn-warning' : 'btn-dark'}`}
      title={isDarkMode ? "Cambiar a Modo Claro" : "Cambiar a Modo Oscuro"}
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        zIndex: 1000,
        borderRadius: '50%',
        width: '50px',
        height: '50px',
        display: 'flex',
       
      }}
    >
      {/* Icono dinámico según el estado */}
      {isDarkMode ? '☀️' : '🌙'}
    </button>
  );
};

export default ThemeSwitcher;