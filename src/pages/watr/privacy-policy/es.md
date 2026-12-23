---
layout: ../../../components/product/PolicyLayout.astro
projectSlug: watr
title: Watr — Política de privacidad
lang: es
description: Cómo trata Watr para Android y Wear OS los datos de hidratación, el acceso con Google, los lugares, la cámara, las suscripciones y la eliminación de cuentas.
---

# Política de privacidad de Watr

Última actualización el 14 de diciembre de 2026

**Tomás Hurrell (HurrellT)** desarrolla y administra Watr para Android y Wear OS (`com.watr.app`). Si tenés consultas sobre privacidad, escribí a [hurrelltomas.dev@gmail.com](mailto:hurrelltomas.dev@gmail.com).

Podés usar Watr sin una cuenta. Si iniciás sesión con Google en Android, Watr hace una copia de tus datos, incluidos los lugares guardados, y envía tu correo a RevenueCat para ayudarte con tu suscripción. Podés [eliminar tu cuenta de Watr y los datos asociados](/watr/delete-account/es) desde la app o por correo.

## 1. Hidratación y recordatorios

Watr guarda los datos que ingresás para programar las pausas y mostrar tu progreso. Entre ellos están tu meta diaria, la medida del vaso y las unidades, las cantidades de agua, los horarios, los días seleccionados, las preferencias del despertador y los modos de aviso. La app también guarda el idioma, la apariencia, la configuración inicial, la última visita, las fechas de los avisos, las suspensiones y las pausas pendientes.

El historial incluye fechas y horas, cantidades, el método de registro y las pausas completadas, omitidas o perdidas. Puede incluir el nombre de un lugar o el motivo por el que se silenció un aviso. Watr conserva hasta **1.000 registros recientes y 400 resúmenes diarios** por perfil. Un total diario puede incluir registros que ya no se ven por separado.

## 2. Acceso con Google y sincronización en la nube

Si usás Watr como invitado, tu perfil de hidratación queda en tu dispositivo y en el reloj vinculado, si lo tenés. También podés elegir por separado compartir registros de agua con Health Connect. Algunos servicios, como las suscripciones y los mapas, pueden conectarse a internet.

