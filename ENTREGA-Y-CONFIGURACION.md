# Jmetik Balamil — entrega del sitio

Este proyecto contiene el sitio Next.js con diseño responsive, fotografías y logotipo incluidos, páginas Inicio/Nosotras/Colección/Contacto, selector de idioma (ES/EN/FR/IT/ZH), aviso de cookies, preguntas frecuentes, páginas legales, catálogo conectado a Supabase, panel administrativo y bolsa de compra con inicio de pago en Mercado Pago.

## Antes de publicar

El código y los recursos están incluidos. Para que los servicios externos funcionen en TU cuenta, configura estas variables en Vercel → Settings → Environment Variables:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (solo servidor; nunca la compartas)
- `MERCADOPAGO_ACCESS_TOKEN` (credencial de producción de tu cuenta)
- `NEXT_PUBLIC_SITE_URL` (URL HTTPS pública del sitio, sin ruta)
- `RESEND_API_KEY` (opcional, para correo transaccional)
- `CONTACT_TO_EMAIL`
- `EMAIL_FROM`

Después ejecuta el SQL de `supabase/schema.sql` en Supabase SQL Editor. Crea un usuario administrador en Supabase Auth y asígnale `app_metadata.role = admin`; el panel `/admin/login` valida ese rol.

## Catálogo

Entra a `/admin/login`, inicia sesión con el usuario administrador y agrega los productos, precios, existencias y fotografías. El catálogo solo muestra productos activos con inventario mayor que cero.

## Pagos y envíos

La bolsa envía los productos y datos del comprador a `/api/checkout`, que valida el catálogo en Supabase y crea una preferencia de Mercado Pago. El pago requiere credenciales válidas y una URL pública HTTPS. El costo de envío NO se calcula automáticamente en esta versión: debe cotizarse y confirmarse con el cliente según destino antes de completar la operación. No publiques tarifas ni plazos hasta definirlos con la cooperativa y la paquetería.

## Instalación y despliegue

Requiere Node.js 20 o superior. Ejecuta `npm install` y `npm run build` localmente o conecta el repositorio a Vercel. No se incluyen secretos ni credenciales reales en este ZIP.
