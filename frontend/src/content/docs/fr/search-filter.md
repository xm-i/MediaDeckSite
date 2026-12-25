---
title: Recherche
description: 'Jetons de recherche, lignes OR et exclusions, conditions prop. et meta., et historique de recherche.'
---

# Recherche

Saisissez du texte dans la barre de recherche pour afficher des suggestions. Chaque condition sélectionnée devient un « jeton » que vous pouvez combiner. Appuyez sur <kbd>Ctrl</kbd>+<kbd>F</kbd> pour placer le curseur dans la barre de recherche.

## Types de conditions

| Type                         | Description                                                                                                                                                                    |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Mot clé**                  | Fichiers dont le chemin contient le texte saisi. Valider sans choisir de suggestion crée un mot clé                                                                            |
| **Étiquette**                | Suggestions par nom, prononciation ou alias. Choisir une étiquette parente inclut aussi les fichiers portant ses étiquettes enfants                                            |
| **Dossier** / **Album**      | Suggestions par nom de dossier ou d’album                                                                                                                                      |
| **Propriété** (`prop.`)      | Compare résolution, taille du fichier, classement, dates, etc. Voir la liste ci-dessous                                                                                        |
| **Métadonnées** (`meta.`)    | Recherche dans les clés et valeurs EXIF ou autres métadonnées. Laissez la clé vide pour toutes les clés. Analyse chaque fichier, ce qui peut être long dans une grande bibliothèque |
| **Zone de la carte**         | Ajoutée par **Afficher les éléments de cette zone** depuis la carte (voir [Carte](/docs/map))                                                                                  |

## AND et OR

- Toutes les conditions d’une même ligne doivent correspondre (AND).
- Ajoutez une ligne avec **+ OR** pour afficher les fichiers correspondant à l’une ou l’autre ligne (OR). Les lignes vides sont supprimées automatiquement.
- Le dossier ou l’album sélectionné dans le volet gauche et le filtre s’appliquent à toutes les lignes.

Exemple : une ligne avec l’étiquette « Chat » et `prop.Rate >= 4`, et une autre ligne avec l’étiquette « Chien », trouve les photos de chat classées 4 ou plus, ou n’importe quelle photo de chien.

::: figure docs-search-rows
alt: 'Deux lignes de conditions dans la barre de recherche : le mot clé « bird » avec un classement d’au moins 4, et le dossier Mammals'
items:
  - Enregistrer comme album intelligent
  - Jetons (mot clé et propriété)
  - « + OR » (ajoute une ligne)
  - Ligne ajoutée (jeton de dossier)
:::

## Exclure des critères

Faites un clic droit sur un jeton et choisissez **Exclure** pour rechercher les fichiers qui ne correspondent pas à cette condition. Vous pouvez aussi saisir un mot commençant par `-` (ex. : `-draft`). Mots clés, étiquettes, propriétés, métadonnées et zones de la carte peuvent être exclus.

## Propriétés (`prop.`)

Saisissez `prop.` pour afficher la liste des propriétés. Sélectionnez-en une pour ouvrir une boîte de dialogue, puis choisissez un opérateur et une valeur. Les nombres et dates acceptent `>` `>=` `=` `<=` `<` ; le texte compare une correspondance exacte ou partielle (« contient »).

::: figure docs-prop-dialog
alt: Boîte de dialogue de condition de recherche par propriété
:::

Exemples : `prop.Width >= 3840`, `prop.Rate > 3`, `prop.TagCount = 0` (sans étiquette)

| Propriété                  | Description                                            |
| -------------------------- | ------------------------------------------------------ |
| `Rate`                     | Classement (0 trouve aussi les fichiers sans classement) |
| `Width`                    | Largeur                                                |
| `Height`                   | Hauteur                                                |
| `UsageCount`               | Nombre d’utilisations                                  |
| `TagCount`                 | Nombre d’étiquettes                                    |
| `AlbumCount`               | Nombre d’albums                                        |
| `AspectRatio`              | Format (largeur ÷ hauteur ; supérieur à 1 = paysage)   |
| `FileSize`                 | Taille du fichier (ex. : 400 Mo ; 1,5 Go)              |
| `Duration`                 | Durée (ex. : 600, 10:00, 10m, 1h30m)                   |
| `CreationTime`             | Date de création                                       |
| `ModifiedTime`             | Date de modification                                   |
| `LastAccessTime`           | Date du dernier accès                                  |
| `RegisteredTime`           | Date d’ajout                                           |
| `TakenTime`                | Date de prise de vue                                   |
| `MediaType`                | Type de média                                          |
| `HealthStatus`             | État de lecture                                        |
| `IsExists`                 | Existence du fichier                                   |
| `IsInvalid`                | Fichier invalide                                       |
| `IsAutoGeneratedThumbnail` | Miniature générée automatiquement                      |
| `IsUnderFolderGroup`       | Dans un groupe de dossiers                             |
| `Description`              | Description                                            |
| `DirectoryPath`            | Chemin du dossier                                      |
| `FilePath`                 | Chemin du fichier                                      |
| `CameraMake`               | Fabricant de l’appareil photo                          |
| `CameraModel`              | Modèle d’appareil photo                                |
| `LensModel`                | Objectif                                               |

## Enregistrer une recherche

Enregistrez une recherche fréquente en [album intelligent](/docs/repository) grâce au bouton d’enregistrement à gauche de la barre de recherche. Les tris et filtres peuvent être enregistrés comme préréglages (voir [Tri, filtre et regroupement](/docs/sort-filter-group)).

## Historique

Chaque changement de recherche est conservé dans l’historique. Parcourez-le avec <kbd>Alt</kbd>+<kbd>←</kbd> / <kbd>Alt</kbd>+<kbd>→</kbd> ou les boutons précédent/suivant de votre souris.
