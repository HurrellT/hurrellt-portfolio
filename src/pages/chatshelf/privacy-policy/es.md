---
layout: ../../../components/product/PolicyLayout.astro
projectSlug: chatshelf
title: ChatShelf — Política de privacidad
lang: es
description: Qué guarda ChatShelf en tu navegador, cuándo lee las pestañas abiertas y qué puede ver un asistente si le pedís sugerencias de carpetas.
---

# Política de privacidad de ChatShelf

Actualizada el 23 de diciembre de 2026

ChatShelf es una extensión de Chrome y Firefox desarrollada por Tomás Hurrell. Podés organizar enlaces de forma local sin crear una cuenta de ChatShelf. Para consultas de privacidad, escribime a [hurrelltomas.dev@gmail.com](mailto:hurrelltomas.dev@gmail.com?subject=ChatShelf).

## Tu biblioteca y los permisos

ChatShelf guarda en el navegador los enlaces y títulos de las conversaciones, carpetas, favoritos, fechas de último uso, preferencias de importación y enlaces omitidos. También guarda localmente las preferencias de visualización e idioma. Las cuentas que usás en un mismo perfil del navegador comparten la biblioteca. Chrome y Firefox mantienen copias independientes.

Los permisos para acceder y ejecutar scripts en chatgpt.com, claude.ai y gemini.google.com permiten guardar la conversación actual, leer títulos y enlaces de pestañas abiertas y barras laterales cargadas, y pedir sugerencias. La biblioteca no archiva el contenido de los mensajes.

Después de guardar o importar el primer chat, ChatShelf puede detectar conversaciones nuevas y actualizar títulos cuando abrís la extensión, volvés a ella o dejás la biblioteca visible. Por defecto, te pregunta antes de importar enlaces nuevos. En **Configuración → Actualización de chats** podés desactivar ambas comprobaciones o elegir la importación automática. Estas comprobaciones nunca le piden a un asistente que organice tus chats.

## Sugerencias opcionales del asistente

Para organizar varios chats, ChatShelf prepara un borrador con los títulos seleccionados y los nombres de tus carpetas en el sitio del asistente que elijas. Los títulos pueden provenir de otros proveedores. El borrador excluye las direcciones de las conversaciones y el contenido de los mensajes. Si le preguntás a un solo chat, el borrador incluye los nombres de las carpetas en la conversación original para que el asistente use ese contexto.

El sitio puede acceder al texto desde que aparece en su editor, incluso antes de que presiones Enviar. Firefox puede pedirte permiso para compartir contenido web. Si lo rechazás, podés copiar la instrucción a mano. Vos decidís si la enviás. ChatShelf busca la respuesta correspondiente en esa pestaña durante un máximo de cinco minutos y te permite revisar los cambios sugeridos.

Cada proveedor trata los borradores y mensajes enviados según su configuración y sus políticas. Consultá las de [OpenAI](https://openai.com/policies/privacy-policy/), [Anthropic](https://www.anthropic.com/legal/privacy) y [Google](https://policies.google.com/privacy).

## Almacenamiento, uso y eliminación

ChatShelf no tiene servicios propios de sincronización, analítica ni publicidad. No envía tu biblioteca al desarrollador ni vende tus datos. Usa los datos obtenidos mediante las API del navegador solo para las funciones descritas en esta página.

Podés quitar chats guardados, borrar carpetas y limpiar la lista de enlaces omitidos en Configuración. Al desinstalar la extensión se elimina su almacenamiento local. Estas acciones mantienen intactas las conversaciones originales y las instrucciones enviadas. Podés administrarlas en el sitio de cada proveedor.

### Cifrado y copias de seguridad

A partir de la versión 1.3.0, ChatShelf cifra la biblioteca local con AES-256-GCM. Cuando abrís la extensión actualizada por primera vez, se cifra la biblioteca anterior. El navegador guarda la clave por separado en IndexedDB, dentro del espacio de la extensión. ChatShelf puede usar la clave automáticamente, así que cualquiera que use tu perfil del navegador también puede abrir tu biblioteca. Las preferencias de idioma, tema y vista quedan fuera de la biblioteca cifrada.

Guardá una copia de seguridad antes de borrar los datos del perfil. Si se pierde la clave local, podrías perder el acceso a la biblioteca. Las nuevas exportaciones JSON protegen tus enlaces, títulos, carpetas y favoritos con una contraseña independiente que elegís al exportar. ChatShelf no guarda esa contraseña ni puede recuperarla.

Las versiones anteriores guardaban la biblioteca y los archivos JSON en texto plano. Al restaurar una copia, su contenido se combina con la biblioteca actual. ChatShelf puede importar archivos antiguos, pero no puede actualizar ni borrar las copias que ya exportaste. Guardalas en un lugar seguro o reemplazalas por copias cifradas.

## Uso limitado (Limited Use)

El uso y la transferencia de información que ChatShelf recibe de las API de Google cumplen con la [Política de Datos de Usuario de Chrome Web Store](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq), incluidos sus [requisitos de uso limitado](https://developer.chrome.com/docs/webstore/program-policies/limited-use).

ChatShelf usa esta información únicamente para que puedas guardar, organizar y volver a abrir tus conversaciones. Si pedís sugerencias de carpetas, comparte los datos descritos arriba con el asistente que elijas. ChatShelf no vende datos de usuarios ni los usa para publicidad, evaluaciones crediticias o préstamos.

## Sitios externos

Este sitio está alojado en [Vercel](https://vercel.com/legal/privacy-notice), que puede procesar registros habituales de solicitudes web. El enlace opcional de donaciones abre [Ko-fi](https://ko-fi.com/Privacy). Ninguno necesita acceder a tu biblioteca.
