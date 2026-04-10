# 🌟 Golden Posts - React + Bootstrap
![CSS](https://img.shields.io/badge/CSS3-Styling-blue?style=for-the-badge\&logo=css3)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-purple?style=for-the-badge\&logo=bootstrap)
![JavaScript](https://img.shields.io/badge/JavaScript-DOM-yellow?style=for-the-badge\&logo=javascript)
![React](https://img.shields.io/badge/react%20-%2320232a.svg?&style=for-the-badge&logo=react&logoColor=%2361DAFB)

Una aplicación elegante y responsiva construida con **React 19** y **Vite**, que consume datos de la API **JSONPlaceholder**. El proyecto destaca por su estética "Premium" en tonos dorados y la implementación de un sistema dinámico de cambio de tema (Dark/Light Mode).

---

## 🚀 Características Principales

* **Consumo de API REST:** Uso de `useEffect` y `fetch` (async/await) para obtener y renderizar publicaciones externas.
* **Manejo de Estados Críticos:** Gestión de estados de carga (`loading`) y errores (`error`) para una UX robusta.
* **Modo Claro/Oscuro Modular:** Implementación de un componente independiente para el cambio de tema utilizando variables CSS y persistencia visual.
* **Diseño UI/UX:** Interfaz construida con **Bootstrap 5**, personalizada con una paleta de colores dorada metálica y efectos de elevación en tarjetas.
* **Optimización de Datos:** Filtrado de resultados para mostrar únicamente los primeros 10 elementos, mejorando el rendimiento.

---

## 🛠️ Stack Tecnológico

* **Framework:** [React.js](https://reactjs.org/)
* **Build Tool:** [Vite](https://vitejs.dev/)
* **Estilos:** [Bootstrap 5](https://getbootstrap.com/) + CSS3 Custom (Variables & Keyframes)
* **API:** [JSONPlaceholder](https://jsonplaceholder.typicode.com/)

---

## 📦 Instalación y Uso

1.  **Clonar el repositorio:**
    ```bash
    git clone [https://github.com/tu-usuario/golden-posts.git](https://github.com/tu-usuario/golden-posts.git)
    ```
2.  **Instalar dependencias:**
    ```bash
    npm install
    ```
3.  **Ejecutar en modo desarrollo:**
    ```bash
    npm run dev
    ```

---

## 📖 Arquitectura de Componentes

### Theme Management
El componente `ModoClaro` actúa como un disparador que propaga los cambios a través de una clase global en el contenedor raíz, permitiendo que las variables CSS definan el entorno visual.

### Data Fetching
El componente `PostsList` encapsula la lógica de comunicación con el servidor, transformando los datos brutos de la API en una interfaz de usuario pulida.manteniendo el código de la landing page (`App.jsx`) limpio y enfocado en la estructura.

## 🧠 Lógica de Implementación
Gestión de Estados :

`posts`: Un estado de tipo Array que almacena la fuente de verdad de los datos.

`loading`: Un estado Booleano que controla la retroalimentación visual (Spinner) para evitar el "salto de contenido" antes de que los datos lleguen.

`error`: Un estado de tipo String/Object que captura excepciones de red (404, 500 o fallos de conexión), permitiendo una recuperación elegante de la interfaz.

Ciclo de Vida con `useEffect`:
Se implementó un hook de efecto con un arreglo de dependencias vacío [] para asegurar que la petición se realice únicamente al montar el componente, optimizando el consumo de recursos y evitando bucles infinitos de renderizado.

Consumo Eficiente de API:
Se utilizó el motor de fetch nativo con la sintaxis moderna async/await. Para optimizar la carga inicial y el renderizado en el cliente, se aplicó un filtro mediante parámetros de URL (?_limit=10), delegando la restricción de datos al servidor.

---

## ✒️ Autor
**Sergio Sebastián Salinas Campos** *Desarrollador Full Stack JavaScript*
