---
title: Request Recon
img: request-recon/cover.webp
description: Una extensión de Chrome DevTools para inspeccionar el tráfico y probar el frontend con respuestas REST y GraphQL personalizadas.
link: https://hurrellt.vercel.app/request-recon/es
sourcecode: https://github.com/HurrellT/request-recon
linkAvailable: true
sourcecodeAvailable: true
gallery:
  width: 1280
  height: 800
  images:
    - src: request-recon/es/rules.webp
      alt: DevTools con solicitudes capturadas, una respuesta JSON y cinco reglas guardadas
      caption: Administrá reglas junto al tráfico en vivo.
    - src: request-recon/es/response.webp
      alt: Cabeceras y JSON con formato de una respuesta GET
      caption: Inspeccioná y copiá datos de la respuesta.
    - src: request-recon/es/graphql.webp
      alt: Consulta GetWorkspace y sus variables en el inspector de solicitudes
      caption: Inspeccioná una operación GraphQL.
    - src: request-recon/es/editor.webp
      alt: Editor de reglas para identificar solicitudes POST por el nombre de la operación GraphQL
      caption: Elegí una operación dentro de un mismo endpoint.
    - src: request-recon/es/ai.webp
      alt: Generador opcional de respuestas con IA y Ollama como proveedor local
      caption: Elegí un modelo para simular una respuesta.
---

Desarrollé [Request Recon](/request-recon/es) para probar qué pasa cuando una API devuelve una lista vacía, otros datos o un error de servicio. Al repetir la solicitud, la regla guardada cambia la respuesta que recibe el navegador. La solicitud original llega al servidor.

### El nuevo panel de DevTools

- Filtrá el tráfico por URL, método u operación GraphQL y copiá cabeceras o JSON con formato.
- Cambiá el estado, las cabeceras y el cuerpo de una respuesta o simulá un error.
- Administrá las reglas junto al inspector, importalas, exportalas y activalas desde la barra del navegador.
- Si querés, generá datos de prueba con un modelo local o en la nube. Revisá la muestra antes de compartirla y el resultado antes de guardarlo.

Usé SolidJS 2, Vite y las API de extensiones de Chrome. Las capturas muestran la versión en desarrollo. La [versión de Chrome Web Store](https://chromewebstore.google.com/detail/request-recon/ejcfbfnakgdgiiknapdkhdkfminchkja) puede verse distinta.

[Cómo trata Request Recon los datos capturados](/request-recon/privacy-policy/es)
