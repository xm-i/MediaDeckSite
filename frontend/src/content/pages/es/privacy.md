---
title: Política de privacidad
description: Información que gestionan la aplicación MediaDeck y este sitio web, incluidos los comentarios enviados y las conexiones externas.
lead: 'A continuación se explica qué información gestionan MediaDeck (la aplicación) y este sitio web (mediadeck.xm-i.net).'
lastUpdated: '2026-12-25'
---

Última actualización: 2026-12-25

Esta página es una traducción del original en japonés. En caso de discrepancia, prevalecerá la versión japonesa.

## La aplicación

MediaDeck crea la biblioteca leyendo los archivos de las carpetas que usted registra en su PC. El contenido de la biblioteca (archivos, etiquetas, clasificaciones, notas, ubicaciones de fotos, base de datos y miniaturas) se guarda únicamente en su PC y nunca se envía fuera, ni siquiera al desarrollador. Tampoco incluye telemetría ni envío automático de estadísticas de uso.

La aplicación solo se conecta a internet en los siguientes casos:

| Conexión            | Información enviada                                                                                                                                                                                                                                                                                                                           |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Comprobación de actualizaciones | La versión portátil consulta a GitHub y la versión de Microsoft Store consulta a la Store si existe una nueva versión (enviando la versión de la aplicación). Ambas versiones obtienen las notas de la versión desde GitHub. Si la aplicación se muestra en un idioma distinto del inglés o el japonés, solicita las notas en ese idioma, por lo que GitHub también conoce el idioma de la aplicación. No se envían datos de la biblioteca. |
| Vista de mapa       | Las imágenes del mapa se cargan desde los servidores de teselas de OpenStreetMap. Al solicitar las imágenes de la zona visible, su dirección IP y dicha zona llegan a OpenStreetMap ([política de privacidad de OpenStreetMap Foundation](https://osmfoundation.org/wiki/Privacy_Policy)). No se envían sus fotos ni sus ubicaciones exactas. |
| Envío de comentarios | Solo cuando pulsa Enviar se remite al desarrollador la información indicada en «Información recibida con los comentarios».                                                                                                                                                                                                                    |

El Visor web permite que dispositivos de la misma red se conecten a un servidor ejecutado en su PC. Los datos de la biblioteca solo circulan entre su PC y esos dispositivos y nunca se envían al desarrollador.

## Información recibida con los comentarios

Recibimos los datos enviados desde la ventana de comentarios de la aplicación y desde la página de [Comentarios](/feedback) de este sitio web.

| Información                                                                                                                             | Obligatorio / opcional                                      |
| --------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| Tipo, asunto y detalles                                                                                                                 | Obligatorio                                                 |
| Contacto (dirección de correo electrónico, cuenta en redes sociales, etc.)                                                              | Opcional                                                    |
| Captura de pantalla                                                                                                                     | Opcional                                                    |
| Entorno (versión de la aplicación, sistema operativo, etc.)                                                                             | Opcional (en la aplicación puede elegir si adjuntarlo)      |
| Estadísticas de la biblioteca (solo datos numéricos, como cantidad de archivos y tamaño de la base de datos; sin rutas, carpetas ni etiquetas) | Opcional (solo desde la aplicación)                         |
| Registros recientes (hasta 100 líneas; los nombres de usuario del registro se ocultan)                                                  | Opcional (solo desde la aplicación; desactivado por defecto) |
| Dirección IP del remitente y fecha/hora de envío                                                                                        | Se registran automáticamente                                |

### Finalidad

- Investigar y corregir errores y mejorar las funciones
- Hacer consultas o responder a sus comentarios si indicó un medio de contacto
- Usar la dirección IP para evitar envíos masivos o abusos

La información no se utiliza para ningún otro fin ni se comparte con terceros con fines publicitarios o similares.

### Servicios externos utilizados

- **Cloudflare Turnstile**: protege el formulario de comentarios de este sitio frente a envíos automatizados (bots). Se envía información del navegador a Cloudflare para realizar la verificación ([política de privacidad de Turnstile](https://www.cloudflare.com/turnstile-privacy-policy/)).
- **Slack**: se utiliza para notificar al desarrollador los nuevos comentarios recibidos. La notificación incluye el contenido enviado.

### Almacenamiento y eliminación

Los comentarios recibidos se almacenan en una base de datos en un servidor gestionado por el desarrollador durante el tiempo necesario para mejorar el producto. Si desea eliminar lo que envió, contáctenos indicando la fecha y hora aproximadas del envío y el asunto a través de la página de comentarios o en [GitHub Issues](https://github.com/xm-i/MediaDeck/issues).

## Este sitio web

- Utilizamos Cloudflare Web Analytics para conocer el número de visitas y la velocidad de carga de las páginas. Se envía a Cloudflare información como la página visitada, la página de procedencia y el tiempo de carga. Según Cloudflare, no se utilizan cookies ni localStorage, ni se identifica a las personas a partir de la dirección IP o la información del navegador ([información sobre Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/)).
- No utilizamos cookies ni seguimiento con fines publicitarios.
- La selección de idioma se guarda únicamente en el navegador (`localStorage`).
- Únicamente en las páginas en japonés, el sitio carga fuentes japonesas desde Google Fonts (empleadas en sistemas distintos de Windows), por lo que en esas páginas el navegador se conecta a los servidores de Google.
- El servidor registra los datos de acceso habituales para resolver incidencias y prevenir accesos no autorizados.

## Cambios y contacto

Si esta política se modifica, los cambios se publicarán en esta página junto con la nueva fecha de actualización. Si tiene preguntas, envíelas desde la página de [Comentarios](/feedback).
