# Portafolio de Antonio Fornell

Sitio web estático y multipágina que presenta el perfil profesional de Antonio Fornell, especializado en diseño web, UX/UI, diseño gráfico y maquetación editorial.

El proyecto está desarrollado con **HTML5, CSS3 y JavaScript** sin frameworks ni herramientas de compilación.

## Vista general

El portafolio incluye las siguientes secciones:

- **Inicio:** presentación profesional, proyectos destacados y servicios.
- **Diseño digital:** proyectos de rebranding y desarrollo web para Renault y Pixar.
- **Diseño editorial:** catálogos, publicaciones y piezas editoriales para Cosentino y Ávila:Dos.
- **Sobre mí:** trayectoria, formación y descarga del currículum.
- **Contacto:** disponibilidad laboral, modalidad preferente y datos de contacto.

## Estructura del proyecto

```text
PORTFOLIO WEB
├── index.html              # Página de inicio
├── digital.html            # Proyectos de diseño digital
├── edit.html               # Proyectos de diseño editorial
├── about.html              # Perfil y trayectoria profesional
├── contact.html            # Página de contacto
├── css/
│   ├── index.css
│   ├── digital.css
│   ├── edit.css
│   ├── about.css
│   └── contact.css
├── js/
│   ├── index.js
│   ├── digital.js
│   ├── edit.js
│   ├── about.js
│   └── contact.js
├── assets/
│   ├── cv-portfolio.pdf
│   ├── profile-about.png
│   ├── email.svg
│   ├── linkedin.svg
│   ├── github.svg
│   └── imágenes de proyectos
├── .vscode/
│   └── settings.json
└── README.md
```

## Páginas y contenido

### Inicio

`index.html` presenta la identidad profesional y permite acceder a los proyectos y servicios de diseño web, UX/UI, diseño gráfico y editorial.

### Diseño digital

`digital.html` muestra dos proyectos principales:

- Rebranding digital de Renault.
- Rebranding web de Pixar Animation Studios.

Las galerías utilizan lightboxes que amplían las imágenes al hacer clic sobre ellas.

### Diseño editorial

`edit.html` incluye proyectos editoriales para Cosentino y Ávila:Dos. Las piezas mostradas son catálogos y publicaciones maquetadas con atención a la retícula, tipografía y control de preimpresión.

### Sobre mí

`about.html` describe la trayectoria, formación y disponibilidad profesional de Antonio Fornell. Incluye un enlace directo al PDF del currículum.

### Contacto

`contact.html` contiene un formulario con campos para nombre, correo electrónico, modalidad o rol y descripción del proyecto. El botón **Enviar mensaje** forma parte del propio `<form>` y usa `type="submit"`. También ofrece acceso al CV y enlaces de redes sociales en el pie de página.

## Interacciones JavaScript

Todos los scripts se ejecutan dentro de una IIFE y usan modo estricto. La funcionalidad compartida incluye:

- Alternancia del menú desplegable en dispositivos reducidos.
- Alternancia de la clase `isOpen` en el botón de contenido.
- Cambio visual de los enlaces al pasar el cursor.
- Apertura y cierre de lightboxes en las páginas digitales y editoriales.

Las clases dinámicas se representan mediante las reglas CSS `isVisible`, `isOpen` e `isActive`.

Los scripts de `index.js`, `about.js` y `contact.js` gestionan la navegación y los efectos de menú. Los scripts de `digital.js` y `edit.js` añaden la lógica de galerías.

## Ejecución local

No es necesario instalar dependencias ni ejecutar un proceso de compilación.

Se puede abrir `index.html` directamente en el navegador o iniciar un servidor local desde la raíz del proyecto:

```bash
python3 -m http.server 8000
```

Después, abrir `http://localhost:8000` en el navegador.

## Recursos externos

- Las tipografías **Cinzel**, **Montserrat** y **Rubik** se cargan desde Google Fonts.
- Los enlaces de LinkedIn, GitHub y correo abren servicios externos.
- Las imágenes y el CV se sirven localmente desde `assets/`.

## Limitaciones actuales

- El proyecto no utiliza un sistema de rutas ni un framework frontend.
- El formulario de `contact.html` utiliza `action="#"` y todavía no está conectado a un servicio que envíe los datos a ningún servidor.
- No hay pruebas automatizadas ni proceso de validación configurado.
- Google Fonts requiere conexión a internet para mostrar las tipografías externas.

## Autor

Antonio Fornell  
Diseñador multidisciplinar — Web, UX/UI y Diseño Editorial
