# Alebrije 2040 — GitHub Pages + WebGL + Realidad Aumentada

Sitio estático, sin compilación, para mostrar un juguete prospectivo mexicano en 3D y realidad aumentada.

## Tecnología

El navegador no expone OpenGL de escritorio directamente. En web se utiliza **WebGL**, la API gráfica basada en OpenGL ES. Este proyecto usa `<model-viewer>` para renderizar el archivo GLB mediante WebGL y para abrir realidad aumentada mediante:

- **iPhone / iPad:** AR Quick Look con archivo `.usdz`.
- **Android:** WebXR o Scene Viewer con archivo `.glb`.
- **Escritorio:** visor 3D interactivo WebGL.

La versión del componente está fijada en `@google/model-viewer 4.3.1`.

## 1. Agrega tus modelos

Coloca tus dos archivos dentro de `/models` con estos nombres exactos:

```text
models/alebrije2040.glb
models/alebrije2040.usdz
```

Si tus archivos tienen otros nombres, modifica estas dos rutas en `index.html`:

```html
src="models/alebrije2040.glb"
ios-src="models/alebrije2040.usdz"
```

El sitio ya contiene `assets/alebrije2040.png` como imagen de portada y fallback.

### Recomendación práctica para el GLB

- Mantén el archivo lo más ligero posible para móvil.
- Texturas 1K o 2K suelen ser suficientes para un objeto de este tipo.
- Usa materiales PBR compatibles con glTF.
- Verifica escala y orientación antes de exportar.
- Para RA, una escala física correcta en metros mejora mucho la experiencia.

## 2. Estructura

```text
alebrije2040-github-pages/
├─ index.html
├─ styles.css
├─ app.js
├─ sw.js
├─ manifest.webmanifest
├─ .nojekyll
├─ README.md
├─ assets/
│  ├─ alebrije2040.png
│  ├─ favicon.svg
│  └─ icon.svg
└─ models/
   ├─ README.md
   ├─ alebrije2040.glb   ← agrega tu modelo Android/WebGL
   └─ alebrije2040.usdz  ← agrega tu modelo iPhone/iPad
```

## 3. Probar localmente

No abras `index.html` haciendo doble clic. Para probar WebGL/AR y rutas correctamente, sirve la carpeta por HTTP.

Con Python:

```bash
python -m http.server 8000
```

Después abre:

```text
http://localhost:8000
```

La RA real conviene probarla desde el sitio HTTPS publicado en GitHub Pages.

## 4. Publicar en GitHub Pages

1. Crea un repositorio en GitHub.
2. Sube todo el contenido de esta carpeta a la raíz del repositorio.
3. Ve a **Settings → Pages**.
4. En **Build and deployment**, elige **Deploy from a branch**.
5. Selecciona la rama `main` y la carpeta `/ (root)`.
6. Guarda.
7. GitHub mostrará la URL pública cuando termine el despliegue.

GitHub Pages sirve el sitio por HTTPS, condición importante para WebXR.

## 5. Personalizar

Los textos narrativos están directamente en `index.html`.

Los colores principales están en las variables al inicio de `styles.css`:

```css
:root {
  --ink: #0d1b4c;
  --turquoise: #18c7b5;
  --coral: #ff5d4d;
  --indigo: #192e78;
  --marigold: #f2a51a;
  --green: #74af32;
}
```

## 6. Compatibilidad de RA

La disponibilidad final depende del dispositivo, navegador, versión del sistema y soporte de AR del equipo.

- Safari en iPhone/iPad puede abrir el `.usdz` mediante Quick Look.
- Android compatible puede usar WebXR o Scene Viewer.
- Si no hay RA, el visor 3D WebGL sigue funcionando.

## 7. Seguridad infantil y fabricación

El contenido del sitio es una narrativa de diseño prospectivo. Si el juguete se desarrolla físicamente, dimensiones, bordes, uniones, piezas pequeñas, materiales, recubrimientos y demás características deben validarse contra las normas de seguridad aplicables al mercado donde se comercialice.
