import { useState, useEffect } from 'react';

const PostsList = () => {
  // posts: almacenará el arreglo de publicaciones
  const [posts, setPosts] = useState([]);
  
  // Estados para loading y error
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Efectos y consumo de API
  useEffect(() => {
    //  función asíncrona dentro del efecto
    const fetchPosts = async () => {
      try {
        setLoading(true); // Iniciar carga
        
        //Limitar primeras 10 publicaciones
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10');
        
        // Verificar si respuesta es correcta 
        if (!response.ok) {
          throw new Error(`Error en la petición: ${response.status} ${response.statusText}`);
        }
        const data = await response.json();
        
        // Guardar datos en el estado
        setPosts(data);
        setError(null); // Limpiar cualquier errror previo
      } catch (err) {
        // Capturar cualquier error 
        console.error("Error fetching posts:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '200px' }}>
        {/* Spinner dorado del Bootstrap */}
        <div className="spinner-border text-gold" role="status">
          <span className="visually-hidden">Cargando publicaciones...</span>
        </div>
        <span className="ms-3 text-gold fs-5">Cargando el Grimorio...</span>
      </div>
    );
  }

  // Renderizado condicional para Error
  if (error) {
    return (
      <div className="alert alert-danger border-danger bg-dark text-danger mt-4" role="alert">
        <h4 className="alert-heading">¡Error del Alquimista!</h4>
        <p>No pudimos recuperar las publicaciones antiguas.</p>
        <hr />
        <p className="mb-0">Detalles: {error}</p>
      </div>
    );
  }

  // Renderización de datos
  return (
    <div className="container mt-4 mb-5">
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {/* generar una tarjeta por cada uno */}
        {posts.map((post) => (
          <div className="col" key={post.id}>
            {/* cards custom de bootstrap */}
            <div className="card h-100 card-custom shadow">
              <div className="card-body d-flex flex-column">
                <div className="d-flex justify-content-between align-items-start mb-2">
                    {/* ID del post con estilo dorado */}
                    <span className="badge bg-outline-gold border border-gold text-gold rounded-pill px-3 py-2">
                        #{post.id}
                    </span>
                </div>
                {/* Título del Post  */}
                <h5 className="card-title card-title-gold fw-bold mb-3">{post.title}</h5>
                {/* Cuerpo */}
                <p className="card-text text-light flex-grow-1">{post.body}</p>
              </div>
              <div className="card-footer bg-transparent border-top-0 d-flex justify-content-end pb-3">
                  {/* Botón puramente estético con estilo dorado que no hace nada xD */}
                  <button className="btn btn-outline-warning btn-sm border-gold text-gold">
                      Leer fragmento
                  </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostsList;