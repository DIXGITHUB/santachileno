# santachileno.cl

Sitio web de `santachileno.cl` alojado en **Cloudflare Workers (Static Assets)**.

## Cómo funciona

- Los archivos del sitio van en la carpeta `public/` (por ejemplo `public/index.html`).
- Cada `git push` a la rama `main` dispara automáticamente `npx wrangler deploy` en Cloudflare y actualiza `https://santachileno.cl` y `https://www.santachileno.cl`.
