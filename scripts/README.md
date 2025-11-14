# Documentación de la carpeta `/scripts`

Esta carpeta contiene todo el código **JavaScript** responsable de la interactividad y la lógica del sitio web.

---

## Organización de archivos

Para mantener el código organizado, la lógica se separa en archivos según su funcionalidad:

- **`main.js`**  
  Contiene la lógica global que se aplica a todo el sitio.  
  - *Funcionalidad común:* Control del menú de navegación móvil, animaciones del header, manejo del tema oscuro/claro, etc.

- **`activities.js`**  
  Contiene la lógica específica para los elementos interactivos de las unidades.  
  - *Funcionalidad común:* Lógica de los cuestionarios, validación de respuestas de los ejercicios, manejo de actividades de arrastrar y soltar (*drag and drop*), etc.

---

## Adiciones futuras de fuciones

Si se necesita añadir una nueva funcionalidad compleja (ejemplo: un carrusel), se debe crear un archivo dedicado (ejemplo: `carousel.js`) y cargarlo únicamente en las páginas donde sea necesario.