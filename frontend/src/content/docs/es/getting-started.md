---
title: Primeros pasos
description: Descripción general de MediaDeck, requisitos del sistema, instalación, registro de carpetas, archivos compatibles y ubicación de los datos.
---

# Primeros pasos

MediaDeck es una aplicación para Windows que reúne las fotos, vídeos, PDF y archivos comprimidos de su PC en una biblioteca que puede buscar y organizar con solo registrar sus carpetas. Los archivos no se mueven, copian ni suben, y la biblioteca (base de datos y miniaturas) también se guarda en su PC.

## Requisitos del sistema

- Windows 10 versión 1809 o posterior, o Windows 11
- x64 o ARM64
- Idiomas de la interfaz: inglés, japonés, chino simplificado, chino tradicional, coreano, alemán, español, francés, portugués de Brasil, ruso e italiano

## Instalación

Elija cualquiera de las dos opciones. Tienen las mismas funciones y ambas pueden actualizarse desde la propia aplicación.

- **Microsoft Store (recomendado)**: instálela desde [Microsoft Store](https://apps.microsoft.com/detail/9p4g7d3p2xm4).
- **Versión portátil**: descargue el archivo zip desde la página de [Descarga](/download), extráigalo donde prefiera y ejecute `MediaDeck.exe`. La primera vez puede aparecer una advertencia de SmartScreen («Más información» → «Ejecutar de todas formas»).

## Agregar las primeras carpetas

1. Abra **Menu** en la parte derecha de la barra de título y seleccione **Administrador de carpetas**.
2. Haga clic en **Agregar** y elija la carpeta que contiene sus fotos o vídeos.
3. El escaneo comienza en segundo plano. Puede ver el progreso en «Tareas en segundo plano» en la barra de estado y los archivos aparecerán en la lista a medida que se registren.

Una vez registradas sus carpetas, puede buscar desde la barra de búsqueda o agregar etiquetas en el panel de detalles. Continúe con [Ventana principal y uso básico](/docs/basic-operations).

::: figure docs-folder-manager
alt: 'Ventana del Administrador de carpetas: lista de carpetas registradas y configuración de carpeta'
items:
  - Agregar
  - Escanear todo
  - 'Configuración de carpeta (Agrupar subcarpetas, Escanear automáticamente al iniciar)'
:::

## Archivos compatibles

| Tipo                     | Formatos                                                                                                          |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| **Imágenes**             | JPEG, PNG, GIF, BMP, TIFF, WebP, HEIF/HEIC, PSD, RAW (ARW, CR2, CR3, DNG, NEF, ORF, PEF, RAF, RW2), ICO, PCX, Netpbm y más |
| **Vídeos**               | MP4, MKV, AVI, MOV, WebM, WMV y otros formatos compatibles con FFmpeg                                             |
| **PDF**                  | Vista previa de páginas y miniaturas                                                                              |
| **Archivos comprimidos** | ZIP, 7z, RAR (usa una imagen interior como miniatura y permite pasar las páginas en el visor de detalles)         |

::: note
WebP, PSD, RAW de cámara (ARW, CR2, CR3, DNG, NEF, ORF, PEF, RAF, RW2), 7z y RAR solo se incluyen de forma predeterminada en instalaciones nuevas. Si ha actualizado desde una versión anterior o desea leer otros formatos (por ejemplo, ICO, PCX o Netpbm), agregue sus extensiones en Configuración &gt; **Escaneo** &gt; **Extensiones incluidas**.
:::

## Dónde se guarda la biblioteca

Puede abrir la carpeta donde se almacenan la configuración, los archivos de estado, las miniaturas y la base de datos con **Abrir carpeta de datos** en Configuración &gt; **Entorno** &gt; **Datos** (la ubicación predeterminada de la versión portátil es `%AppData%\MediaDeck` y la versión de Microsoft Store usa la carpeta de datos de la aplicación de la Store).

En la versión portátil, si desea guardar la biblioteca en otra ubicación, inicie MediaDeck con `--base` seguido de la carpeta (también se admiten `--base=<ruta>` y `/base:<ruta>`).

`MediaDeck.exe --base C:\MediaDeckData`
