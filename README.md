# Proyecto REDA - Página Web

Este repositorio contiene el código fuente del Recurso Educativo Digital Abierto REDA que consiste en una página web educativa utilizando **HTML5**, **CSS3**, **JavaScript** y el framework **Svelte 5**.

El objetivo es proporcionar un recurso de aprendizaje abierto que no solo explique la teoría, sino que también ofrezca elementos de contextualización, actividades prácticas y evaluativas de forma interactiva.

---

## Estructura de directorios

El proyecto está organizado en las siguientes carpetas principales para una clara separación según la finalidad:

- **/unidades**  
  Contiene las páginas HTML de cada unidad temática. Cada unidad se encuentra en su propia subcarpeta para mantener el contenido modular y aislado.

- **/styles**  
  Contiene todos los archivos de estilos CSS, organizados bajo una arquitectura modular. El punto de entrada principal es `main.css`.

- **/scripts**  
  Contiene los archivos JavaScript que añaden interactividad y lógica al sitio.

- **/assets**  
  Contiene todos los recursos estáticos como imágenes (`/images`), fuentes tipográficas (`/fonts`) e iconos (`/icons`).

---

## Convenciones de nomenclatura

Para mantener la consistencia y evitar errores entre diferentes sistemas operativos, el proyecto sigue estas reglas:

- **Carpetas y archivos**  
  Se utiliza `kebab-case` (todo en minúsculas y palabras separadas por guiones).  
  - *Ejemplos:* `unidad-1`, `contenido-teorico.html`.

- **Archivos CSS parciales**  
  Los archivos CSS que están destinados a ser importados en otro archivo comienzan con un guion bajo (`_`).  
  - *Ejemplo:* `_variables.css`.

- **Variables y funciones JS**  
  Se utiliza `camelCase` siguiendo el estándar de JavaScript.  
  - *Ejemplo:*  
    ```javascript
    function calcularNotaFinal() {
      // lógica de cálculo
    }
    ```

---