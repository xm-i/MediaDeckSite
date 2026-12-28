---
title: Configuración
description: Opciones de cada página de la ventana de Configuración y cómo cambiar la ubicación de los datos.
---

# Configuración

Se abre desde **Menu** &gt; **Configuración / Settings**. Los cambios se guardan inmediatamente.

## Entorno

::: figure docs-settings
alt: 'Página Entorno de la ventana de Configuración: tema, color de énfasis y efecto de fondo'
:::

- **Tema**: Usar la configuración del sistema, Tema claro o Tema oscuro
- **Color de énfasis**: Usar la configuración de Windows, Azul apagado, Pizarra, Verde azulado salvia o Índigo suave. Se aplica a las selecciones y los botones principales
- **Efecto de fondo**: efecto de transparencia de la ventana (Mica o Acrylic)
- **Abrir carpeta de datos**: abre la carpeta donde se guardan la configuración y la base de datos
- **Buscar nuevas versiones automáticamente**: comprueba si hay actualizaciones al iniciar y cada 6 horas durante el uso, avisando con una notificación y un botón en la barra de título. Puede actualizar desde la propia aplicación

## Interfaz

- **Mostrar el botón Cerrar en las pestañas**: desactívelo para evitar cerrar pestañas por accidente
- **Mostrar la ordenación / la agrupación / los filtros en la barra de herramientas**: los elementos desactivados se muestran en el panel izquierdo
- **Continuar donde lo dejó** (**Reproducción de vídeo**): recuerda dónde dejó un vídeo de 5 minutos o más y continúa desde ahí la próxima vez (los vídeos vistos casi hasta el final o de menos de 5 minutos se reproducen desde el principio). Si se desactiva, siempre se reproducen desde el principio y no se guarda la posición
- **Vista previa de vídeos al pasar el ratón** (**Reproducción de vídeo**): al mantener el puntero sobre un vídeo en la cuadrícula, se reproduce una vista previa sin sonido desde la posición de la miniatura; al moverlo a izquierda o derecha cambia la posición y al apartarlo se detiene
- **Pasar al archivo siguiente después de clasificar** (**Clasificación**): en el visor de detalles y a pantalla completa, pasa automáticamente al archivo siguiente después de asignar una clasificación con las teclas numéricas (no avanza durante la presentación)

## Idioma y región / Language

En **Idioma de la interfaz / Display language**, elija el predeterminado del sistema o uno de los 11 idiomas disponibles. El cambio surte efecto al reiniciar la aplicación.

## Escaneo

En **Extensiones incluidas** puede administrar las extensiones y tipos multimedia que escanea MediaDeck. Use **Agregar extensión** para agregar una extensión (por ejemplo, `.mp4`) junto con su tipo multimedia.

## Miniaturas

- **Tamaño de las miniaturas pequeñas (px)**: lado largo de las miniaturas mostradas en las listas
- **Crear miniaturas grandes (excepto imágenes)**: genera también miniaturas de alta resolución para ampliar vídeos, PDF, archivos comprimidos, etc. (las imágenes usan el archivo original)
- **Tamaño de las miniaturas grandes (px)**

Los cambios se aplican a las miniaturas creadas a partir de ese momento. Para rehacer las existentes, use [Regeneración masiva de miniaturas](/docs/tools).

## Búsqueda

- **Carga inicial**: número de elementos que se cargan primero
- **Carga incremental**: número de elementos que se agregan cada vez después
- **Carga máxima**: número máximo de elementos que se muestran

## Programas externos

Use **Agregar programa** para registrar aplicaciones que abren cada tipo multimedia (por ejemplo, abrir vídeos con VLC).

- **Nombre de la herramienta** y **Ruta**: nombre visible y ejecutable
- **Argumentos**: si se deja en blanco, se pasa `"{path}"`
- **Argumentos con posición**: argumentos usados al abrir «desde la posición de la miniatura» o «desde la página de la miniatura»
- **Predeterminada**: si se activa, esta aplicación se usa para abrir ese tipo multimedia

| Marcador      | Descripción                                                                                          |
| ------------- | ---------------------------------------------------------------------------------------------------- |
| `{path}`      | Ruta completa del archivo (se encierra automáticamente entre comillas dobles)                        |
| `{dir}`       | Ruta de la carpeta principal (se encierra automáticamente entre comillas dobles)                     |
| `{name}`      | Nombre de archivo con extensión (ej.: photo.jpg)                                                     |
| `{namenoext}` | Nombre de archivo sin extensión (ej.: photo)                                                         |
| `{ext}`       | Extensión de archivo con el punto (ej.: .jpg)                                                        |
| `{seconds}`   | Posición de inicio en segundos (p. ej., 83.5) *solo en Argumentos con posición                       |
| `{ms}`        | Posición de inicio en milisegundos (p. ej., 83500) *solo en Argumentos con posición                  |
| `{time}`      | Posición de inicio como horas:minutos:segundos (p. ej., 00:01:23.500) *solo en Argumentos con posición |
| `{page}`      | Página inicial, contando desde 1 (p. ej., 12) *solo en Argumentos con posición                       |

## Cambiar la ubicación de la biblioteca

Puede abrir la carpeta donde se guardan la configuración, los archivos de estado, las miniaturas y la base de datos con **Abrir carpeta de datos** en Configuración &gt; **Entorno** &gt; **Datos** (la versión portátil usa `%AppData%\MediaDeck` de forma predeterminada y la versión de Microsoft Store usa la carpeta de datos de la aplicación de la Store). En la versión portátil, inicie MediaDeck con `--base` para usar otra carpeta.

`MediaDeck.exe --base C:\MediaDeckData`
