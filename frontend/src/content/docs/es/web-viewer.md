---
title: Visor web
description: 'Explore su biblioteca desde el navegador de un teléfono o tableta: conexión, PIN y HTTPS.'
---

# Visor web

El Visor web le permite ver la biblioteca del PC desde el navegador de un teléfono o tableta conectados a la misma red. No es necesario instalar ninguna aplicación en el dispositivo.

::: note
Solo pueden conectarse dispositivos de la misma red local. Úselo únicamente en redes de confianza, como la de su casa, y nunca en redes Wi-Fi públicas.
:::

## Cómo conectarse

1. Abra **Menu** &gt; **Visor web**.
2. Haga clic en **Iniciar**. La primera vez puede que el Firewall de Windows le pida permiso.
3. Escanee el **Código QR** con la cámara del teléfono o escriba la **URL** en el navegador.

- Aunque cierre la ventana, el servidor sigue activo. Para detenerlo, haga clic en **Detener**.
- Active **Iniciar al abrir MediaDeck** para que se inicie automáticamente cada vez.
- Si su PC está conectado a varias redes, elija la dirección de la misma red que su teléfono en **Dirección del código QR**.

::: figure docs-web-viewer-window
alt: 'Ventana del Visor web: estado del servidor y código QR de conexión'
items:
  - Iniciar / Detener
  - Configuración de conexión
  - Código QR y URL
:::

## Qué puede hacer en el navegador

- Buscar por palabra clave, con sugerencias de etiquetas y carpetas
- Use **Explorar** para filtrar por carpeta, etiqueta o álbum, y también por valoración o con los filtros guardados en la aplicación
- Filtrar por tipo multimedia (todos, imágenes, vídeos, PDF, archivos comprimidos)
- Ordenar (de forma predeterminada por fecha de registro; también puede usar las condiciones de ordenación guardadas en la aplicación e invertir el orden)
- Ver fotos y vídeos: deslice para ir al anterior o siguiente, y pellizque o toque dos veces para ampliar. Con ⓘ verá la fecha de captura, las etiquetas, la valoración, etc.; en ⋯ encontrará **Presentación** y la descarga
- Los vídeos se reanudan en la misma posición que en la aplicación. También puede cambiar la velocidad y saltar 10 segundos
- Los formatos que el navegador no puede mostrar, como HEIC, RAW, MKV y WMV, se convierten al momento. Si un vídeo sigue sin reproducirse, use **Copiar URL para reproductor externo** y ábralo en una aplicación como VLC.

::: figure docs-web-viewer-phone
alt: Visor web abierto en el navegador de un teléfono
caption: Vista en el navegador de un teléfono
:::

## Leer archivos comprimidos y PDF

- Abra un archivo y pulse **Leer** para leerlo página a página sin descargarlo
- Deslice o toque el borde izquierdo o derecho de la pantalla para pasar de página. Toque el centro para mostrar u ocultar la barra con la que puede ir a otra página
- La flecha de la esquina superior derecha cambia el sentido de lectura (de izquierda a derecha o de derecha a izquierda). El navegador recuerda su elección
- La próxima vez, el archivo se abre en la página en la que estaba. Descargue los archivos que no se puedan abrir aquí, como los protegidos con contraseña

## Configuración de conexión

| Opción            | Descripción                                                                                                                                                                  |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Requerir un PIN** | Solo pueden ver la biblioteca los dispositivos que escaneen el código QR o abran la URL e introduzcan el PIN de 6 dígitos. Al escanear el QR la sesión ya queda iniciada; no lo muestre a otras personas |
| **Usar HTTPS**    | Cifra la conexión. Se requiere un certificado (véase abajo)                                                                                                                  |
| **Número de puerto** | Cámbielo si otra aplicación ocupa el puerto (80, 443, 1024–65535)                                                                                                            |
| **Nombre de dominio** | Si ha asignado un nombre a este PC con su propio servidor DNS o archivo hosts, escríbalo para generar la URL y el código QR con ese nombre                                   |
| **Mantener el PC activo durante la visualización** | Evita que el PC entre en suspensión automáticamente mientras se ve la biblioteca desde un teléfono u otro dispositivo. Activado de forma predeterminada |

Cuando **Requerir un PIN** está activado, al hacer clic en **Volver a emitir** en **Volver a emitir el código QR y el PIN** se cierra la sesión de todos los dispositivos. El código QR y el PIN también cambian al reiniciar MediaDeck, pero los dispositivos que ya han iniciado sesión la mantienen durante 30 días desde el último acceso.

**Dispositivos recientes** muestra los dispositivos con la sesión iniciada y los que se han conectado desde que se inició MediaDeck. Cuando **Requerir un PIN** está activado, use **Desconectar** para cerrar la sesión de un solo dispositivo.

## Certificado HTTPS

- **Crear con MediaDeck**: genera un certificado autofirmado para el nombre del equipo, el nombre de dominio y las direcciones IP de este PC. El navegador mostrará una advertencia salvo que lo marque como de confianza en el dispositivo.
- **Importar desde un archivo**: importa un certificado PFX (.pfx / .p12) o PEM (.pem / .crt / .cer) junto con su clave privada. Con un certificado emitido para su nombre de dominio no aparecerá la advertencia.

El certificado y su clave privada se guardan en el almacén de certificados de Windows del usuario actual.
