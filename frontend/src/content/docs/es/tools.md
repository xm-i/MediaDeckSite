---
title: Herramientas
description: Detector de archivos duplicados, confirmación de cambios de archivos, selección y regeneración masiva de miniaturas, Estadísticas y Mantenimiento (copias de seguridad y restauración).
---

# Herramientas

## Detector de archivos duplicados

En **Menu** &gt; **Buscar archivos duplicados** puede encontrar archivos con el mismo contenido aunque tengan nombres distintos.

1. Elija el **Método de comparación**. **1 MB inicial (rápido)** es más veloz, pero en casos raros puede tratar dos archivos distintos como iguales. **Archivo completo (preciso)** es exacto.
2. Haga clic en **Iniciar detección** para ver los grupos de duplicados y el espacio liberable. Al seleccionar un grupo, los archivos idénticos aparecen en paralelo como tarjetas con miniatura y detalles (carpeta, resolución, fecha de modificación, clasificación, número de etiquetas y número de usos). Las filas coloreadas indican la fecha de modificación más antigua, la clasificación más alta, el mayor número de etiquetas y el mayor número de usos del grupo como guía para elegir qué archivo conservar.
3. En cada tarjeta puede abrir el archivo, mostrarlo en el Explorador o moverlo a la papelera de reciclaje.

Los hashes usados para comparar se calculan en segundo plano. Los archivos cuyo cálculo de hash aún no ha terminado no se incluyen en la búsqueda.

::: figure docs-duplicates
alt: Ventana del Detector de archivos duplicados con grupos de archivos idénticos
:::

## Confirmación de sincronización de archivos

Cuando se mueven, renombran, eliminan o agregan archivos fuera de MediaDeck (por ejemplo, en el Explorador), aparece **Cambios en archivos (N)** en la barra de título. Haga clic para abrir **Confirmación de sincronización de archivos**.

- Use **Filtro de visualización** para alternar entre todos, movidos, eliminados, renombrados y agregados.
- En cada elemento elija **Aplicar** (actualizar la biblioteca para reflejar el cambio) o **Ignorar**. Con **Aplicar todos los mostrados** e **Ignorar todos los mostrados** puede procesarlos en bloque.
- Al aplicar un movimiento o cambio de nombre, se conservan las etiquetas y la clasificación.

::: figure docs-file-sync
alt: Ventana de Confirmación de sincronización de archivos con la lista de archivos agregados, movidos y renombrados
:::

## Seleccionar miniatura

Haga clic con el botón derecho en un único archivo y elija **Regenerar miniatura...** para abrir **Seleccionar miniatura**.

- Vídeos: vaya hasta el fotograma deseado y haga clic en **Regenerar** (<kbd>,</kbd> <kbd>.</kbd> avanzan o retroceden 1 fotograma; <kbd>Mayús</kbd>+<kbd>←</kbd> / <kbd>→</kbd> 1 segundo)
- PDF: indique el número de página
- Archivos comprimidos: elija una imagen interior
- Grupos de carpetas: elija un elemento de la carpeta
- En cualquier tipo puede usar **Examinar otra imagen...** para elegir una imagen personalizada

Cuando compruebe la miniatura nueva, haga clic en **Guardar**.

::: figure docs-thumbnail-picker
alt: 'Ventana Seleccionar miniatura: vista previa del vídeo y miniaturas actual y nueva'
:::

## Regeneración masiva de miniaturas

Seleccione varios archivos y elija **Regenerar miniatura...** para abrir **Regeneración masiva de miniaturas**.

- Configure cómo crear las miniaturas para cada tipo multimedia, como la posición del vídeo o la página del PDF.
- **Volver a crear de la misma forma que las miniaturas actuales**: vuelve a crear cada miniatura a partir de la misma posición del vídeo, página del PDF, imagen del archivo comprimido o elemento del grupo de carpetas que la miniatura actual (útil tras cambiar el tamaño de las miniaturas). Se omiten las miniaturas establecidas desde otro archivo de imagen (sin embargo, las miniaturas creadas en la v1.2.0 o versiones anteriores, aunque se hayan elegido manualmente o desde otro archivo de imagen, se generan automáticamente con el mismo método predeterminado que cuando se añadió el archivo por primera vez a la biblioteca).
- **Reintentar también los archivos con errores de lectura**: vuelve a intentar crear las miniaturas de los archivos que antes fallaron.

El proceso continúa en segundo plano aunque cierre la ventana. Puede comprobar el progreso o volver a abrir la ventana desde **Tareas en segundo plano** en la barra de estado.

::: figure docs-bulk-thumbnail-picker
alt: 'Ventana de Regeneración masiva de miniaturas: archivos a la izquierda y configuración por tipo multimedia a la derecha'
:::

## Estadísticas

En **Menu** &gt; **Estadísticas** puede consultar el resumen de su biblioteca.

- **Estado de organización**: cantidad de archivos sin etiquetas, sin clasificar o no encontrados
- **Número y tamaño por tipo**
- **Número por año de captura** (incluye al final el recuento sin fecha de captura)
- **Uso de etiquetas (30 principales)**

Al hacer clic en un elemento, la búsqueda de la pestaña actual de la ventana principal se sustituye por esa condición («Sin fecha de captura» no se puede pulsar). Por ejemplo, al hacer clic en «Sin etiquetas» verá todos los archivos que aún no ha etiquetado.

::: figure docs-statistics
alt: 'Ventana de Estadísticas: estado de organización, por tipo multimedia, por año de captura y uso de etiquetas'
:::

## Mantenimiento

En **Menu** &gt; **Mantenimiento** puede crear, restaurar y eliminar copias de seguridad de la base de datos que contiene sus etiquetas, clasificaciones, álbumes y más (no se incluyen la configuración, las miniaturas ni los archivos multimedia originales).

- **Crear copia ahora**: crea una copia de seguridad del estado actual de la base de datos mientras MediaDeck sigue abierto.
- **Copias automáticas**: se crean automáticamente antes de que una actualización cambie la estructura de la base de datos y antes de restaurar una copia. No se borran automáticamente; use **Eliminar** para mover a la papelera de reciclaje las que ya no necesite.
- **Restaurar**: haga clic en **Restaurar** en una copia y confirme para reiniciar MediaDeck y volver a ese estado. La base de datos actual también se guarda automáticamente antes de restaurar para que pueda volver atrás más tarde (las copias creadas por una versión más nueva de MediaDeck no se pueden restaurar en una versión anterior).

## Tareas en segundo plano y registros

- En **Tareas en segundo plano** de la barra de estado puede seguir el progreso del registro de archivos, la actualización de metadatos, el cálculo de hashes, la regeneración masiva de miniaturas y más.
- Si se registran errores, la barra de estado muestra cuántos hay. Haga clic para abrir la **Consola de registro** (también disponible en **Menu** &gt; **Ayuda**). En la consola de registro puede seleccionar filas y pulsar <kbd>Ctrl</kbd>+<kbd>C</kbd> para copiarlas.
