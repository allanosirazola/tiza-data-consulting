# Tiza Data Consulting - Website

Sitio web corporativo para Tiza Data Consulting, consultora tecnológica especializada en ingeniería de datos, cloud, IA y desarrollo web.

## 🚀 Tecnologías utilizadas

- **Next.js 14** - Framework de React
- **TailwindCSS** - Framework de CSS
- **React 18** - Biblioteca de JavaScript
- **Google Fonts** - Montserrat y Lato

## 📦 Instalación y ejecución

### Prerrequisitos
- Node.js 18+ 
- npm o yarn

### Pasos para ejecutar

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Ejecutar en modo desarrollo:**
   ```bash
   npm run dev
   ```

3. **Abrir en el navegador:**
   ```
   http://localhost:3000
   ```

### Otros comandos disponibles

```bash
# Construir para producción
npm run build

# Ejecutar versión de producción
npm start

# Linting
npm run lint
```

## 🎨 Personalización

### Colores de marca
Los colores están definidos en `tailwind.config.js`:
- **tiza-blue**: #1A2238 (Azul corporativo)
- **tiza-green**: #21E6C1 (Verde de acento)
- **tiza-gray**: #F4F4F4 (Gris de fondo)

### Fuentes
- **Títulos**: Montserrat (Google Fonts)
- **Texto**: Lato (Google Fonts)

### Estructura de archivos
```
tiza-data-consulting/
├── components/          # Componentes reutilizables
│   ├── Header.js       # Navegación
│   ├── ServiceCard.js  # Tarjetas de servicios
│   └── BlogCard.js     # Tarjetas de blog
├── pages/              # Páginas de Next.js
│   ├── _app.js        # Configuración global
│   └── index.js       # Página principal
├── styles/             # Estilos
│   └── globals.css    # CSS global y Tailwind
└── public/            # Archivos estáticos
```

## 📝 Contenido editable

### Textos principales
Todos los textos están en `pages/index.js` y son fácilmente editables:
- Eslogan principal
- Descripciones de servicios
- Testimonios
- Información de contacto

### Servicios
Los servicios se definen como componentes `ServiceCard` con:
- Icono (emoji)
- Título
- Descripción

### Blog
Los artículos del blog se muestran como `BlogCard` con:
- Título
- Extracto
- Enlace "Leer más"

## 🔧 Funcionalidades

### ✅ Implementadas
- Diseño responsive (móvil y escritorio)
- Navegación suave entre secciones
- Formulario de contacto funcional
- Animaciones CSS sutiles
- SEO básico (meta tags)
- Menú móvil hamburguesa

### 🚧 Por implementar (opcional)
- Integración con CMS (Strapi, Contentful)
- Blog dinámico
- Envío real de formularios (EmailJS, Netlify Forms)
- Analytics (Google Analytics)
- Optimización de imágenes
- Modo oscuro

## 🌐 Despliegue

### Vercel (recomendado)
1. Conecta tu repositorio de GitHub
2. Vercel detectará automáticamente Next.js
3. Deploy automático

### Netlify
1. Conecta tu repositorio
2. Build command: `npm run build`
3. Publish directory: `.next`

### Otros proveedores
Compatible con cualquier hosting que soporte Node.js.

## 📞 Soporte

Para dudas sobre el código o personalización, contacta con el desarrollador.

---

**Tiza Data Consulting** - Transformando empresas con tecnología
