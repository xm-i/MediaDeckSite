---
title: Etiquetas
description: Cómo asignar etiquetas, administrar categorías, pronunciación, alias y etiquetas principales, y usar la lista de etiquetas de la barra lateral.
---

# Etiquetas

Las etiquetas admiten pronunciación y alias (otros nombres), de modo que «Mt. Fuji», «Fujisan» y «富士山» encuentran siempre la misma etiqueta. También puede organizarlas en categorías y en relaciones de etiqueta principal y secundaria.

## Etiquetar archivos

1. Seleccione uno o varios archivos para etiquetarlos a la vez.
2. Escriba en **Agregar etiquetas...** en el panel de detalles. Aparecerán sugerencias que coinciden con el nombre, la pronunciación o los alias; elija una para asignarla.
3. Si confirma un nombre que aún no existe, se abrirá **Crear etiqueta nueva**. Indique la pronunciación, la categoría, la descripción y los alias de etiqueta para crearla. También puede crear una categoría nueva en el mismo momento.

Al hacer clic con el botón derecho sobre una etiqueta en el panel de detalles puede elegir **Copiar nombre de etiqueta**, **Abrir el Administrador de etiquetas** o **Quitar**.

::: figure docs-tag-input
alt: Sugerencias de etiquetas en el cuadro de etiquetas del panel de detalles
:::

## Lista de etiquetas en la barra lateral

- La pestaña **Etiquetas** del panel izquierdo muestra todas sus etiquetas. Puede ordenarlas por número de usos o por nombre, filtrarlas por nombre o ir directamente a una categoría.
- Haga clic en una etiqueta para ver sus archivos. Con <kbd>Ctrl</kbd>+clic se agrega a la búsqueda actual con AND.
- Arrastre archivos sobre una etiqueta para asignársela.

## Administrador de etiquetas

Organice sus etiquetas desde **Menu** &gt; **Administrador de etiquetas**.

::: figure docs-tag-manager
alt: 'Ventana del Administrador de etiquetas: categorías a la izquierda, lista de etiquetas en el centro y detalles de la etiqueta seleccionada a la derecha'
items:
  - Categoría de etiquetas
  - Lista de etiquetas (si la principal está en otra categoría, su nombre aparece encima)
  - Nombre de etiqueta y pronunciación
  - Etiqueta principal
  - Alias de etiqueta
:::

| Campo                      | Descripción                                                                                                     |
| -------------------------- | --------------------------------------------------------------------------------------------------------------- |
| **Categoría de etiquetas** | Agrupaciones como «Personas» o «Lugares». Al eliminar una categoría, sus etiquetas pasan a «Sin categoría»      |
| **Nombre de etiqueta**     | No puede haber dos etiquetas con el mismo nombre                                                                |
| **Pronunciación**          | Cómo se lee el nombre. También sirve para buscar                                                                |
| **Etiqueta principal**     | Consulte «Etiqueta principal» más abajo                                                                         |
| **Descripción**            | Nota libre                                                                                                      |
| **Alias de etiqueta**      | Otros nombres (cada uno puede tener también su propia pronunciación). También sirven para buscar                |

**Eliminar etiqueta** quita esa etiqueta de todos los archivos. Esta acción no se puede deshacer.

## Etiqueta principal

Puede crear jerarquías, por ejemplo «Gato» y «Perro» dentro de «Animal». Al buscar o filtrar por la etiqueta principal también se encuentran los archivos con sus etiquetas secundarias.

- En la lista del Administrador de etiquetas, arrastre una etiqueta sobre otra para convertirla en secundaria. Suéltela en un espacio vacío para quitar la etiqueta principal.
- También puede buscar y elegir la etiqueta principal en el campo **Etiqueta principal**.
- Si elimina una etiqueta que tiene secundarias, estas pasan a depender de la principal que tenía la etiqueta eliminada.
