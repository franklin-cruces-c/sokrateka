# Sokrateka

Aplicación educativa para niños con secciones modulares (**Atlas de Geografía**, **Matemáticas**) y juegos interactivos, alojada gratis en GitHub Pages (HTML, CSS y JavaScript puro).

## 🌍 Características

### Módulo de Geografía
- **Mapa interactivo mundial** (`Atlas/paises.html`) usando Leaflet.js:
  - Bandera y nombre localizado (ES/EN)
  - Población y área formateados
  - Idiomas oficiales y moneda
  - Enlace a Wikipedia
  - Filtros por continente (Europa, África, Américas, Asia, Oceanía, Mundo)
  - Mostrar/ocultar nombres de países y reiniciar vista inicial
  - Popups arrastrables y marcadores para 28 microestados (Vaticano, Mónaco, etc.)
- **Mapa de Europa y capitales** (`Atlas/capitales.html`):
  - Mostrar/ocultar nombres de países y capitales en el mapa
  - Soporte para Kosovo y Ciudad del Vaticano

### Módulo de Matemáticas
- **Tablas de multiplicar** (`Matematicas/matematicas.html`):
  - Estudio interactivo de las tablas del 1 al 12 (hasta ×10 o ×12)
  - Opción para ocultar resultados y destaparlos uno a uno
- **Práctica de operaciones**:
  - Multiplicación, suma, resta, división y modo mixto
  - Tres niveles de dificultad (Fácil, Medio, Avanzado) y opción de tabla fija
  - Contador de aciertos, racha, total y lista de repaso en `localStorage`
  - Bilingüe (ES/EN) sincronizado con el selector global del portal

### Juego de Memoria de Banderas
- **Multijugador** (1-3 jugadores) con entrada de nombres dinámica según el modo
- **Bilingüe** (Español/Inglés) sincronizado con el selector global del portal
- **Configuración personalizable**:
  - Filtro por continente (con distractores del mismo continente)
  - Límite de tiempo (sin límite, 3 min, 5 min)
  - Número de banderas (10, 20, ilimitado)
- **Mecánica de juego**:
  - Turn-based: identificar país por su bandera
  - Retroalimentación visual inmediata (correcto/error)
  - Opciones: ceder turno o saltar bandera
  - Sistema de puntuación por jugador
- **Aprendizaje reforzado**:
  - Registro de errores por jugador
  - Pantalla de resultados con recomendaciones de estudio personalizadas
  - Guardado y reanudación de partida en progreso (localStorage)

## 🛠️ Tecnologías Utilizadas

- **Frontend**: HTML5 Semántico, CSS3 (Flexbox/Grid), JavaScript ES6+
- **Mapas**: [Leaflet.js](https://leafletjs.com/) con capa de OpenStreetMap (mapa de Europa) y polígonos GeoJSON sobre fondo oceánico (mapa mundial)
- **Datos**: 
  - [REST Countries API](https://restcountries.com/) (datos de países, banderas, etc.)
  - GeoJSON de fronteras mundiales (github.com/johan/world.geo.json)
  - CSV de capitales de países (procesado desde D3 gallery)
- **Almacenamiento**: localStorage para persistencia de sesión
- **Hosting**: GitHub Pages

## 🚀 Cómo Ejecutar Localmente

Como es una aplicación estática, simplemente:
1. Clonar el repositorio: `git clone https://github.com/franklin-cruces-c/sokrateka.git`
2. Abrir `index.html` en cualquier navegador moderno
3. ¡Disfrutar aprendiendo!

## 📱 Despliegue

La aplicación está configurada para desplegarse automáticamente en GitHub Pages desde la rama `main`.

## 🙏 Créditos y APIs Gratuitas

- **REST Countries API**: Proporciona datos actualizados de países, banderas, poblaciones, etc.
- **OpenStreetMap**: Tiles de mapa bajo licencia ODbL
- **CartoDB**: Estilo alternativo de mapa Voyager_nolabels
- **Datos de capitales**: Procesados desde fuentes públicas
- **Imágenes de banderas**: Provistas por REST Countries API

## 🎯 Objetivo Educativo

Sokrateka busca hacer el aprendizaje de geografía divertido y accesible para niños mediante:
- Exploración autodirigida en mapas interactivos
- Refuerzo de memoria mediante juego de turnos
- Retroalimentación inmediata y positiva
- Adaptabilidad a diferentes ritmos de aprendizaje
- Bilingüismo (Español/Inglés) para apoyo lingüístico

## 🔜 Posibles Mejoras Futuras

La hoja de ruta detallada (incluyendo niveles de España, principales ciudades del mundo y geografía física) está en [ROADMAP.md](ROADMAP.md).

- Añadir modo de quiz al módulo de geografía (identificar países/capitales solicitados)
- Implementar sistema de logros o medallas
- Expandir a temas específicos (monumentos, animales, alimentos típicos por región)
- Agregar sonidos de retroalimentación (configurable)
- Modo de impresión para actividades offline
- Sincronización de progreso entre dispositivos (requiría backend)

---

*Desarrollado con ❤️ para hacer del aprendizaje una aventura.*