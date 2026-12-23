---
title: ChatShelf
img: chatshelf/cover.webp
description: Una biblioteca local para organizar conversaciones de ChatGPT, Claude y Gemini en Chrome y Firefox.
link: https://hurrellt.vercel.app/chatshelf/es
sourcecode: https://github.com/HurrellT
linkAvailable: true
sourcecodeAvailable: false
gallery:
  width: 1280
  height: 800
  images:
    - src: chatshelf/es/01-library.webp
      alt: Cuatro carpetas favoritas sobre una lista de chats de ChatGPT, Claude y Gemini
      caption: Tené tus carpetas favoritas a mano.
    - src: chatshelf/es/02-auto-organize.webp
      alt: Cinco títulos seleccionados para pedirle sugerencias de carpetas a Claude
      caption: Elegí qué títulos compartir con un asistente.
    - src: chatshelf/es/03-subfolders.webp
      alt: Carpeta Trabajo desplegada con cuatro subcarpetas en modo oscuro
      caption: Recorré tus subcarpetas en modo oscuro.
    - src: chatshelf/es/04-search.webp
      alt: Cuadrícula con nueve resultados al buscar diseño
      caption: Buscá en los tres asistentes a la vez.
    - src: chatshelf/es/05-import.webp
      alt: Tres chats sobre Japón seleccionados para importar a la carpeta Personal
      caption: Importá varios chats desde las pestañas abiertas.
---

Creé ChatShelf para encontrar una conversación incluso cuando me olvido de qué asistente usé. [Conocé ChatShelf](/chatshelf/es) en español e inglés. La publicación en las tiendas de Chrome y Firefox está pendiente.

### Dentro de la extensión

- Guardá un chat desde la barra del navegador, pegá su enlace o importá varias conversaciones juntas.
- Arrastrá chats y carpetas, marcá favoritos y buscá por título, carpeta o plataforma.
- Revisá los chats nuevos al abrir la biblioteca o activá la importación automática y la actualización de títulos.
- Pedile sugerencias de carpetas a un asistente y revisá cada cambio antes de aplicarlo.

Usé TypeScript, React, Vite y las API de WebExtensions. Cada perfil del navegador tiene su propia biblioteca. Podés trasladar los enlaces entre navegadores con una copia de seguridad en JSON.

[Cómo trata ChatShelf tus datos](/chatshelf/privacy-policy/es)
