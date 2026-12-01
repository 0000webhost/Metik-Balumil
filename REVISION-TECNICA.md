# Jmetik Balamil — revisión técnica

## Correcciones aplicadas
- Se corrigió la distribución responsive del encabezado: el botón del menú móvil, los enlaces de navegación y los controles de idioma/contacto ya no comparten la misma celda de CSS.
- Se añadió estado accesible al menú (`aria-expanded`, `aria-controls` y etiquetas dinámicas) y cierre del menú al navegar desde el logotipo o un enlace.
- Se normalizó el enlace `mailto:` del correo de contacto del pie de página.
- Se comprobó que las rutas locales enlazadas desde las páginas principales existen y que las imágenes locales referenciadas están presentes.
- Se conservó la corrección de Mercado Pago `items: items` para no eliminar el `id` de cada artículo.

## Límites de esta revisión
No se pudo ejecutar `next build` ni `tsc` de forma válida porque las dependencias del proyecto no están instaladas en este entorno. El intento de instalación agotó el tiempo disponible y el comando de compilación terminó con `next: not found`. Por tanto, esta entrega no se presenta como compilación verificada.

## Funciones que aún requieren trabajo/configuración para cumplir todo el alcance solicitado
- El webhook de Mercado Pago es todavía un esqueleto: recibe la notificación, pero no consulta/verifica el pago ni actualiza la orden a pagada.
- El checkout registra el destino, pero no calcula ni cobra tarifas de envío nacional/internacional.
- El catálogo actual no incluye buscador ni páginas individuales de detalle de producto.
- No existe registro/inicio de sesión para clientes; el acceso implementado es únicamente administrativo.
- La conversión de moneda no está conectada al catálogo/checkout.
- El formulario de contacto depende de Supabase configurado; el correo requiere además credenciales de Resend.

## Configuración externa necesaria
Configurar en Vercel las variables de Supabase, Mercado Pago y, si se desea correo automático, Resend. Ejecutar `supabase/schema.sql` en el proyecto Supabase y crear/asignar el usuario con rol `admin` en `app_metadata`.
