# Portfolio Profesional de Modelo

Un portafolio web elegante, moderno y profesional diseñado específicamente para una modelo.

## 🌟 Características

- **Diseño Responsivo**: Se adapta perfectamente a todos los dispositivos (móvil, tablet, desktop)
- **Sistema Bilingüe**: Cambio instantáneo entre Español e Inglés con un botón
- **Animaciones Suaves**: Transiciones y efectos visuales elegantes
- **Lightbox Galería**: Visualización de imágenes a pantalla completa con navegación
- **Navegación Intuitiva**: Menú fijo con scroll suave entre secciones
- **Optimizado para Rendimiento**: Carga rápida y eficiente
- **Estética Profesional**: Paleta de colores sofisticada y tipografía elegante
- **Profile Details**: Información completa de la modelo según estándares profesionales

## 📁 Estructura de Archivos

```
Portfolio/
├── index.html          # Página principal
├── styles.css          # Estilos CSS
├── script.js           # Funcionalidades JavaScript
├── translations.js     # Sistema de traducción ES/EN
├── README.md           # Documentación
└── media/
    └── img/
        ├── imagen1.jpeg
        ├── imagen2.jpeg
        ├── imagen3.jpeg
        ├── imagen4.jpeg
        ├── imagen5.jpeg
        └── imagen6.jpeg
```

## 🎨 Paleta de Colores

- **Color Primario**: #d4a5a5 (Rosa suave)
- **Color Secundario**: #f5e6e8 (Crema rosado)
- **Color Acento**: #b08968 (Beige cálido)
- **Color Oscuro**: #2c2c2c (Negro suave)
- **Color Claro**: #faf9f6 (Blanco roto)

## 🚀 Secciones del Portfolio

### 1. Hero Section
- Presentación con nombre y especialización
- Diseño full-screen con animaciones elegantes
- Call-to-action para ver el portfolio

### 2. Portfolio/Galería
- Grid responsive con 6 imágenes
- Efectos hover sofisticados
- Lightbox modal para ver imágenes en detalle
- Navegación con flechas y teclado

### 3. Sobre Mí
- Biografía profesional
- Estadísticas de carrera (campañas, marcas, años)
- Detalles técnicos (medidas, altura, etc.)

### 4. Contacto
- Información de contacto
- Email, teléfono, agencia y ubicación
- Links a redes sociales

## 📱 Funcionalidades Interactivas

- **Sistema Bilingüe**: 
  - Botón flotante ES/EN en la esquina superior derecha
  - Cambio instantáneo de todo el contenido
  - Persistencia del idioma seleccionado (localStorage)
- **Menú Hamburguesa**: Para dispositivos móviles
- **Navegación Suave**: Scroll animado entre secciones
- **Lightbox**: 
  - Abrir al hacer clic en cualquier imagen
  - Navegación con flechas (← →)
  - Navegación con teclado
  - Cerrar con ESC o haciendo clic fuera
- **Botones de Descarga**: Comp Card y Portfolio
- **Efectos de Scroll**: Animaciones al hacer scroll
- **Cursor Personalizado**: En desktop (opcional)
- **Parallax Effect**: En la sección hero

## 🛠️ Personalización

### Información de la Modelo

El portfolio está configurado con la información de **Tatiana**:
- **Nombre**: Tatiana
- **Ubicación**: La Plata, Argentina
- **Edad**: 22 años
- **Altura**: 170 cm
- **Peso**: 52 kg
- **Medidas**: 84-65-70 cm
- **Talla vestido**: 34 EU
- **Calzado**: 36
- **Cabello**: Rubio
- **Ojos**: Castaño Claro
- **Piel**: Clara

### Cambiar Idioma del Sistema

Las traducciones se gestionan en `translations.js`. Para editar o agregar textos:

```javascript
const translations = {
    es: {
        // Textos en español
    },
    en: {
        // Textos en inglés
    }
};
```

### Cambiar Colores

Edita el archivo `styles.css` en la sección de variables:

```css
:root {
    --primary-color: #d4a5a5;
    --secondary-color: #f5e6e8;
    --accent-color: #b08968;
    /* ... más colores */
}
```

### Agregar Más Idiomas

Para agregar un nuevo idioma (ej: francés):

1. Agrega el botón en `index.html`:
```html
<button class="lang-btn" data-lang="fr">FR</button>
```

2. Agrega las traducciones en `translations.js`:
```javascript
fr: {
    nav: {
        home: 'Accueil',
        // ... más traducciones
    }
}
```

### Agregar Más Imágenes

1. Coloca las nuevas imágenes en `media/img/`
2. En `index.html`, duplica el bloque `.gallery-item`
3. Actualiza la ruta de la imagen:

```html
<div class="gallery-item" data-category="fashion">
    <div class="gallery-image">
        <img src="media/img/nueva-imagen.jpeg" alt="Descripción">
        <!-- ... -->
    </div>
</div>
```

## 🌐 Cómo Usar

### Opción 1: Abrir Localmente
Simplemente abre el archivo `index.html` en tu navegador favorito.

### Opción 2: Servidor Local
```bash
# Con Python 3
python -m http.server 8000

# Con Node.js (npx)
npx serve

# Luego abre: http://localhost:8000
```

### Opción 3: Publicar en la Web
Puedes subir este portfolio a:
- **GitHub Pages** (gratis)
- **Netlify** (gratis)
- **Vercel** (gratis)
- **Tu propio hosting**

## 📱 Compatibilidad

- ✅ Chrome / Edge (Chromium)
- ✅ Firefox
- ✅ Safari
- ✅ Opera
- ✅ Navegadores móviles (iOS/Android)

## 🎯 Optimizaciones Incluidas

- Lazy loading de imágenes
- CSS optimizado y minificado
- Transiciones CSS3 aceleradas por hardware
- Responsive images
- Font preloading
- Scroll performance optimization

## 💡 Tips para Mejores Resultados

1. **Imágenes**: Usa imágenes de alta calidad (min 1200px de ancho)
2. **Formato**: JPEG para fotos, PNG para gráficos
3. **Compresión**: Comprime las imágenes antes de subirlas (usa TinyPNG o similar)
4. **Consistencia**: Mantén un estilo fotográfico consistente
5. **Actualización**: Actualiza el portfolio regularmente con tus mejores trabajos

## 🔧 Soporte Técnico

Para cualquier duda o personalización adicional, consulta:
- [MDN Web Docs](https://developer.mozilla.org/)
- [CSS-Tricks](https://css-tricks.com/)
- [W3Schools](https://www.w3schools.com/)

## 📄 Licencia

Este portfolio es de uso libre. Puedes modificarlo y adaptarlo a tus necesidades.

---

**¡Tu portfolio está listo para brillar! ✨**

Para cualquier mejora o sugerencia, no dudes en modificar el código según tus necesidades.
