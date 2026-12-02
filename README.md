# Intercel — Sitio web

Sitio estático (HTML, CSS y JavaScript, sin dependencias). Se abre directo en el navegador o se sube a cualquier hosting (Netlify, Vercel, GitHub Pages, cPanel).

## Estructura

```
index.html        Página principal
css/styles.css    Estilos y versión móvil
js/data.js        ← AQUÍ se editan productos, precios, planes, recargas, ofertas y datos de contacto
js/devices.js     Ilustraciones de los equipos
js/app.js         Funcionamiento (catálogo, crédito, recargas, WhatsApp)
img/              Fotos y favicon
```

## Cambios frecuentes

- **WhatsApp, teléfono, dirección y horario:** objeto `NEGOCIO` en `js/data.js`.
- **Precios / productos:** arreglo `PRODUCTOS`. `antes` es el precio anterior (muestra el descuento).
- **Fotos reales:** copia la imagen a `img/` y agrega `img: "img/archivo.png"` al producto.
- **Crédito:** `CREDITO.plazos` define el factor por plazo y `engancheMin` el enganche mínimo.
- **Planes y recargas:** arreglos `PLANES` y `RECARGAS`. Verifica precios vigentes antes de publicar.

Todas las solicitudes (apartado, crédito, recarga, contacto) se envían por WhatsApp al número configurado.

## Probar localmente

```
python3 -m http.server 8000
```
y abre http://localhost:8000
