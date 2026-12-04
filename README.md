# MiLookazo: prototipo de diseño (versión de prueba)

Abre index.html. No necesita servidor, dependencias ni compilación. Cada página es un archivo HTML.

Contenido: 3 públicos (Mujer 6 estilos, Hombre 4, Niños 4), 7 looks por estilo, con fotos de Pexels (ver CREDITOS.md) y enlaces de búsqueda a Zara, El Corte Inglés y secciones generales de otras tiendas (Lefties, H&M, Bershka, Springfield, Kiabi, Vertbaudet, Álvaro Moreno). NO son productos exactos de las tiendas y no hay precios, ofertas ni existencias verificados. Las imágenes de portada son ilustraciones generadas con IA. No se ha subido a GitHub.

Vista previa al compartir el enlace: las metaetiquetas Open Graph/Twitter están en cada página y apuntan a https://lilumar.github.io/Lookazo/ (confirmada). Si la dirección final es otra, hay que cambiar esa base en los HTML. Imagen: assets/og-lookazo.jpg (1200x630).

## Estructura para cambiar a fotos de tienda
- Las fotos de inspiración están en assets/img/ (un archivo por look), no incrustadas en el HTML.
- data/looks.json: un registro por look (día, título, foto de inspiración, tienda, prendas).
- data/tiendas.json: por tienda, "licencia_foto": false hasta que los términos o el feed de Awin permitan mostrar sus fotos por escrito.
- build-swap.py pone la foto de tienda en un look solo si su tienda tiene licencia_foto true y el look trae foto_tienda. Sin licencia, queda la de inspiración.
- Las fotos de tienda de la vista privada no están en este paquete.

## Preparación para Awin
- Sin banner de prueba. Aviso legal, privacidad y cookies (aviso-legal.html, privacidad.html, cookies.html), banner de cookies (assets/cookies.js) y pie con enlaces en todas las páginas. No hay noindex ni robots.txt.
- Datos del titular, NIF y domicilio: están como marcas amarillas [ENTRE CORCHETES] en aviso-legal.html y privacidad.html. Hay que sustituirlos.
- check-publicar.py: lista lo que falta antes de publicar (marcas pendientes, noindex, banner, enlaces rotos).
- creditos.html se genera con las 98 fotos que se muestran.
