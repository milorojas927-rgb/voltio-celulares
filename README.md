# Voltio Celulares · demo de tienda online

Proyecto personal: página web de demostración para una tienda de celulares **ficticia**, hecha con React y Vite.

🔗 **Ver en vivo:** https://milorojas927-rgb.github.io/voltio-celulares/

## Qué incluye
- Portada con fotos reales y ofertas con cuenta regresiva
- Catálogo con filtros por marca y precio
- Ficha de producto con colores y capacidades
- Carrito que envía el pedido por WhatsApp
- Calculadora de parte de pago (trade-in)
- Servicio técnico, preguntas frecuentes y contacto
- Diseño adaptable a celular, tablet y PC

> Es una demo: el número de WhatsApp, el correo, la dirección y los precios son de ejemplo.

## Ejecutar en tu PC
```bash
npm install
npm run dev      # servidor local
npm run build    # genera la carpeta dist/ lista para cualquier hosting
```

## Personalizar la tienda
Todo se cambia en `src/data.js`: nombre, WhatsApp, dirección, horario, catálogo, precios, accesorios, reparaciones y FAQ.
Las fotos van en `public/img/` con los nombres que usa `data.js`.

## Estructura
- `src/App.jsx`: arma la página
- `src/components/`: cada sección (Navbar, Hero, Deals, Catalog, ProductModal, CartDrawer, TradeIn, Repair, Faq, Contact…)
- `src/useCart.js`: carrito guardado en el navegador
- `src/styles.css`: diseño
- `.github/workflows/deploy.yml`: publica automáticamente en GitHub Pages con cada cambio en `main`

## Fotos
Open Images Dataset (Google), licencia CC BY 2.0. Autores y enlaces en [LICENCIAS_FOTOS.md](LICENCIAS_FOTOS.md); la atribución también aparece en el pie de la página.

---
Hecho por Milovan, estudiante de Ingeniería de Sistemas en la UPN · Lima, Perú
