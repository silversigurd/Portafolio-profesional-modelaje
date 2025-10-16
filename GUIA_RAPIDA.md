# 🎯 GUÍA RÁPIDA - Portfolio de Tatiana

## ✅ TODO ESTÁ LISTO

Tu portfolio profesional está **100% funcional** y listo para usar.

---

## 🚀 CÓMO EMPEZAR

### Opción 1: Ver el portfolio (Recomendado)
1. Haz **doble clic** en el archivo `index.html`
2. Se abrirá automáticamente en tu navegador
3. ¡Listo! Ya puedes ver tu portfolio

### Opción 2: Publicar en internet
- Sube todos los archivos a GitHub Pages, Netlify o Vercel (gratis)
- Tu portfolio estará disponible online 24/7

---

## 🌍 CAMBIAR IDIOMA

En la esquina superior derecha verás dos botones:
- **ES** = Español
- **EN** = English (Inglés)

Haz clic en cualquiera para cambiar el idioma instantáneamente.

---

## 📋 INFORMACIÓN DE LA MODELO

El portfolio contiene la información de **Tatiana**:

### Datos Personales
- **Nombre**: Tatiana
- **Edad**: 22 años
- **Ubicación**: La Plata, Argentina

### Medidas Profesionales
- **Altura**: 170 cm
- **Peso**: 52 kg
- **Busto**: 84 cm
- **Cintura**: 65 cm
- **Cadera**: 70 cm
- **Talla**: 34 EU
- **Calzado**: 36

### Características
- **Cabello**: Rubio
- **Ojos**: Castaño Claro
- **Piel**: Clara
- **Tatuajes**: No
- **Piercings**: No

---

## 📸 IMÁGENES DEL PORTFOLIO

El portfolio utiliza las **6 imágenes** que están en:
```
media/img/
├── imagen1.jpeg
├── imagen2.jpeg
├── imagen3.jpeg
├── imagen4.jpeg
├── imagen5.jpeg
└── imagen6.jpeg
```

### Para cambiar las imágenes:
1. Reemplaza los archivos en la carpeta `media/img/`
2. Mantén los mismos nombres o actualiza las rutas en `index.html`

---

## ✏️ PERSONALIZAR EL PORTFOLIO

### Cambiar Información de Contacto

Abre `index.html` y busca la sección de contacto:

```html
<a href="mailto:tatiana.model@email.com">tatiana.model@email.com</a>
<a href="tel:+54123456789">+54 123 456 789</a>
```

Cambia el email y teléfono por los reales.

### Cambiar Links de Redes Sociales

En `index.html`, busca los links de redes sociales:

```html
<a href="#" class="social-link" aria-label="Instagram">
```

Cambia el `#` por la URL real de Instagram, Facebook, LinkedIn, etc.

### Agregar Nuevas Imágenes

1. Coloca la nueva imagen en `media/img/`
2. Copia y pega este código en `index.html` dentro de `.gallery-grid`:

```html
<div class="gallery-item" data-category="editorial">
    <div class="gallery-image">
        <img src="media/img/nueva-imagen.jpeg" alt="Descripción">
        <div class="gallery-overlay">
            <div class="overlay-content">
                <h3>Título de la foto</h3>
                <p>Descripción</p>
            </div>
        </div>
    </div>
</div>
```

---

## 🎨 CAMBIAR COLORES

Abre `styles.css` y modifica las variables al principio:

```css
:root {
    --primary-color: #d4a5a5;      /* Color principal (rosa) */
    --secondary-color: #f5e6e8;    /* Color secundario (crema) */
    --accent-color: #b08968;       /* Color acento (beige) */
    --dark-color: #2c2c2c;         /* Negro suave */
    --light-color: #faf9f6;        /* Blanco crema */
}
```

---

## 🌐 TRADUCIR TEXTOS

Para editar las traducciones, abre `translations.js`:

### Español:
```javascript
es: {
    hero: {
        subtitle: 'Modelo Profesional',
        // ... más textos
    }
}
```

### Inglés:
```javascript
en: {
    hero: {
        subtitle: 'Professional Model',
        // ... más textos
    }
}
```

---

## 💡 FUNCIONALIDADES

### ✅ Lo que YA funciona:
- ✨ Cambio de idioma Español/Inglés
- 📱 Diseño responsive (móvil, tablet, desktop)
- 🖼️ Galería con lightbox (clic en imagen para ampliar)
- ⌨️ Navegación con teclado (flechas ← → y ESC)
- 🎯 Menú hamburguesa en móvil
- 🔄 Animaciones suaves al hacer scroll
- 📍 Ubicación y datos de la modelo
- 📥 Botones de descarga (Comp Card y Portfolio)

### 📸 Cómo usar la galería:
1. **Haz clic** en cualquier imagen
2. Se abrirá en grande (lightbox)
3. Usa las **flechas** para navegar
4. Presiona **ESC** o haz clic fuera para cerrar

---

## 📱 RESPONSIVE

El portfolio se ve perfecto en:
- ✅ Computadoras (Windows, Mac)
- ✅ Tablets (iPad, Android)
- ✅ Celulares (iPhone, Android)

Prueba cambiar el tamaño de la ventana para ver cómo se adapta.

---

## 🆘 PROBLEMAS COMUNES

### ❌ No se ven las imágenes
- Verifica que las imágenes estén en `media/img/`
- Los nombres deben coincidir: `imagen1.jpeg`, `imagen2.jpeg`, etc.

### ❌ No cambia el idioma
- Asegúrate de que `translations.js` esté en la misma carpeta
- Verifica que el archivo `translations.js` esté cargado antes de `script.js`

### ❌ El lightbox no funciona
- Verifica que todos los archivos JavaScript estén cargados
- Abre la consola del navegador (F12) para ver errores

---

## 📞 CONTACTO EN EL PORTFOLIO

Actualiza esta información en `index.html`:

```html
<!-- Email -->
<a href="mailto:tatiana.model@email.com">tatiana.model@email.com</a>

<!-- Teléfono -->
<a href="tel:+54123456789">+54 123 456 789</a>

<!-- Ubicación -->
<p>La Plata, Argentina</p>
```

---

## 🎯 PRÓXIMOS PASOS

1. ✅ **Revisar toda la información** y actualizarla
2. ✅ **Reemplazar el email y teléfono** por los reales
3. ✅ **Agregar links de redes sociales** (Instagram, Facebook, etc.)
4. ✅ **Probar en celular** para ver cómo se ve
5. ✅ **Compartir el portfolio** o publicarlo online

---

## 🌟 TIP PROFESIONAL

Para impresionar más a los clientes:
- Usa **imágenes de alta calidad** (mínimo 1200px de ancho)
- Mantén un **estilo fotográfico consistente**
- Actualiza el portfolio cada 3-6 meses
- Comprime las imágenes para que cargue más rápido

---

## ✨ ¡LISTO!

Tu portfolio profesional está completo y funcionando.
Solo abre `index.html` para verlo en acción.

**¿Necesitas ayuda?** Lee el archivo `README.md` para más detalles técnicos.

---

**Portfolio creado con ❤️ para Tatiana**
La Plata, Argentina • 2024
