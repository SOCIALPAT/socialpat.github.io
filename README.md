# SOCIALPAT · IPNA-CSIC

Web del grupo de Ciencias Sociales, Patrimonio y Alimentación del Instituto de Productos Naturales y Agrobiología (CSIC), con sede en Tenerife.

[Web en español](https://socialpat.github.io/) · [Website in English](https://socialpat.github.io/en/) · [Blog](https://socialpat.github.io/blog/)

## Publicación en GitHub Pages

La web se publica desde la raíz de la rama `main`. El archivo de entrada se llama `index.html`. Cada proyecto y cada persona dispone de una página HTML en español y otra en inglés. Las direcciones antiguas con almohadilla siguen funcionando en los navegadores con JavaScript.

El mapa de páginas está en [sitemap.xml](https://socialpat.github.io/sitemap.xml). El archivo [robots.txt](https://socialpat.github.io/robots.txt) indica dónde localizarlo. El archivo HTML de verificación de Google debe conservar su nombre y contenido.

## Blog del equipo

Las entradas bilingües se guardan en `_data/socialpat_blog/`. GitHub Pages utiliza Jekyll para incorporarlas a las páginas públicas del blog al publicar cada cambio. Las fotografías del blog van en `blog/imagenes/`. Se conserva también el archivo `blog/entradas.json` utilizado por las copias anteriores del sitio. Mantén Jekyll activo.

En la web, **Blog** abre todas las entradas. El enlace **Blog del proyecto** de cada ficha abre el blog filtrado por ese proyecto. El archivo con los datos de una entrada incluye `project`, `date`, `author`, `title_es`, `title_en`, `text_es` y `text_en`. Para una imagen se usan `image`, `caption_es` y `caption_en`. Los cambios de contenido se hacen con los permisos habituales del repositorio.

## Catálogo y proyectos

El enlace **Edición del catálogo** abre el editor existente en `catalogo.html`. La descarga HTML del editor sirve como fuente para regenerar las páginas públicas y el sitemap. El generador se incluye en la carpeta MANTENIMIENTO del paquete de entrega. Quien prepare una actualización debe partir del repositorio vigente y de la copia bilingüe del catálogo. La portada pública y la copia de edición cumplen funciones distintas.

La selección de publicaciones incluye DOI y enlaces a los originales. Las novedades de Crossref se consultan desde el navegador. Los perfiles y fichas de proyectos muestran sus fuentes. La sección de créditos reúne las atribuciones fotográficas y las licencias. La fotografía de La Geria es de Tamara Kulikova, bajo licencia CC BY-SA 4.0. Las licencias de DM Sans e Instrument Serif están en `assets/fonts/`.
