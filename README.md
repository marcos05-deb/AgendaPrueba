# Agenda Virtual

Una aplicación web moderna para gestionar contactos personales con interfaz de usuario atractiva y modo oscuro para cuidar la vista.

## Características

- 🎨 **Interfaz moderna con modo oscuro**: Diseño cuidadosamente creado para reducir la fatiga visual
- 📱 **Totalmente responsive**: Se adapta a dispositivos móviles, tablets y escritorio
- 📝 **Gestión completa de contactos**: Crear, leer, actualizar y eliminar (CRUD)
- 🔍 **Búsqueda en tiempo real**: Encuentra contactos rápidamente
- 💾 **Persistencia de datos**: Almacenamiento local (localStorage) con respaldo JSON
- 📅 **Metadatos automáticos**: Fechas de creación y actualización automáticas
- 🎯 **Validación de formularios**: Campos obligatorios y validación básica
- 🔔 **Notificaciones visuales**: Feedback inmediato de las acciones

## Estructura del Proyecto

AgendaPrueba/
├── public/
│   ├── index.html          # Página principal
│   ├── styles.css          # Estilos CSS con tema oscuro
│   └── app.js              # Lógica de la aplicación
├── data/
│   └── contacts.json       # Base de datos de contactos (ejemplo)
└── README.md               # Este archivo

## Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Variables CSS, Flexbox, Grid, animaciones
- **JavaScript (ES6+)**: Programación orientada a objetos
- **Font Awesome**: Iconos
- **Google Fonts**: Tipografías Poppins y Roboto
- **localStorage**: Almacenamiento en el navegador

## Instalación y Uso

1. **Clonar o descargar** el proyecto
2. **Abrir el archivo** `public/index.html` en cualquier navegador moderno
3. **¡Listo!** La aplicación funciona completamente en el cliente

No se requiere servidor ni instalación de dependencias.

## Funcionalidades Detalladas

### 1. Agregar Contactos
- Formulario con campos: Nombre, Teléfono, Email (opcional), Notas (opcional)
- Validación de campos obligatorios
- Los contactos nuevos aparecen al inicio de la lista

### 2. Editar Contactos
- Modal de edición con pre-carga de datos
- Conserva las fechas originales de creación
- Actualiza automáticamente la fecha de modificación

### 3. Eliminar Contactos
- Confirmación antes de eliminar
- Notificación con el nombre del contacto eliminado

### 4. Buscar Contactos
- Búsqueda en tiempo real en todos los campos
- Muestra el número de resultados encontrados
- Restablece la vista completa al borrar la búsqueda

### 5. Persistencia de Datos
- **Almacenamiento principal**: localStorage del navegador
- **Respaldo**: Archivo JSON con datos de ejemplo
- **Recuperación**: Si no hay datos locales, carga los del JSON

## Personalización

### Colores (Variables CSS en styles.css)
:root {
    --primary-color: #4361ee;
    --dark-bg: #0f172a;
    --dark-card: #1e293b;
    --accent-color: #4cc9f0;
    /* ... más variables */
}

### Datos de Ejemplo
Modificar `data/contacts.json` para cambiar los contactos iniciales.

## Compatibilidad

- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+
- Opera 50+

## Notas Técnicas

- **IDs únicos**: Generados automáticamente e incrementales
- **Escape HTML**: Prevención de XSS en la visualización
- **Responsive**: Breakpoints en 992px, 768px y 576px
- **Accesibilidad**: Uso de etiquetas semánticas y ARIA implícito

## Posibles Mejoras Futuras

1. **Exportar/Importar**: Funcionalidad para backup de contactos
2. **Categorías/Etiquetas**: Organización por grupos
3. **Favoritos**: Marcado de contactos importantes
4. **Fotos de perfil**: Subida de imágenes
5. **Sincronización**: Con backend real (Node.js, PHP, etc.)
6. **Modo claro/oscuro**: Intercambiable por el usuario

## Capturas de Pantalla

*(La aplicación incluye un diseño visual atractivo con:)*
- Cabecera con gradiente y logo
- Formulario con validación visual
- Tarjetas de contactos con efectos hover
- Modal de edición superpuesto
- Notificaciones temporales
- Footer informativo

## Licencia

Proyecto educativo de código abierto. Libre para uso y modificación.

---

**Desarrollado con ❤️ para una gestión de contactos sencilla y visualmente agradable.**