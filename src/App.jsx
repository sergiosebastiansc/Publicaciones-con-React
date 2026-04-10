import { useState } from 'react';
import ModoClaro from './ModoClaro';
import PostsList from './PostsList';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  const toggleMode = () => {
    setIsDarkMode(!isDarkMode);
  };
  return (

    
    // Contenedor principal con padding
    <div className={`min-vh-100 d-flex flex-column ${!isDarkMode ? 'light-mode' : ''}`}> 
    {/* Cambiar a modo claro */}
      <ModoClaro isDarkMode={isDarkMode} toggleMode={toggleMode} />
      {/* barra en inicio */}
      <header className="py-3 border-bottom border-gold shadow-sm" style={{ backgroundColor: 'var(--dark-card)' }}>
        <div className="container d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center">
            {/* logo */}
            <span className="fs-2 me-2" style={{ color: 'var(--gold-primary)' }}>✦</span>
            <h1 className="h3 mb-0 fw-bold" style={{ color: 'var(--gold-primary)', letterSpacing: '1px' }}>
                GOLDEN<span className="fw-light text-light">POSTS</span>
            </h1>
          </div>
        </div>
      </header>

      {/* Contenido Principal tarjjeta*/}
      <main className="flex-grow-1 pt-5">
        <div className="container">
          <div className="row justify-content-center text-center mb-5">
            <div className="col-lg-8">
              {/* Título principal */}
              <h2 className="display-4 fw-bold mb-3" style={{ color: 'var(--gold-light)', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
                Fragmentos del Archivo Antiguo
              </h2>
              {/* Texto */}
              <p className="lead  mx-auto" style={{ maxWidth: '600px' }}>
                Explora las primeras 10 inscripciones recuperadas del Lorem Ipsun. Cada tarjeta representa un pensamiento indexado en el flujo del tiempo digital.
              </p>
              {/* Línea divisoria */}
              <hr className="w-25 mx-auto border-gold opacity-75 mt-4" />
            </div>
          </div>

          <PostsList />
        </div>
      </main>

      {/* Footer */}
      <footer className="py-3 mt-auto border-top border-gold text-center" style={{ backgroundColor: 'var(--dark-card)' }}>
        <div className="container">
          <p className=" mb-0 small">
            Golden Posts Generation © {new Date().getFullYear()} Todos los derechos reservados 
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;