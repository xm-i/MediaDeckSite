---
title: Structure de la base de données
description: Tables et diagramme ER de la base de données SQLite où MediaDeck enregistre votre bibliothèque, et les précautions à prendre pour la consulter ou la modifier directement avec d’autres outils.
---

# Structure de la base de données

MediaDeck enregistre les informations de votre bibliothèque, comme les fichiers enregistrés, les étiquettes, les albums et les lieux, dans une seule base de données SQLite. Cette page s’adresse aux utilisateurs avancés qui souhaitent consulter ou modifier cette base directement avec un outil SQLite externe.

::: note
La modification directe de la base de données n’est pas prise en charge et se fait entièrement à vos risques. Si son intégrité est rompue, MediaDeck peut ne plus démarrer ou vous pouvez perdre des informations de la bibliothèque. Si vous voulez seulement consulter son contenu, ouvrez plutôt une copie du fichier.
:::

## Emplacement de la base de données

La base de données est le fichier `pix.db` du dossier des données. Ouvrez le dossier des données avec **Ouvrir le dossier des données** dans les Paramètres sous **Environnement** &gt; **Données** (pour utiliser un autre emplacement, voir [Paramètres](/docs/settings)).

Le même dossier contient aussi ces fichiers.

| Fichier | Contenu |
| --- | --- |
| `pix.db-wal` / `pix.db-shm` | Fichiers temporaires qui contiennent les modifications en cours d’écriture (mode WAL). À toujours traiter comme un ensemble avec `pix.db` |
| `pix.db.bak-v<version>-<date>` | Sauvegarde de la base de données. En plus des sauvegardes automatiques avant une mise à jour, certaines se terminent par `-manual` (créées depuis Maintenance) ou `-restore` (créées automatiquement avant une restauration) |

## Avant de modifier

Si vous souhaitez uniquement sauvegarder ou restaurer la base de données, vous pouvez le faire dans l’application depuis **Menu** &gt; **Maintenance** (voir [Outils](/docs/tools)). Pour la modifier directement avec un outil externe, suivez ces étapes.

1. Quittez MediaDeck et vérifiez dans le Gestionnaire des tâches qu’aucun `MediaDeck.exe` ne reste en cours d’exécution. Modifier la base pendant que MediaDeck tourne peut entrer en conflit avec ses écritures, ce qui peut faire perdre des modifications ou endommager la base de données.
2. Sauvegardez `pix.db` en le copiant ailleurs, avec `pix.db-wal` et `pix.db-shm` s’ils existent.
3. Ne supprimez pas seulement `pix.db-wal` et `pix.db-shm`, et ne déplacez pas seulement `pix.db`. Le fichier `-wal` peut contenir des modifications pas encore réécrites dans `pix.db`. Elles sont normalement réécrites et les fichiers supprimés quand MediaDeck se ferme.
4. Après avoir ouvert la base dans un outil externe, exécutez d’abord `PRAGMA foreign_keys = ON;`. Par défaut, SQLite n’applique ni les clés étrangères ni les suppressions qui y sont liées. Il ne se comporterait donc pas comme MediaDeck et laisserait des lignes dans d’autres tables.

## Diagramme ER

::: diagram db-schema
alt: Diagramme ER de la base de données de MediaDeck. MediaItems est au centre, relié aux informations propres à chaque type (ImageFiles, VideoFiles, PdfFiles, ArchiveFiles, FolderGroupFiles), aux lieux (Positions, PositionAddresses), aux étiquettes (Tags, TagAliases, TagCategories, MediaItemTags), aux albums (Albums, MediaItemAlbums), à l’historique de consultation (MediaItemViewHistories) et aux propriétés personnalisées (CustomProperties, CustomPropertyChoices, MediaItemCustomProperties). DbVersions est à part.
caption: Tables et relations de la version {version} de la base de données. Cliquez sur le diagramme pour l’ouvrir en taille réelle. PK désigne une clé primaire, FK une clé étrangère et UK une colonne unique. Les lignes en pointillés sont des relations où le parent est facultatif (peut être NULL).
:::

## Tables

