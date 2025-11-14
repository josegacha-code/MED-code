# Documentación de la carpeta `/styles`

Esta carpeta contiene todos los archivos CSS del proyecto. Se utiliza una arquitectura modular para que los estilos sean fáciles de mantener, escalar y depurar.

---

## Arquitectura CSS

La estrategia se basa en un único punto de entrada: `main.css`.  
Este archivo **no contiene reglas CSS**, sino que utiliza la directiva `@import` para unir todos los "parciales" en el orden correcto de cascada (de lo general a lo específico).

OJO: El único archivo que debe enlazarse en los documentos HTML es `main.css`.

---

## Descripción de archivos parciales

Cada archivo parcial tiene una finalidad única:

- **`_variables.css`**  
  Define todas las variables CSS globales del sitio.  
  - *Contenido típico:* Paleta de colores (`--color-primario`), familias tipográficas (`--font-principal`), tamaños de fuente, espaciados estándar, etc.

- **`_base.css`**  
  Contiene estilos de reseteo (reset) y estilos base para etiquetas HTML.  
  - *Contenido típico:* `box-sizing: border-box;`, estilos para `body`, `h1-h6`, `p`, `a`, `ul`, etc.

- **`_layout.css`**  
  Estilos para los componentes principales de la maquetación de la página.  
  - *Contenido típico:* Estilos para `header`, `footer`, `nav`, `main`, y clases de rejilla (grid) o flexbox.

- **`_components.css`**  
  Estilos para elementos de interfaz reutilizables.  
  - *Contenido típico:* Estilos para `.button`, `.card`, `.modal`, `.accordion`, etc.

- **`_pages.css`**  
  Estilos específicos que solo aplican a una página o sección particular y que no pueden ser generalizados en otro archivo.

---

## Cómo añadir nuevos estilos

Antes de añadir una nueva regla CSS, debemos preguntarnos:  
**"¿A qué parte pertenece lógicamente?"**  

Añadirla en el archivo parcial correspondiente para mantener el orden y coherencia de la arquitectura CSS.