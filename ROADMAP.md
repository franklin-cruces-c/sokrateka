# Roadmap y Requerimientos — Sokrateka

Hoja de ruta para evolucionar **Sokrateka** como una plataforma educativa modular, manteniendo la arquitectura actual (**HTML5, CSS3 y JavaScript puro**, estático y gratuito en **GitHub Pages**).

La plataforma se organiza en **secciones de contenido** (Atlas, Matemáticas y futuras áreas) y una capa **transversal de juegos y experiencia educativa** compartida por todas ellas.

---

## Secciones de Sokrateka

### 1. Atlas (Geografía)

#### Geografía de España (nuevos niveles)
- **Comunidades y ciudades autónomas**:
  - Polígonos en el mapa interactivo (17 comunidades + Ceuta y Melilla).
  - Capital de cada comunidad/ciudad autónoma.
  - Ficha informativa: bandera/escudo, población, superficie, provincias que la integran y lenguas cooficiales.
- **Provincias de España**:
  - Capa seleccionable con las 50 provincias (+ Ceuta y Melilla).
  - Capital de cada provincia.
  - Modo de exploración filtrando por comunidad autónoma.

#### Geografía mundial (atlas completo)
- **Ciudades principales del mundo**:
  - Agrupadas jerárquicamente por **continente** y **país**.
  - Marcadores en el mapa con filtro por relevancia (capitales, grandes urbes, ciudades históricas/culturales).
  - Ficha básica: país, población aproximada, río/costa cercano y dato curioso para niños.
- **Geografía física**:
  - **Océanos y mares principales**: capas/etiquetas interactivas con profundidad media, superficie y localización.
  - **Ríos principales**: trazados (GeoJSON / polilíneas) con longitud, nacimiento, desembocadura y países que atraviesan.
  - **Sistemas montañosos y picos**: zonas/líneas de cordilleras (Andes, Himalaya, Alpes, Pirineos, Rocosas, Atlas, etc.) y cumbre más alta.
- **Integración de capas en un solo atlas**:
  - Selector unificado de capas (Político, Capitales, Ciudades, Relieve/Montañas, Ríos, Océanos, España).
  - Posibilidad de activar/desactivar varias capas a la vez desde el mapa principal (`Atlas/paises.html`).

#### Datos recomendados para el Atlas (sin backend)
- **España (GeoJSON estático)**: polígonos de comunidades autónomas y provincias servidos como archivos `.json` locales dentro del repo (p. ej. `Atlas/data/`).
- **Geografía física**: GeoJSON ligeros de ríos, océanos y cordilleras (derivados de Natural Earth).
- **Ciudades principales**: archivo JSON local organizado por continente y país.
- **Fallback local**: cachear/empaquetar datos básicos de países para evitar que la app deje de cargar si una API externa falla o cambia sus límites.

---

### 2. Matemáticas (primera nueva sección)

Módulo en carpeta `Matematicas/`, enlazado desde el menú lateral de `index.html`:

- **Operaciones básicas por niveles**:
  - Sumas, restas, multiplicaciones y divisiones.
  - Dificultad progresiva (1 cifra, 2 cifras, con llevadas, cálculo mental).
- **Tablas de multiplicar**:
  - Práctica guiada por tabla (1 al 12).
  - Repaso específico de fallos.
- **Fracciones, decimales y porcentajes**:
  - Comparación visual (tartas/barras) y equivalencias.
  - Operaciones sencillas y conversión fracción ↔ decimal ↔ porcentaje.
- **Geometría básica**:
  - Reconocimiento de figuras planas y cuerpos 3D.
  - Perímetros, áreas y tipos de ángulos de forma visual e interactiva.
- **Problemas y lógica**:
  - Problemas cotidianos adaptados por edad.
  - Series numéricas, reloj/horas, dinero (euros/céntimos) y unidades de medida.

---

### 3. Otras secciones futuras

- **Lengua y lectura**: ortografía, sinónimos/antónimos, acentuación, comprensión lectora.
- **Ciencias Naturales**: cuerpo humano, sistema solar, animales, ecosistemas, ciclo del agua.
- **Historia**: líneas del tiempo interactivas, civilizaciones y personajes históricos.
- **Idiomas**: vocabulario visual y frases básicas (ES/EN y otros idiomas).

---

## Capa Transversal · Juegos y Experiencia Educativa

Los juegos no pertenecen a una única sección, sino que forman un **motor y espacio común** (p. ej. `Juegos/` o `Retos/`) reutilizable por Atlas, Matemáticas y cualquier futura área:

- **Mecánicas comunes**:
  - Multijugador por turnos (1–3 jugadores) con nombres configurables.
  - Bilingüe (ES/EN) sincronizado con el selector global del portal.
  - Temporizador, límite de preguntas y niveles de dificultad (fácil, medio, avanzado).
  - Registro de errores por jugador y pantalla de recomendaciones de estudio.
  - Guardado y reanudación de partidas en `localStorage`.
- **Tipos de juego reutilizables**:
  - **Quiz de opción múltiple**: banderas, capitales, tablas de multiplicar, vocabulario, fechas, etc.
  - **Identificación visual/mapa**: señalar en el mapa el país, capital, comunidad, provincia, río, montaña u océano; o reconocer figuras geométricas/partes del cuerpo.
  - **Emparejamiento**: comunidad ↔ capital, provincia ↔ capital, fracción ↔ decimal, sinónimo ↔ antónimo.
  - **Reto contrarreloj / cálculo mental**: rachas de respuestas rápidas.
- **Sistema global de progreso y motivación**:
  - Logros y medallas transversales (guardados en `localStorage`).
  - Sonidos de retroalimentación (acierto/error/celebración, configurable).
  - Temas culturales transversales (monumentos, animales, alimentos típicos por región).
  - Modo de impresión para actividades offline (mapas mudos, fichas de cálculo, ejercicios).
  - Sincronización entre dispositivos *(opcional futuro)*: requeriría backend o exportación/importación de progreso en JSON.

---

## Orden sugerido de implementación

1. **Atlas**: crear `Atlas/data/` y añadir capas de **España** (comunidades/ciudades autónomas y provincias + capitales), **océanos, ríos, montañas** y **principales ciudades del mundo**.
2. **Matemáticas**: crear `Matematicas/` y enlazarla en `index.html`, empezando por **Tablas de multiplicar** y **Operaciones básicas**.
3. **Juegos transversales**: extraer la lógica compartida de `Atlas/banderasJuego.js` (turnos, idioma, `localStorage`, errores y resumen) hacia un módulo común reutilizable por Atlas, Matemáticas y futuras secciones.
4. **Expansión**: añadir geometría/fracciones visuales, nuevos tipos de juego (emparejamiento, señalización en mapa), medallas globales y modo impresión.