| Table | Contenu |
| --- | --- |
| `MediaItems` | Une ligne par fichier enregistré dans la bibliothèque: chemin, taille, résolution, dates, classement, favori, description, hachages, lieu, etc. |
| `ImageFiles` / `VideoFiles` / `PdfFiles` / `ArchiveFiles` / `FolderGroupFiles` | Informations supplémentaires par type (relation un-à-un avec `MediaItems`, par exemple la position de lecture, la page ou le fichier intérieur utilisé pour la miniature, et la position où la lecture de la vidéo a été arrêtée) |
| `Positions` | Lieux (une paire latitude et longitude) et leur nom affiché |
| `PositionAddresses` | Hiérarchie d’adresses d’un lieu (pays, région/département, ville, etc. ; les lieux qui n’ont pas été recherchés n’ont pas de lignes) |
| `Tags` | Étiquettes (nom, prononciation, description, catégorie, étiquette parente) |
| `TagAliases` | Alias des étiquettes et leur prononciation |
| `TagCategories` | Catégories d’étiquettes |
| `MediaItemTags` | Quelles étiquettes sont sur quels fichiers |
| `Albums` | Albums (chemin, date de création et conditions de recherche des albums intelligents) |
| `MediaItemAlbums` | Quels fichiers sont dans quels albums (avec la date d’ajout) |
| `MediaItemViewHistories` | Historique de consultation (date `ViewedTime` et source `ViewSource`) |
| `CustomProperties` | Définitions des propriétés personnalisées (nom, type de valeur, valeurs multiples autorisées, plage numérique, types de médias cibles pour l’affichage et la disponibilité, etc.) |
| `CustomPropertyChoices` | Choix pour les propriétés personnalisées de type Choix |
| `MediaItemCustomProperties` | Valeurs des propriétés personnalisées enregistrées sur les fichiers (les fichiers sans valeur n’ont pas de lignes) |
| `DbVersions` | La version de la base de données (une seule ligne) |

Les principales colonnes de `MediaItems` sont les suivantes.

| Colonne | Contenu |
| --- | --- |
| `MediaType` | Type. 0: image, 1: vidéo, 2: PDF, 3: archive, 4: groupe de dossiers, 99: inconnu |
| `FilePath` / `DirectoryPath` | Chemin complet du fichier et son dossier parent. `FilePath` est unique, sans distinction de casse |
| `Rate` / `IsFavorite` / `UsageCount` / `Description` | Classement, favori (0 / 1), nombre d’utilisations et description |
| `TakenTime` / `CreationTime` / `ModifiedTime` / `RegisteredTime` / `LastViewedTime` | Date de prise de vue, de création, de modification, d’enregistrement et de dernière consultation |
| `Latitude` / `Longitude` | Lieu. Renvoie à une ligne de `Positions`. NULL s’il n’y a pas de lieu |
| `IsExists` / `IsCloudOnly` | Si le fichier est trouvé (0 / 1) et si son contenu est uniquement dans le cloud sans être téléchargé sur ce PC (0 / 1) |
| `HealthStatus` / `ErrorMessage` | Si le fichier a pu être lu (0: normal, 1: illisible, 2: pas encore lu) et le détail de l’erreur |
| `ThumbnailFileName` / `ThumbnailSourceFileName` | Emplacement de l’image de la miniature (un chemin relatif à `thumbs` dans le dossier des données) et emplacement de l’image d’origine définie comme miniature (un chemin relatif à `thumbnail-sources` dans le dossier des données ; NULL si aucune n’est définie ou conservée) |

Dans `Tags`, `ParentTagId` est le `TagId` de l’étiquette parente, ou NULL pour une étiquette de premier niveau.

Dans `CustomProperties`, `ValueType` indique le type de valeur (0: Texte, 1: Nombre, 2: Date, 3: Oui/Non, 4: Choix), et `InputMediaTypes` ainsi que `UnavailableMediaTypes` stockent les types de médias cibles sous forme de combinaison de bits (1: image, 2: vidéo, 4: PDF, 8: archive, 16: groupe de dossiers). Dans `MediaItemCustomProperties`, le texte et les dates (`yyyy-MM-dd`) sont enregistrés dans `Value`, les nombres et Oui/Non (0 / 1) dans `NumberValue`, et les choix dans `CustomPropertyChoiceId`.

## Colonnes enregistrées en JSON

| Colonne | Contenu |
| --- | --- |
| `MediaItems.Metadata` | Métadonnées lues dans le fichier, sous la forme `{"Entries":[{"Key":"…","Value":"…"}]}`. Toutes les valeurs sont des chaînes. Réécrites lorsque vous les relisez avec **Mettre à jour uniquement les métadonnées** |
| `MediaItems.AdditionalInfo` | Inutilisée pour le moment |
| `Albums.SmartSearchConditionJson` | Conditions de recherche d’un album intelligent. NULL indique un album ordinaire. Le format est interne à MediaDeck et peut changer d’une version à l’autre: ne le modifiez pas. Les albums intelligents n’ont pas de lignes dans `MediaItemAlbums`; leurs fichiers sont réunis par les conditions de recherche |

