# 🎀 Beauty Dolls - Landing Page

Landing page profesional para Beauty Dolls, la plataforma que emprendedoras beauty usan para gestionar turnos, afiliaciones y capacitaciones.

## 📋 Contenido

```
beauty-dolls-landing/
├── public/
│   └── index.html          # HTML principal
├── src/
│   ├── App.js              # Componente principal (React)
│   ├── index.js            # Punto de entrada
│   └── index.css           # Estilos globales
├── package.json            # Dependencias
├── tailwind.config.js      # Configuración Tailwind CSS
├── postcss.config.js       # Configuración PostCSS
├── INSTRUCCIONES_NETLIFY.md # Guía para publicar
└── README.md               # Este archivo
```

## 🚀 Inicio Rápido

### 1. Instalar dependencias
```bash
npm install
```

### 2. Ejecutar en local (desarrollo)
```bash
npm start
```

Abre [http://localhost:3000](http://localhost:3000) para verla en tu navegador.

### 3. Crear versión para producción
```bash
npm run build
```

Esto crea una carpeta `build/` con los archivos optimizados.

### 4. Publicar en Netlify

Lee el archivo **INSTRUCCIONES_NETLIFY.md** para publicar en Netlify.

---

## 🎨 Características

✅ **Design responsivo** - Funciona en celular, tablet y desktop  
✅ **Landing page profesional** - Hero, features, pricing, testimonios, FAQ  
✅ **Formulario integrado** - Conectado a Formspree  
✅ **Planes de pricing** - Básico, Pro, Enterprise  
✅ **Formulario con Formspree** - Recibe emails automáticamente  
✅ **CSS con Tailwind** - Estilos modernos  
✅ **React** - Componentes interactivos  

---

## 📝 Cambiar el Formspree ID

**IMPORTANTE:** Antes de publicar, cambia el Form ID:

1. En el archivo `src/App.js`, busca:
```javascript
action="https://formspree.io/f/xyzaiqyp"
```

2. Reemplaza `xyzaiqyp` con tu Form ID de Formspree

3. Guarda y vuelve a hacer deploy a Netlify

---

## 🔧 Customización

### Cambiar colores

En `tailwind.config.js`, modifica la sección `colors`:

```js
colors: {
  'pink': {
    500: '#ec4899',  // Cambia este valor
  },
}
```

### Cambiar texto

En `src/App.js`, busca el texto y reemplaza:

```jsx
<h1>Organiza tu salón...</h1>
```

### Agregar nuevas secciones

Duplica una sección completa (como `<section>...</section>`) y personaliza.

---

## 📦 Dependencias

- **react** - Librería de UI
- **react-dom** - Renderizado en DOM
- **lucide-react** - Iconos
- **tailwindcss** - Framework CSS
- **react-scripts** - Scripts para build/start

---

## 🌐 Deploy

### Netlify (Recomendado)

1. Arrastrar carpeta `build/` a netlify.com
2. O conectar GitHub para auto-deploy

Ver **INSTRUCCIONES_NETLIFY.md** para detalles.

### Otras opciones

- Vercel
- GitHub Pages
- Tu propio servidor

---

## ✅ Checklist de Publicación

- [ ] Cambié el Formspree ID en `src/App.js`
- [ ] Ejecuté `npm run build`
- [ ] Subí a Netlify
- [ ] Registré dominio beautydolls.com
- [ ] Apunté dominio a Netlify
- [ ] Probé el formulario
- [ ] ¡Publicado! 🚀

---

## 💡 Tips

- Los emails se envían a través de Formspree (gratis hasta 50/mes)
- El formulario redirige automáticamente después de enviar
- Netlify crea un deploy automático para cada cambio en GitHub
- El sitio se optimiza automáticamente para SEO

---

## 🆘 Soporte

Si tienes preguntas:

1. Lee **INSTRUCCIONES_NETLIFY.md** 
2. Verifica que el Formspree ID sea correcto
3. Limpia cache del navegador (Ctrl+F5)
4. Recarga la página

---

## 📄 Licencia

Este proyecto es de uso privado. Creado para Beauty Dolls.

---

**Hecho con ❤️ para emprendedoras beauty**