Cuando iniciás sesión con Google, Firebase Authentication crea tu cuenta de Watr o te da acceso a ella. Procesa tus identificadores de Google, correo, credenciales de inicio de sesión y los datos de perfil que proporciona Google, que pueden incluir tu nombre y foto. Firebase te asigna un identificador de usuario. Usa la dirección IP y datos del dispositivo o navegador para proteger la cuenta y prevenir abusos. Según la [información de privacidad de Firebase](https://firebase.google.com/support/privacy?hl=es), conserva las direcciones IP registradas durante la autenticación por unas semanas.

**La primera vez que iniciás sesión en un teléfono, Watr incorpora el perfil de invitado a la cuenta.** Cloud Firestore, con la base de datos en Estados Unidos, guarda los siguientes datos bajo tu identificador de Firebase para sincronizar y restaurar el perfil.

- Registros de hidratación, resultados de las pausas, resúmenes diarios, metas y configuración del vaso.
- Preferencias de horarios y del despertador, idioma y apariencia.
- Nombres de lugares, direcciones, coordenadas precisas, radios y modos de aviso, incluidos los puntos que elegís a mano.
- Identificadores de registros, fechas, horas y marcas de edición, borrado del historial y eliminación de registros para conciliar cambios entre dispositivos.

Watr guarda los cambios pendientes en el dispositivo y vuelve a intentar la sincronización cuando hay conexión. Cada dispositivo controla sus permisos, alarmas y recordatorios activos, suspensiones, postergaciones y entrega de avisos. La copia de la cuenta excluye las imágenes de la cámara, las lecturas de ubicación en tiempo real y las muestras de pasos.

Al cerrar sesión volvés a un perfil de invitado separado. Puede quedar una copia local de tu perfil en el teléfono para que lo recuperes cuando vuelvas a iniciar sesión. Cerrar sesión no elimina tus datos.

## 3. Wear OS y actividad física

Un reloj independiente puede emitir avisos y registrar pausas sin iniciar sesión en Watr con Google. El reloj y el teléfono vinculados intercambian ajustes de la rutina, historial, progreso, estado de las alertas, registros de pausas y acceso a Pro mediante los servicios de Google Play. Los registros del reloj pueden incorporarse a la copia de la cuenta del teléfono.

Si activás la verificación por caminata del despertador, Watr puede solicitar permiso de actividad física para contar pasos durante la verificación. El reloj vinculado puede recibir el progreso. Watr no sigue tu actividad durante todo el día.

## 4. Ubicación y mapas

Los lugares son opcionales. Podés ingresar coordenadas o elegir un punto sin dar permiso de ubicación. El proveedor de búsqueda de direcciones de Android recibe el texto que enviás. Al consultar el mapa, la [Fundación OpenStreetMap](https://osmfoundation.org/wiki/Privacy_Policy) recibe la zona que estás viendo, tu dirección IP y datos de la solicitud.

Con tu permiso, Watr usa la ubicación precisa para guardar tu posición actual como lugar o decidir si corresponde emitir un aviso. **«Solo en mis lugares» usa la ubicación en segundo plano incluso cuando la app está cerrada o no está visible.** Watr pide este permiso por separado. Los servicios de Google Play supervisan los límites guardados y comprueban la posición. Si Watr no puede confirmar con suficiente precisión y datos recientes que estás en un lugar guardado, el aviso restringido a ese lugar queda en silencio.

Watr no guarda un historial de recorridos. Las lecturas en tiempo real quedan fuera de la sincronización, pero los lugares guardados y sus coordenadas se sincronizan al iniciar sesión. Podés borrar lugares, desactivar «Solo en mis lugares» y revocar el permiso de ubicación en los ajustes de Android. Revocar el permiso no borra los lugares guardados.

## 5. Verificación con cámara

Si das permiso e iniciás la verificación, MediaPipe y ML Kit procesan imágenes en vivo en el teléfono para detectar un recipiente, un rostro y el gesto de beber. Watr descarta las imágenes y las detecciones temporales después de la verificación. No graba ni sube fotos o videos, no identifica rostros, no crea perfiles biométricos ni accede al micrófono o a la galería.

El resultado y la hora pueden figurar en el historial. La verificación no determina qué líquido tomaste, si tragaste ni cuánto bebiste. Podés ingresar cantidades a mano sin usar la cámara.

## 6. Permisos de Android y diagnóstico

Las notificaciones muestran recordatorios y acciones. Las alarmas exactas permiten programar los avisos. Watr puede usar un servicio en primer plano, vibración y una activación breve del dispositivo para emitir una alerta. Restablece los horarios después de un reinicio o cambio de hora. Podés modificar los permisos en los ajustes de Android, lo que puede limitar las funciones correspondientes.

[ML Kit](https://developers.google.com/ml-kit/android-data-disclosure) y [MediaPipe](https://github.com/google-ai-edge/mediapipe#privacy-notice) pueden enviar a Google datos de la app y el dispositivo, identificadores de instalación, configuración, rendimiento e informes de errores para operar y mejorar sus herramientas. Consultá la [Política de Privacidad de Google](https://policies.google.com/privacy?hl=es).

## 7. Suscripciones y RevenueCat

Google Play procesa los pagos. Watr no recibe los datos completos de tu tarjeta. RevenueCat valida compras, ofrece planes y estadísticas de suscripciones, restaura el acceso a Pro y ayuda a resolver consultas de soporte.

- **Invitados.** RevenueCat puede conectarse al abrir Watr, incluso antes de que compres algo. Usa un identificador de cliente generado.
- **Usuarios con sesión iniciada.** Watr envía a RevenueCat tu identificador de Firebase y tu correo de Google para que podamos ubicar tu suscripción y ayudarte a recuperar el acceso. RevenueCat puede vincular a esa cuenta las compras previas como invitado.
- **Compras y datos técnicos.** RevenueCat puede procesar tokens de compra, historial de transacciones, estado de la suscripción, versiones del dispositivo y de la app, configuración regional, dirección IP y país aproximado. Watr no le envía tu historial de hidratación, coordenadas guardadas ni imágenes de la cámara.

Consultá la [política de privacidad de RevenueCat](https://www.revenuecat.com/privacy-policy). Watr no incluye herramientas de publicidad. No vendemos datos personales ni usamos tu correo, hidratación, cámara o ubicación con fines de marketing.

## 8. Almacenamiento, seguridad y eliminación

Watr usa el almacenamiento privado de la app sin una capa de cifrado adicional administrada por Watr. La copia de seguridad de Android está desactivada. La sincronización opcional de Watr funciona por separado. Los servicios de red usan conexiones cifradas. Los proveedores pueden procesar datos fuera de tu país, incluso en Estados Unidos.

Las preferencias y los lugares locales se conservan hasta que los cambies o elimines. El perfil sincronizado permanece en tu cuenta hasta que reemplaces o borres sus datos o elimines la cuenta, con los límites de historial indicados arriba.

- **Historial y lugares.** Borrá el historial desde la pantalla de privacidad de Watr o eliminá lugares desde Lugares. Si iniciaste sesión, los cambios se sincronizan cuando hay conexión.
- **Cuenta.** Entrá en **Ajustes → Cuenta y sincronización → Eliminar cuenta de Watr** y confirmá con Google, o [solicitá la eliminación sin la app](/watr/delete-account/es). Verificamos la titularidad antes de procesar solicitudes por correo.
- **Después de la eliminación.** Watr elimina la cuenta de acceso de Firebase y el contenido del perfil sincronizado, y solicita que se quite tu correo de RevenueCat. Queda una marca asociada a tu antiguo identificador de Firebase sin vencimiento automático para evitar que otros dispositivos restauren datos eliminados. No contiene historial de hidratación ni lugares guardados.
- **Copias locales.** La eliminación desde la app borra el perfil activo en ese teléfono. Otros dispositivos lo borran cuando reciben la marca. Borrá el almacenamiento de Watr en cada teléfono y reloj para quitar las copias restantes y los datos de invitado. Desinstalar la app no elimina una cuenta en línea.
- **Facturación.** Eliminar la cuenta no borra automáticamente el perfil de cliente de RevenueCat ni cancela los cobros. Google Play y RevenueCat pueden conservar identificadores y registros de compras mientras sean necesarios para restaurar el acceso, prevenir fraudes y cumplir obligaciones contables o legales. [Administrá tus suscripciones de Google Play](https://play.google.com/store/account/subscriptions) por separado.

## 9. Tus derechos y consultas

Escribí a [hurrelltomas.dev@gmail.com](mailto:hurrelltomas.dev@gmail.com) para solicitar acceso, correcciones, una copia o la eliminación de datos, incluidos los que aún conserven los proveedores. Podemos verificar tu identidad. No envíes contraseñas, códigos de acceso ni datos de tarjetas. Conservamos los mensajes solo mientras sea necesario para responder y cumplir obligaciones legales. Google administra sus propias cuentas y registros de pago.

Según dónde vivas, también podés tener derecho a limitar el tratamiento de datos, oponerte, retirar tu consentimiento o presentar un reclamo ante una autoridad de protección de datos.

## 10. Salud, menores y este sitio web

**Uso opcional de Health Connect.** En versiones compatibles de Android, podés ir a **Ajustes → Cuenta y sincronización → Health Connect** y permitir la escritura de datos de hidratación. La función empieza desactivada y no requiere iniciar sesión con Google. Mientras Watr está abierta, registra la cantidad, la hora, el desfase horario y el identificador de cada nuevo registro de agua confirmado, incluidos los sincronizados con el perfil activo. Watr no pide permiso para leer datos de Health Connect ni exporta el historial anterior. Otras apps que autorices, como Google Health, pueden leer estos registros y guardar copias.

Watr guarda en el teléfono información de la conexión, identificadores y horarios para evitar duplicados y procesar eliminaciones mientras la conexión esté activa. Deshacer y Borrar historial solicitan eliminar los registros correspondientes compartidos durante la conexión actual. Al dejar de compartir, revocar el permiso, cambiar de perfil o eliminar tu cuenta de Watr, se termina la conexión. Las copias ya compartidas pueden quedar guardadas. Administrá los permisos y borrá los registros desde los ajustes de Health Connect y gestioná las copias de otras apps por separado.

Watr es una herramienta de seguimiento de hábitos. Usa las cantidades de agua y metas que ingresás y no brinda asesoramiento médico. No está dirigida específicamente a menores. Escribinos si tenés dudas sobre la privacidad de un menor.

[Vercel](https://vercel.com/legal/privacy-policy) aloja estas páginas y puede registrar direcciones IP y datos del navegador o de las solicitudes para prestar y proteger el servicio. Este sitio no recibe tu historial de la app, lugares guardados ni imágenes de la cámara. Actualizaremos esta política cuando cambien nuestras prácticas y daremos aviso o pediremos consentimiento cuando corresponda.
