---
title: Herramientas
description: Detector de archivos duplicados, confirmación de cambios de archivos, selección y regeneración masiva de miniaturas, y Estadísticas.
---

# Herramientas

## Detector de archivos duplicados

En **Menu** &gt; **Buscar archivos duplicados** puede encontrar archivos con el mismo contenido aunque tengan nombres distintos.

1. Elija el **Método de comparación**. **1 MB inicial (rápido)** es más veloz, pero en casos raros puede tratar dos archivos distintos como iguales. **Archivo completo (preciso)** es exacto.
2. Haga clic en **Iniciar detección** para ver los grupos de duplicados y el espacio liberable.
3. Puede mover los archivos sobrantes a la papelera de reciclaje desde allí mismo.

Los hashes usados para comparar se calculan en segundo plano. Los archivos cuyo hash aún no se ha calculado no se incluyen en la búsqueda.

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
- **Volver a crear de la misma forma que las miniaturas actuales**: regenera cada miniatura usando el mismo fotograma, página o imagen actual (útil tras cambiar el tamaño de las miniaturas).
- **Reintentar también los archivos con errores de lectura**: vuelve a intentar crear las miniaturas de los archivos que antes fallaron.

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

## Tareas en segundo plano y registros

- En **Tareas en segundo plano** de la barra de estado puede seguir el progreso del registro de archivos, la actualización de metadatos, el cálculo de hashes y más.
- Si se registran errores, la barra de estado muestra cuántos hay. Haga clic para abrir la **Consola de registro** (también disponible en **Menu** &gt; **Ayuda**).
