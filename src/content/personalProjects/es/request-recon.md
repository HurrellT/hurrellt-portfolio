---
title: Request Recon
img: request-recon/cover.webp
description: Extensión para Chrome DevTools que permite inspeccionar el tráfico de red y probar API REST y GraphQL con respuestas personalizadas.
link: https://github.com/HurrellT/request-recon
sourcecode: https://github.com/HurrellT/request-recon
linkAvailable: false
sourcecodeAvailable: true
gallery:
  width: 1920
  height: 1048
  initialImage: request-recon/4.png
  images:
    - src: request-recon/1.png
      alt: Request Recon muestra las solicitudes capturadas, las cabeceras y un cuerpo de respuesta JSON en Chrome DevTools
      caption: Inspeccioná solicitudes capturadas y detalles de las respuestas.
    - src: request-recon/2.png
      alt: Creación de una respuesta REST personalizada con un patrón de URL, método HTTP, código de estado y cuerpo JSON de reemplazo
      caption: Creá una regla de respuesta a partir de una solicitud capturada.
    - src: request-recon/3.png
      alt: Panel de reglas guardadas con una respuesta personalizada activa y detalles de las solicitudes que coinciden
      caption: Administrá reglas guardadas e inspeccioná las solicitudes que coinciden.
    - src: request-recon/4.png
      alt: Una solicitud REST devuelve los datos de usuario personalizados definidos en una regla
      caption: Comprobá cómo se aplica una respuesta REST personalizada en el navegador.
    - src: request-recon/5.png
      alt: Configuración de una regla de respuesta de GraphQL que coincide con la operación GetUser
      caption: Elegí una operación GraphQL específica.
    - src: request-recon/6.png
      alt: Entorno de pruebas de GraphQL con una respuesta GetUser modificada y la regla activa en Request Recon
      caption: Probá respuestas de GraphQL con datos personalizados.
---

Request Recon es una extensión para Chrome DevTools que desarrollé para facilitar el desarrollo frontend y las pruebas de API. Capturá solicitudes de red, inspeccioná las respuestas y creá reglas reutilizables para probar el comportamiento de una aplicación con otros datos, códigos de estado HTTP, cabeceras o errores simulados.

### Funciones

- Inspeccioná las cabeceras de solicitudes y respuestas, los códigos de estado HTTP y los cuerpos de texto compatibles.
- Personalizá respuestas de API REST y seleccioná operaciones GraphQL por nombre y cuerpo de la solicitud.
- Cambiá el cuerpo, las cabeceras o el código de estado de una respuesta, o simulá un error.
- Guardá, activá, desactivá, importá y exportá reglas de respuesta.
- Buscá solicitudes y filtrá el tráfico para centrarte en lo importante.
- Alterná entre inglés y español.

La extensión está desarrollada con React, Vite y las API de extensiones de Chrome. El tráfico capturado se mantiene en memoria, mientras que las reglas y preferencias se guardan de forma local. Las respuestas se modifican después de que las solicitudes llegan al servidor.

### Privacidad

La [política de privacidad de Request Recon](/request-recon/privacy-policy/es) explica cómo se manejan el tráfico capturado, las reglas locales, los proveedores opcionales de IA y los permisos, y cómo eliminar tus datos o contactarme.