## Format des valeurs

- Les chaînes sont comparées sans distinction de casse (classement `NOCASE`). Il en va de même pour l’unicité des noms d’étiquette, des chemins de fichier, des chemins d’album, des noms de propriétés personnalisées et des noms de choix.
- Les dates et heures sont des chaînes de la forme `2026-12-21 13:45:00.1234567`.
- Les valeurs booléennes sont 0 et 1.

## Préserver la cohérence des données

- Supprimez autant que possible les fichiers et les étiquettes depuis MediaDeck. Si vous supprimez une ligne de `MediaItems` avec les clés étrangères activées, ses liens avec les étiquettes, les albums, les propriétés personnalisées et l’historique de consultation ainsi que ses lignes propres au type sont supprimés aussi, mais les images des miniatures dans `thumbs` et les images d’origine dans `thumbnail-sources` restent.
- Ne modifiez pas `Version` dans `DbVersions`. MediaDeck lit cette valeur à chaque démarrage pour décider s’il doit mettre à jour la structure de la base de données.
- Une fois les modifications terminées, vérifiez que `PRAGMA integrity_check;` renvoie `ok` et que `PRAGMA foreign_key_check;` ne renvoie rien.
- Si MediaDeck ne démarre plus, laissez-le fermé, supprimez `pix.db`, `pix.db-wal` et `pix.db-shm` du dossier des données et remettez vos fichiers de sauvegarde. Le détail des erreurs de démarrage est enregistré dans `log` du dossier des données.

## Mises à jour de MediaDeck et version de la base de données

Une mise à jour de MediaDeck peut ajouter des tables ou des colonnes. Dans ce cas, MediaDeck crée d’abord au démarrage une sauvegarde de l’ancienne structure (`pix.db.bak-v<version>-<date>`), puis met à jour la structure. Vous pouvez vérifier la version actuelle avec `SELECT Version FROM DbVersions;`. Pour protéger vos données, une base de données mise à jour par un MediaDeck plus récent ne peut pas être ouverte par un MediaDeck plus ancien.

| Version | Modification |
| --- | --- |
| 2 | Ajout à `MediaItems` d’index pour la recherche par dossier et par hachage |
| 3 | Ajout à `MediaItems` de la taille de la grande miniature (`LargeThumbnailSize`) |
| 4 | Fusion des noms d’étiquette en double et noms d’étiquette uniques dans `Tags` |
| 5 | Ajout à `MediaItems` de colonnes d’informations de prise de vue (comme `TakenTime`) |
| 6 | Ajout à `Tags` de l’étiquette parente (`ParentTagId`) |
| 7 | Ajout à `Albums` des conditions de recherche des albums intelligents (`SmartSearchConditionJson`) |
| 8 | Ajout à `MediaItems` de l’état de lecture du fichier (`HealthStatus`, `ErrorMessage`) |
| 9 | Ajout à `VideoFiles` de la position de lecture de la miniature (`ThumbnailTime`) |
| 10 | Ajout de `PdfFiles` et `ArchiveFiles` |
| 11 | Ajout de `FolderGroupFiles` |
| 12 | Ajout à `VideoFiles` de la position où la lecture a été arrêtée (`ResumeTime`) |
| 13 | Ajout de la date de dernière consultation (`LastViewedTime`) à `MediaItems` et de la table d’historique de consultation (`MediaItemViewHistories`) |
| 14 | Ajout du favori (`IsFavorite`) à `MediaItems` |
| 15 | Ajout des tables des propriétés personnalisées (`CustomProperties`, `CustomPropertyChoices`, `MediaItemCustomProperties`) |
| 16 | Suppression de `PositionNameDetails` et des colonnes `BoundingBox*` de `Positions`, et modification de la clé primaire de `PositionAddresses` pour utiliser `SequenceNumber` |
| 17 | Ajout de `InputMediaTypes` à `CustomProperties` pour les types de médias affichant un champ de saisie même sans valeur |
| 18 | Ajout à `MediaItems` du chemin relatif de l’image d’origine définie comme miniature (`ThumbnailSourceFileName`) |
| 19 | Ajout de `UnavailableMediaTypes` à `CustomProperties` pour les types de médias où aucune valeur ne peut être saisie |
| 20 | Ajout à `MediaItems` de l’état Cloud uniquement (`IsCloudOnly`) |

Une base de données mise à jour depuis une ancienne version peut différer légèrement d’une base nouvellement créée dans le détail des contraintes et des index. Consultez les définitions exactes avec `SELECT sql FROM sqlite_master;`.
