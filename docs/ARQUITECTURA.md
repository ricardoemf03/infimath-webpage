# Arquitectura de InfiMath
- src/config/academy.ts: identidad, redes, instructor y estado del catálogo.
- src/components/: navegación, pie, ecuaciones KaTeX, video original de Manim y secciones reutilizables.
- src/routes/: inicio, cursos, curso individual dinámico, instructor, recursos, preguntas frecuentes, contacto y alumnos.
- src/lib/catalog.functions.ts: lectura del catálogo mediante SDK oficial de Whop, solo en servidor.
- public/brand/: SVG y video original. public/fonts/: Poppins local y su licencia.

## Catálogo
catalogEnabled es true; previewProductIds limita la consulta a los dos productos de prueba autorizados. testCatalog indica que esta versión es demostrativa. Las páginas de curso no enlazan a un checkout. No se cambian visibilidades ni precios de Whop.
La API selecciona productos visibles con la experiencia oficial Courses; el producto de alojamiento Website no es un curso.
Las páginas individuales obtienen título, descripción y precio real de Whop. El temario proviene de metadata.curriculum (array de textos), si se publica. Si falta se informa que aún no existe.
No hay formulario de pago porque no hay oferta aprobada para vender. Antes de incorporar pagos embebidos, seguir checkout.md en las guías oficiales de Whop y usar su plantilla storefront. Nunca crear un procesador de pagos propio.
Los alumnos acceden a https://whop.com/joined/. Whop controla sus sesiones y permisos.

## Futuras herramientas
Crear componentes independientes en src/features y rutas propias para simulaciones, graficadores, calculadoras y ejercicios. Validar entradas y unidades; no usar eval con entradas del usuario. Respetar movimiento reducido. Separar enunciados, soluciones y progreso. Para persistencia o identidad, añadir backend con acceso verificado. KaTeX funciona en servidor y navegador con salida MathML accesible.

## Comandos
npm ci
whop apps dev
npm run typecheck
npm run build
whop apps deploy

Conservar el plugin whop() y los archivos del scaffold. No escribir whop.app.json manualmente.
