# Documentación de la carpeta `/units`

Esta carpeta es el corazón del contenido educativo. Cada subcarpeta representa una unidad temática completa.

---

## Estructura de cada unidad

Cada unidad sigue una estructura de archivos consistente para facilitar la navegación y la creación de nuevo contenido.  
Una carpeta de unidad (ejemplo: `unidad-1`) debe contener los siguientes archivos:

- **`index.html`**  
  Incluye toda la información de la unidad 1 tales como: elementos de contextualización, contenidos temáticos, actividades de ejercitación y práctica, y dado el caso, la evaluación sumativa de toda la unidad 1
  La página de inicio o "portada" de la unidad. Presenta el tema, los objetivos de aprendizaje y enlaza a las demás secciones.

- **`contenido.html` (opcional)**  
  Contiene el material teórico principal de la unidad (textos, imágenes, videos, ejemplos de código).

- **`actividad.html` (opcional)**  
  Contiene las actividades prácticas, ejercicios, cuestionarios y/o la evaluación final de la unidad.

---

## Cómo añadir una unidad nueva

1. Crear una nueva carpeta con el formato `unidad-X` (ejemplo: `unidad-4`).
2. Dentro de la nueva carpeta, crear los archivos base:  
   - `index.html`  
   - `contenido.html`  
   - `actividad.html`
3. Añadir el contenido correspondiente a cada archivo.
4. Asegurarse de enlazar la nueva unidad desde la página principal del sitio (`/src/index.html`) o el menú de navegación.