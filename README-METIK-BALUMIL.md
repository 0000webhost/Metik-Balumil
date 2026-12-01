# Metik-Balumil — Jmetik Balamil

Proyecto Next.js 15 para el sitio de Jmetik Balamil.

## Repositorio
Nombre solicitado: `Metik-Balumil`.

## Ejecutar localmente
1. Instalar Node.js 20 o superior.
2. Copiar `.env.example` a `.env.local`.
3. Completar las credenciales de Supabase, Mercado Pago y correo si se van a activar esas funciones.
4. Ejecutar `npm install`.
5. Ejecutar `npm run dev`.
6. Abrir `http://localhost:3000`.

## Publicar en Vercel
Importar el repositorio `Metik-Balumil`, seleccionar Next.js y configurar las variables de `.env.example` en Project Settings → Environment Variables.

## Idiomas
El selector incorpora traducciones locales (español, inglés, francés, italiano y chino) en el propio proyecto; no depende de Google Translate ni de un servicio externo de traducción. Las cadenas que no tengan una traducción en el diccionario permanecen en español. Los nombres y descripciones de productos deben guardarse también en los idiomas deseados en Supabase para que el contenido específico del catálogo no quede solo en español.

## Fotografías
Las fotografías entregadas están en `public/fotos/`, `public/portada-huipil.png` y los logotipos en `public/logos/`. Se mantienen dentro del proyecto y se sirven localmente.

## Importante antes de activar ventas
La integración de checkout crea preferencias de Mercado Pago, pero el webhook incluido todavía no valida la firma ni consulta el pago para actualizar automáticamente la orden. No debe considerarse listo para producción ni marcar pedidos como pagados hasta completar esa verificación. También hay que cargar productos, precios, stock y tarifas de envío reales y revisar las variables de entorno.

## Compilación
Ejecutar `npm run build` antes de publicar. La instalación de dependencias no pudo completarse en el entorno de preparación, por lo que este paquete no se presenta como compilado o probado en Vercel.
