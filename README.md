# ZyVora — sitio de la tienda

Sitio estático (HTML/CSS/JS puro, sin frameworks) con catálogo, carrito y
pantallas de checkout listas para conectar a pagos reales.

## Archivos
- `index.html` — estructura del sitio
- `styles.css` — diseño (colores, tipografía, layout)
- `script.js` — catálogo, carrito y lógica de checkout

## Ver el sitio localmente
Abre `index.html` directamente en tu navegador, o si quieres un servidor local:
```
npx serve .
```

## 1. Registrar el dominio
El nombre de marca ya está definido: **ZyVora**. Yo no puedo comprarlo por ti,
pero puedes registrarlo en cualquier registrador (Namecheap, GoDaddy, Google/Squarespace
Domains, Cloudflare Registrar). Sugerencias de extensión, de más a menos ideal:
1. `zyvora.com` (la opción más confiable para una tienda)
2. `zyvora.store` o `zyvora.shop` (muy usadas por e-commerce, suelen estar disponibles)
3. `zyvora.mx` si tu mercado principal es México

Revisa disponibilidad directo en el sitio del registrador que elijas antes de decidirte.

## 2. Publicar el sitio (hosting)
Como es un sitio estático, puedes publicarlo gratis en minutos con:
- **Netlify** o **Vercel**: arrastra la carpeta o conecta un repo de GitHub
- **GitHub Pages**: sube estos archivos a un repo y activa Pages
- **Cloudflare Pages**

Luego conectas tu dominio (`zyvora.com`) desde el panel del hosting elegido —
te dan los registros DNS que debes apuntar en el registrador del dominio.

## 3. Conectar pagos reales (Stripe / PayPal)
El checkout que ves ahora es una **demo**: los botones muestran una alerta en
lugar de cobrar de verdad. Para procesar pagos reales necesitas un backend
(un servidor pequeño), porque las llaves secretas de Stripe/PayPal nunca deben
vivir en el navegador. Opciones, de más simple a más flexible:

**Opción A — Stripe Payment Links (sin backend, la más rápida)**
Creas un link de pago por producto desde tu dashboard de Stripe y lo usas como
botón "Comprar". Ideal para empezar rápido, pero no calcula carritos con varios
productos automáticamente.

**Opción B — Stripe Checkout con una función serverless (recomendada)**
Despliegas una función pequeña (Vercel/Netlify Functions o Cloudflare Workers)
que reciba el carrito y cree una "Checkout Session" con la Stripe API; el
frontend solo redirige al usuario a la URL que Stripe devuelve. En `script.js`,
la función `payWithStripe()` es donde se haría esa llamada `fetch()` a tu función.

**Opción C — Backend propio (Node/Express, etc.)**
Igual que la opción B pero con más control (inventario, órdenes, usuarios).

Para PayPal, el equivalente es usar el **PayPal JS SDK** (botón oficial) en el
frontend, que sí puede iniciar el pago sin backend para casos simples, pero
necesitas una cuenta de negocio de PayPal para recibir el dinero.

Si quieres, en la siguiente sesión puedo ayudarte a construir esa función
serverless para Stripe una vez que tengas cuenta y hosting elegidos.

## 4. Personalizar
- Los productos están en `PRODUCTS` al inicio de `script.js` — reemplázalos por
  los tuyos (nombre, precio, categoría, imagen/emoji, descripción).
- Los colores y tipografías están como variables CSS al inicio de `styles.css`
  (`:root`), fáciles de ajustar si luego defines un logo o paleta oficial.
