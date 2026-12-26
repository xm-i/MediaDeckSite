---
title: Détails, classement et notes
description: 'Informations affichées dans le volet de détails, modification du classement et de la description, date de prise de vue et appareil photo, et gestion des fichiers illisibles.'
---

# Détails, classement et notes

Le volet de détails à droite affiche les informations des fichiers sélectionnés. Vous y modifiez le classement, la description et les étiquettes.

## Informations affichées

::: figure docs-detail-pane
alt: Volet de détails présentant les informations du fichier, le classement, la description et les étiquettes. À droite, le même volet avec la section Métadonnées déployée
caption: 'Volet de détails (à droite : métadonnées déployées)'
items:
  - Classement
  - Fichier
  - Propriétés (date de prise de vue, appareil photo, etc.)
  - Métadonnées
  - Description
  - Étiquettes
:::

| Élément                   | Description                                                                                                             |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| **Classement**            | Cliquez pour attribuer une note                                                                                         |
| **Fichier**               | Nom du fichier et emplacement                                                                                           |
| **Nombre d’utilisations** | Nombre d’ouvertures du fichier depuis MediaDeck                                                                         |
| **Propriétés**            | Dates de création, modification, dernier accès, ajout et prise de vue, appareil photo, objectif, taille du fichier et résolution |
| **Métadonnées**           | Déployez cette section pour consulter EXIF, format, codecs et durée des vidéos, nombre de pages des PDF, etc.           |
| **Description**           | Note libre. Recherchable via `prop.Description`                                                                         |
| **Étiquettes**            | Voir [Étiquettes](/docs/tags)                                                                                           |

Les modifications sont enregistrées immédiatement. Sélectionnez plusieurs fichiers pour modifier ensemble leur classement et leurs étiquettes (la description n’est modifiable que si un seul fichier est sélectionné). Les informations qui diffèrent entre les fichiers s’affichent sous forme de total, de plage ou de nombre de fichiers par valeur.

Dans les vues Grille, Liste, Visionneuse (y compris en plein écran et en diaporama) et en comparaison côte à côte, vous pouvez aussi classer rapidement les fichiers avec les touches numériques (<kbd>1</kbd>–<kbd>5</kbd> pour classer, <kbd>0</kbd> pour retirer le classement ; pavé numérique pris en charge). Dans les vues Grille et Liste, le classement s’applique à tous les fichiers sélectionnés ; dans la visionneuse, uniquement au fichier affiché, et en comparaison côte à côte, uniquement à l’image active. Activez **Passer au fichier suivant après le classement** dans les Paramètres sous **Interface** &gt; **Classement** pour avancer automatiquement après avoir pressé une touche numérique dans la visionneuse ou en plein écran (ne progresse pas pendant un diaporama).

## Date de prise de vue et appareil photo

- La date de prise de vue provient des données EXIF pour les images et de la date de création interne pour les vidéos.
- Si le fichier n’en contient pas, le champ reste vide (MediaDeck ne le remplace pas par les dates du système de fichiers).
- Vous pouvez trier, grouper et rechercher par date de prise de vue, appareil photo et objectif (par exemple `prop.TakenTime` ou `prop.CameraModel`).

## Relire les métadonnées

Après avoir modifié un fichier, choisissez **Mettre à jour uniquement les métadonnées** dans son menu contextuel pour relire ses informations. Un emplacement défini manuellement sur la carte est conservé.

## Fichiers illisibles

Les fichiers endommagés et les archives impossibles à lire sont tout de même ajoutés sans miniature, accompagnés d’une notification. Le volet de détails affiche **Fichier illisible** avec les boutons suivants :

- **Réanalyser** : relit le fichier, par exemple après une mise à jour améliorant la prise en charge.
- **Ouvrir le dossier** : affiche le fichier dans l’Explorateur de fichiers.

Vous pouvez retrouver les fichiers illisibles avec `prop.HealthStatus`.
