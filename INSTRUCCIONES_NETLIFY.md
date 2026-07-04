# 🚀 CÓMO PUBLICAR EN NETLIFY - Guía Rápida

## **OPCIÓN 1: Arrastrar y Soltar (La Más Fácil) - 3 MINUTOS**

### Paso 1: Preparar la carpeta

1. Dentro de esta carpeta (`beauty-dolls-landing`), ejecuta en tu terminal:
   ```
   npm install
   npm run build
   ```

   Esto crea una carpeta `build/` con los archivos listos.

### Paso 2: Ir a Netlify

1. Ve a **netlify.com**
2. Haz login o crea cuenta (es gratis)
3. En el dashboard, busca la opción **"Drag and drop your site"** o **"Deploy"**

### Paso 3: Arrastra la carpeta `build`

1. Abre la carpeta `beauty-dolls-landing` en tu computadora
2. Entra a la carpeta `build` (que se creó después del paso 1)
3. **Selecciona TODO dentro de build/**
4. **Arrastra hacia Netlify**
5. ¡Listo! Netlify te da un link automático como: `https://xxxx.netlify.app`

---

## **OPCIÓN 2: Conectar GitHub (Recomendado) - 5 MINUTOS**

### Paso 1: Crear repositorio GitHub

1. Ve a **github.com**
2. Click en **"New repository"**
3. Nombre: `beauty-dolls-landing`
4. Click en **"Create"**
5. Sigue las instrucciones para subir el código

### Paso 2: Conectar a Netlify

1. Ve a **netlify.com**
2. Click en **"New site from Git"**
3. Selecciona **GitHub**
4. Busca tu repo `beauty-dolls-landing`
5. Haz click en **"Deploy"**
6. Netlify automáticamente:
   - Descarga tu código
   - Ejecuta `npm install`
   - Ejecuta `npm run build`
   - Publica tu sitio
   - **¡LISTO!**

### Ventaja:
- Cada vez que subes cambios a GitHub, Netlify automáticamente redeploy
- No necesitas hacer nada manual

---

## **OPCIÓN 3: CLI de Netlify (Para usuarios avanzados)**

```bash
npm install -g netlify-cli
netlify deploy --prod
```

---

## **DESPUÉS: Apuntar tu Dominio beautydolls.com**

Una vez que tu sitio esté en Netlify:

### Paso 1: Compra el dominio

- GoDaddy.com
- Namecheap.com
- dominio.com.ar
- (Cuesta ~$12 USD/año)

### Paso 2: En Netlify, agrega tu dominio

1. En tu sitio de Netlify, ve a **Site Settings**
2. Clickea **Domain Management**
3. Clickea **Add custom domain**
4. Escribe `beautydolls.com`
5. Netlify te muestra qué cambiar en tu proveedor de dominio

### Paso 3: Apunta el dominio

En tu proveedor de dominio (GoDaddy, etc):
- Ve a **DNS Settings** o **Nameservers**
- Reemplaza con los de Netlify:
  ```
  dns1.netlify.com
  dns2.netlify.com
  dns3.netlify.com
  dns4.netlify.com
  ```

### Paso 4: Espera 5-30 minutos

El dominio se propaga. Después de eso, cuando alguien entre a `beautydolls.com`, verá tu landing page. ✅

---

## **IMPORTANTE: Cambiar el Formspree ID**

Antes de publicar, necesitás cambiar el Form ID en el código:

### En el archivo `src/App.js`, busca esta línea:

```javascript
action="https://formspree.io/f/xyzaiqyp"
```

### Reemplaza `xyzaiqyp` con tu Form ID de Formspree

1. Entra a **formspree.io**
2. Crea un formulario
3. Copia tu Form ID (ej: `f/abc123def`)
4. Reemplaza en el código arriba
5. Guarda y sube a Netlify nuevamente

---

## **TROUBLESHOOTING**

### "No veo mi sitio después de subir"

- Espera 1-2 minutos (Netlify está procesando)
- Recarga la página (Ctrl+F5 o Cmd+Shift+R)
- Si aún no funciona, ve a tu dashboard de Netlify y verifica el "Deploy Status"

### "El formulario no envía emails"

- Verifica que tu Form ID sea correcto en `src/App.js`
- Comprueba que hayas creado el formulario en formspree.io
- Recarga la página después de cambiar el ID

### "El sitio se ve lento"

- Netlify automáticamente optimiza. Dale 5 minutos después del deploy.
- Si sigue lento, limpia cache (Ctrl+F5)

---

## **CHECKLIST FINAL**

- [ ] Ejecuté `npm install` y `npm run build`
- [ ] Creé cuenta en Netlify
- [ ] Subí la carpeta `build/` a Netlify
- [ ] Mi sitio tiene un link tipo `xxxx.netlify.app` ✅
- [ ] Registré dominio beautydolls.com
- [ ] Apunté el dominio a Netlify
- [ ] Cambié el Form ID de Formspree en el código
- [ ] Probé el formulario
- [ ] ¡LISTO! Mi landing está live 🚀

---

**¿Dudas? Pregunta sin miedo.** Este proceso es más fácil de lo que parece. 💪

