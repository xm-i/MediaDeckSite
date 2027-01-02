---
title: Structure de la base de données
description: Diagramme ER et définitions des tables (toutes les tables, colonnes, contraintes et index) de la base de données SQLite où MediaDeck enregistre votre bibliothèque, et les précautions à prendre pour la consulter ou la modifier directement avec d’autres outils.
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

Le diagramme ER n’affiche que les colonnes principales. Consultez les définitions des tables ci-dessous pour connaître l’ensemble des colonnes, contraintes et index.

## Liste des tables

| Table | Clé primaire | Rôle |
| --- | --- | --- |
| [`MediaItems`](#mediaitems) | `MediaItemId` | Informations de base pour chaque fichier enregistré dans la bibliothèque |
| [`ImageFiles`](#imagefiles) | `MediaItemId` | Informations supplémentaires pour les images (non utilisées pour le moment) |
| [`VideoFiles`](#videofiles) | `MediaItemId` | Durée, rotation, position de la miniature et position de reprise des vidéos |
| [`PdfFiles`](#pdffiles) | `MediaItemId` | Numéro de page utilisé pour la miniature du PDF |
| [`ArchiveFiles`](#archivefiles) | `MediaItemId` | Nom d’entrée utilisé pour la miniature de l’archive |
| [`FolderGroupFiles`](#foldergroupfiles) | `MediaItemId` | Chemin relatif de l’élément utilisé pour la miniature du groupe de dossiers |
| [`Positions`](#positions) | (`Latitude`, `Longitude`) | Paires latitude/longitude et noms affichés par géocodage inverse |
| [`PositionAddresses`](#positionaddresses) | (`Latitude`, `Longitude`, `SequenceNumber`) | Hiérarchie d’adresses d’un lieu (pays, région, ville, etc.) |
| [`Tags`](#tags) | `TagId` | Définitions des étiquettes (catégorie, étiquette parente, nom, prononciation, description) |
| [`TagAliases`](#tagaliases) | (`TagId`, `TagAliasId`) | Alias des étiquettes et leur prononciation |
| [`TagCategories`](#tagcategories) | `TagCategoryId` | Catégories permettant de classer les étiquettes |
| [`MediaItemTags`](#mediaitemtags) | (`MediaItemId`, `TagId`) | Table de liaison entre fichiers et étiquettes |
| [`Albums`](#albums) | `AlbumId` | Définitions des albums ordinaires et des albums intelligents |
| [`MediaItemAlbums`](#mediaitemalbums) | (`MediaItemId`, `AlbumId`) | Table de liaison entre fichiers et albums ordinaires |
| [`MediaItemViewHistories`](#mediaitemviewhistories) | `MediaItemViewHistoryId` | Historique des fichiers ouverts |
| [`CustomProperties`](#customproperties) | `CustomPropertyId` | Définitions des propriétés personnalisées |
| [`CustomPropertyChoices`](#custompropertychoices) | `CustomPropertyChoiceId` | Choix pour les propriétés personnalisées de type Choix |
| [`MediaItemCustomProperties`](#mediaitemcustomproperties) | (`MediaItemId`, `CustomPropertyId`, `Seq`) | Valeurs des propriétés personnalisées saisies sur les fichiers |
| [`DbVersions`](#dbversions) | `Id` | Version du schéma de la base de données (une seule ligne) |

## Définitions des tables

Notation utilisée dans chaque définition de table:

- Type: classe de stockage SQLite (`INTEGER` / `TEXT` / `REAL`)
- Contraintes: `PK` (clé primaire), `FK` (clé étrangère), `UK` (index unique sur une seule colonne), `NOT NULL`, `NULL` (peut être NULL), `AUTOINCREMENT`, `DEFAULT`, `NOCASE` (classement insensible à la casse)

### `MediaItems`

Table centrale contenant les informations de base de chaque fichier (ou groupe de dossiers) enregistré dans la bibliothèque.

- **Clé primaire**: `MediaItemId`
- **Clé étrangère**: (`Latitude`, `Longitude`) → `Positions`(`Latitude`, `Longitude`) (`ON DELETE NO ACTION`)
- **Index**:
  - `IX_MediaItems_FilePath` (`UNIQUE`): `FilePath`
  - `IX_MediaItems_DirectoryPath`: `DirectoryPath`
  - `IX_MediaItems_FullHash`: `FullHash`
  - `IX_MediaItems_Latitude_Longitude`: `Latitude`, `Longitude`
  - `IX_MediaItems_PreHash_IsExists`: `PreHash`, `IsExists`

| Colonne | Type | Contraintes | Description |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | Identifiant de l’élément multimédia (auto-incrémenté) |
| `MediaType` | `INTEGER` | `NOT NULL` | Type de média. `0`: image, `1`: vidéo, `2`: PDF, `3`: archive, `4`: groupe de dossiers, `99`: inconnu |
| `DirectoryPath` | `TEXT` | `NOT NULL`, `NOCASE` | Chemin complet du dossier parent |
| `FilePath` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | Chemin complet du fichier (ou dossier pour un groupe de dossiers). Unique sans distinction de casse |
| `ThumbnailFileName` | `TEXT` | `NULL`, `NOCASE` | Chemin relatif de l’image de la miniature (relatif à `thumbs/<taille>/` dans le dossier des données). `NULL` si non créée |
| `ThumbnailSize` | `INTEGER` | `NOT NULL` | Taille en pixels de la dernière miniature normale créée (`0` si aucune) |
| `LargeThumbnailSize` | `INTEGER` | `NULL` | Taille en pixels de la dernière grande miniature créée (dans `thumbs/large/<taille>/`). `NULL` si non créée |
| `ThumbnailSourceFileName` | `TEXT` | `NULL`, `NOCASE` | Chemin relatif de la copie de l’image d’origine définie comme miniature (relatif à `thumbnail-sources` dans le dossier des données). `NULL` si aucune n’est définie ou conservée |
| `Latitude` | `REAL` | `NULL`, `FK` | Latitude (degrés). Associée à `Longitude` pour référencer `Positions`. `NULL` s’il n’y a pas de lieu |
| `Longitude` | `REAL` | `NULL`, `FK` | Longitude (degrés). Associée à `Latitude` pour référencer `Positions`. `NULL` s’il n’y a pas de lieu |
| `Altitude` | `REAL` | `NULL` | Altitude (mètres). `NULL` si non disponible |
| `FileSize` | `INTEGER` | `NOT NULL` | Taille du fichier en octets (`0` pour les groupes de dossiers) |
| `Rate` | `INTEGER` | `NOT NULL` | Classement. `-1` si non classé, `1`–`5` si classé |
| `IsFavorite` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Si l’élément est un favori (`0`: non, `1`: oui) |
| `UsageCount` | `INTEGER` | `NOT NULL` | Nombre d’utilisations (total cumulé des ouvertures, etc.) |
| `Description` | `TEXT` | `NOT NULL`, `NOCASE` | Description (chaîne vide si non renseignée) |
| `Width` | `INTEGER` | `NOT NULL` | Largeur en pixels (`0` si indisponible) |
| `Height` | `INTEGER` | `NOT NULL` | Hauteur en pixels (`0` si indisponible) |
| `PreHash` | `TEXT` | `NULL`, `NOCASE` | Hachage partiel pour la détection des doublons (SHA-256 du premier Mo en hexadécimal majuscule). `NULL` si non calculé |
| `PreHashUpdatedTime` | `TEXT` | `NULL` | Date et heure du calcul de `PreHash` (heure locale). `NULL` si non calculé ou en attente |
| `FullHash` | `TEXT` | `NULL`, `NOCASE` | Hachage SHA-256 du fichier entier (hexadécimal majuscule). Calculé uniquement en cas de collision de `PreHash`, sinon `NULL` |
| `FullHashUpdatedTime` | `TEXT` | `NULL` | Date et heure du calcul de `FullHash` (heure locale). `NULL` si non calculé |
| `CreationTime` | `TEXT` | `NOT NULL` | Date de création sur le système de fichiers (heure locale) |
| `ModifiedTime` | `TEXT` | `NOT NULL` | Date de modification sur le système de fichiers (heure locale) |
| `LastAccessTime` | `TEXT` | `NOT NULL` | Date de dernier accès sur le système de fichiers (heure locale) |
| `RegisteredTime` | `TEXT` | `NOT NULL` | Date d’enregistrement dans la bibliothèque (heure locale) |
| `LastViewedTime` | `TEXT` | `NULL` | Date de dernière ouverture dans MediaDeck (heure locale). `NULL` si jamais ouvert |
| `TakenTime` | `TEXT` | `NULL` | Date de prise de vue (EXIF pour les images, date de création du conteneur pour les vidéos; heure locale). `NULL` si indisponible |
| `CameraMake` | `TEXT` | `NULL`, `NOCASE` | Fabricant de l’appareil photo extrait des métadonnées. `NULL` si indisponible |
| `CameraModel` | `TEXT` | `NULL`, `NOCASE` | Modèle de l’appareil photo extrait des métadonnées. `NULL` si indisponible |
| `LensModel` | `TEXT` | `NULL`, `NOCASE` | Modèle d’objectif extrait des métadonnées. `NULL` si indisponible |
| `IsExists` | `INTEGER` | `NOT NULL` | Si le fichier (ou dossier) existe sur le disque (`0`: introuvable, `1`: présent) |
| `IsInvalid` | `INTEGER` | `NOT NULL` | Indicateur de fichier invalide (`0` / `1`). Inutilisé pour le moment (toujours `0`) |
| `IsAutoGeneratedThumbnail` | `INTEGER` | `NOT NULL` | Si la miniature a été générée automatiquement avec la méthode par défaut (`0`: manuelle, `1`: automatique) |
| `IsUnderFolderGroup` | `INTEGER` | `NOT NULL` | Si le fichier se trouve dans un groupe de dossiers (`0`: non, `1`: oui). Utilisé pour le masquer de la liste normale |
| `IsCloudOnly` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Si son contenu est uniquement dans le cloud et non téléchargé sur ce PC (`0`: non, `1`: oui) |
| `HealthStatus` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Lisibilité du fichier. `0`: normal, `1`: illisible, `2`: pas encore lu (fichier cloud uniquement enregistré sans téléchargement) |
| `ErrorMessage` | `TEXT` | `NULL`, `NOCASE` | Message d’erreur en cas d’échec de lecture ou de téléchargement. `NULL` sinon |
| `AdditionalInfo` | `TEXT` | `NULL` | Colonne JSON réservée pour une extension future. Inutilisée pour le moment |
| `Metadata` | `TEXT` | `NULL` | Métadonnées JSON lues dans le fichier (`{"Entries":[{"Key":"…","Value":"…"}]}`) |

### `ImageFiles`

Informations supplémentaires pour les fichiers image (un-à-un avec `MediaItems`). Aucune ligne n’est créée pour le moment (réservée pour l’avenir ou la compatibilité).

- **Clé primaire**: `MediaItemId`
- **Clé étrangère**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Colonne | Type | Contraintes | Description |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` correspondant |
| `Orientation` | `INTEGER` | `NULL` | Orientation de l’image. Inutilisée pour le moment |

### `VideoFiles`

Informations supplémentaires pour les fichiers vidéo (un-à-un avec `MediaItems`).

- **Clé primaire**: `MediaItemId`
- **Clé étrangère**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Colonne | Type | Contraintes | Description |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` correspondant |
| `Duration` | `REAL` | `NULL` | Durée de la vidéo en secondes. `NULL` si indisponible |
| `Rotation` | `INTEGER` | `NULL` | Angle de rotation de la vidéo en degrés. `NULL` si absent des métadonnées |
| `ThumbnailTime` | `REAL` | `NULL` | Position de lecture (secondes) de l’image utilisée pour la miniature. `NULL` si image personnalisée ou enregistrement antérieur |
| `ResumeTime` | `REAL` | `NULL` | Position (secondes) où la lecture s’est arrêtée dans le lecteur intégré. `NULL` si jamais lue, vidéo courte ou presque terminée |

### `PdfFiles`

Informations supplémentaires pour les fichiers PDF (un-à-un avec `MediaItems`).

- **Clé primaire**: `MediaItemId`
- **Clé étrangère**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Colonne | Type | Contraintes | Description |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` correspondant |
| `ThumbnailPage` | `INTEGER` | `NULL` | Numéro de page utilisé pour la miniature (à partir de `1`). `NULL` si image personnalisée ou enregistrement antérieur |

### `ArchiveFiles`

Informations supplémentaires pour les fichiers d’archive (un-à-un avec `MediaItems`).

- **Clé primaire**: `MediaItemId`
- **Clé étrangère**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Colonne | Type | Contraintes | Description |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` correspondant |
| `ThumbnailEntry` | `TEXT` | `NULL`, `NOCASE` | Nom d’entrée de l’image de l’archive utilisée pour la miniature. `NULL` si image personnalisée ou enregistrement antérieur |

### `FolderGroupFiles`

Informations supplémentaires pour les groupes de dossiers (un-à-un avec `MediaItems`).

- **Clé primaire**: `MediaItemId`
- **Clé étrangère**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Colonne | Type | Contraintes | Description |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` correspondant |
| `ThumbnailItemPath` | `TEXT` | `NULL`, `NOCASE` | Chemin relatif (depuis le dossier du groupe) de l’élément utilisé pour la miniature. `NULL` si image personnalisée ou enregistrement antérieur |

### `Positions`

Lieux identifiés par une paire latitude/longitude et leur nom affiché obtenu par géocodage inverse.

- **Clé primaire**: (`Latitude`, `Longitude`)

| Colonne | Type | Contraintes | Description |
| --- | --- | --- | --- |
| `Latitude` | `REAL` | `PK`, `NOT NULL` | Latitude (degrés) |
| `Longitude` | `REAL` | `PK`, `NOT NULL` | Longitude (degrés) |
| `DisplayName` | `TEXT` | `NULL`, `NOCASE` | Nom affiché du lieu. `NULL` si non encore recherché ou sans correspondance |
| `IsAcquired` | `INTEGER` | `NOT NULL` | Si les données d’adresse ont été récupérées (`0`: non, `1`: oui) |

### `PositionAddresses`

Hiérarchie d’adresses (pays, région, ville, etc.) d’un lieu. Les lieux non recherchés n’ont pas de lignes.

- **Clé primaire**: (`Latitude`, `Longitude`, `SequenceNumber`)
- **Clé étrangère**: (`Latitude`, `Longitude`) → `Positions`(`Latitude`, `Longitude`) (`ON DELETE CASCADE`)

| Colonne | Type | Contraintes | Description |
| --- | --- | --- | --- |
| `Latitude` | `REAL` | `PK`, `FK`, `NOT NULL` | Latitude du lieu (`Positions.Latitude`) |
| `Longitude` | `REAL` | `PK`, `FK`, `NOT NULL` | Longitude du lieu (`Positions.Longitude`) |
| `SequenceNumber` | `INTEGER` | `PK`, `NOT NULL` | Ordre hiérarchique (croissant à partir de `0`; `0` est le niveau supérieur tel que le pays, les valeurs plus élevées sont plus précises) |
| `Type` | `TEXT` | `NOT NULL`, `NOCASE` | Type de division administrative (par exemple `country`, `region`, `locality`) |
| `Name` | `TEXT` | `NOT NULL`, `NOCASE` | Nom de lieu à ce niveau |

### `Tags`

Définitions des étiquettes utilisées dans la bibliothèque. Elles peuvent appartenir à une catégorie et avoir une étiquette parente.

- **Clé primaire**: `TagId`
- **Clés étrangères**:
  - `TagCategoryId` → `TagCategories`(`TagCategoryId`) (`ON DELETE SET NULL`)
  - `ParentTagId` → `Tags`(`TagId`) (`ON DELETE SET NULL`)
- **Index**:
  - `IX_Tags_TagName` (`UNIQUE`): `TagName`
  - `IX_Tags_TagCategoryId`: `TagCategoryId`
  - `IX_Tags_ParentTagId`: `ParentTagId`

| Colonne | Type | Contraintes | Description |
| --- | --- | --- | --- |
| `TagId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | Identifiant d’étiquette (auto-incrémenté) |
| `TagCategoryId` | `INTEGER` | `NULL`, `FK` | `TagCategories.TagCategoryId` associée. `NULL` si non catégorisée |
| `ParentTagId` | `INTEGER` | `NULL`, `FK` | `Tags.TagId` de l’étiquette parente. `NULL` pour les étiquettes de premier niveau |
| `TagName` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | Nom de l’étiquette. Unique sans distinction de casse |
| `Ruby` | `TEXT` | `NULL`, `NOCASE` | Prononciation pour la recherche et l’autocomplétion. `NULL` si non renseignée |
| `Detail` | `TEXT` | `NOT NULL`, `NOCASE` | Description de l’étiquette (chaîne vide si non renseignée) |

### `TagAliases`

Alias et prononciations associés aux étiquettes.

- **Clé primaire**: (`TagId`, `TagAliasId`)
- **Clé étrangère**: `TagId` → `Tags`(`TagId`) (`ON DELETE CASCADE`)

| Colonne | Type | Contraintes | Description |
| --- | --- | --- | --- |
| `TagAliasId` | `INTEGER` | `PK`, `NOT NULL` | Numéro de séquence distinguant les alias d’un même `TagId` (à partir de `0`) |
| `TagId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `Tags.TagId` correspondant |
| `Alias` | `TEXT` | `NOT NULL`, `NOCASE` | Nom de l’alias |
| `Ruby` | `TEXT` | `NULL`, `NOCASE` | Prononciation de l’alias. `NULL` si non renseignée |

### `TagCategories`

Définitions des catégories servant à regrouper les étiquettes.

- **Clé primaire**: `TagCategoryId`

| Colonne | Type | Contraintes | Description |
| --- | --- | --- | --- |
| `TagCategoryId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | Identifiant de catégorie d’étiquette (auto-incrémenté) |
| `TagCategoryName` | `TEXT` | `NOT NULL`, `NOCASE` | Nom de la catégorie |
| `Detail` | `TEXT` | `NOT NULL`, `NOCASE` | Description de la catégorie (chaîne vide si non renseignée) |

### `MediaItemTags`

Table de liaison représentant la relation plusieurs-à-plusieurs entre les éléments multimédias et les étiquettes.

- **Clé primaire**: (`MediaItemId`, `TagId`)
- **Clés étrangères**:
  - `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
  - `TagId` → `Tags`(`TagId`) (`ON DELETE CASCADE`)
- **Index**:
  - `IX_MediaItemTags_TagId`: `TagId`

| Colonne | Type | Contraintes | Description |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` correspondant |
| `TagId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `Tags.TagId` associée |

### `Albums`

Définitions des albums ordinaires et des albums intelligents.

- **Clé primaire**: `AlbumId`
- **Index**:
  - `IX_Albums_Path` (`UNIQUE`): `Path`

| Colonne | Type | Contraintes | Description |
| --- | --- | --- | --- |
| `AlbumId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | Identifiant d’album (auto-incrémenté) |
| `Path` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | Chemin virtuel séparé par `/` (par exemple `Voyage/2024/Hokkaido`). Unique sans distinction de casse |
| `CreatedTime` | `TEXT` | `NOT NULL` | Date de création de l’album (UTC) |
| `LastAccessedTime` | `TEXT` | `NOT NULL` | Date de dernière ouverture de l’album (UTC; pour les albums récents) |
| `SmartSearchConditionJson` | `TEXT` | `NULL`, `NOCASE` | Conditions de recherche JSON d’un album intelligent (format interne). `NULL` pour les albums ordinaires |

### `MediaItemAlbums`

Table de liaison entre les éléments multimédias et les albums ordinaires. Les albums intelligents n’ont pas de lignes ici.

- **Clé primaire**: (`MediaItemId`, `AlbumId`)
- **Clés étrangères**:
  - `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
  - `AlbumId` → `Albums`(`AlbumId`) (`ON DELETE CASCADE`)
- **Index**:
  - `IX_MediaItemAlbums_AlbumId`: `AlbumId`

| Colonne | Type | Contraintes | Description |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` correspondant |
| `AlbumId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `Albums.AlbumId` parent |
| `AddedTime` | `TEXT` | `NOT NULL` | Date d’ajout à l’album (UTC) |

### `MediaItemViewHistories`

Historique de consultation des éléments multimédias. Une ligne est ajoutée à chaque ouverture.

- **Clé primaire**: `MediaItemViewHistoryId`
- **Clé étrangère**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
- **Index**:
  - `IX_MediaItemViewHistories_MediaItemId`: `MediaItemId`
  - `IX_MediaItemViewHistories_ViewedTime_MediaItemId`: `ViewedTime`, `MediaItemId`

| Colonne | Type | Contraintes | Description |
| --- | --- | --- | --- |
| `MediaItemViewHistoryId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | Identifiant d’historique de consultation (auto-incrémenté) |
| `MediaItemId` | `INTEGER` | `FK`, `NOT NULL` | `MediaItems.MediaItemId` ouvert |
| `ViewedTime` | `TEXT` | `NOT NULL` | Date et heure d’ouverture (heure locale) |
| `ViewSource` | `INTEGER` | `NOT NULL` | Origine. `1`: visionneuse détaillée (plein écran et diaporama inclus), `2`: application externe, `3`: visionneuse Web LAN |

### `CustomProperties`

Définitions des propriétés personnalisées créées par l’utilisateur.

- **Clé primaire**: `CustomPropertyId`
- **Index**:
  - `IX_CustomProperties_PropertyName` (`UNIQUE`): `PropertyName`

| Colonne | Type | Contraintes | Description |
| --- | --- | --- | --- |
| `CustomPropertyId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | Identifiant de propriété personnalisée (auto-incrémenté) |
| `PropertyName` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | Nom de la propriété. Unique sans distinction de casse |
| `ValueType` | `INTEGER` | `NOT NULL` | Type de valeur. `0`: Texte, `1`: Nombre, `2`: Date, `3`: Oui/Non, `4`: Choix |
| `IsArray` | `INTEGER` | `NOT NULL` | Si plusieurs valeurs sont autorisées par fichier (`0`: valeur unique, `1`: plusieurs valeurs) |
| `MinValue` | `REAL` | `NULL` | Valeur numérique minimale autorisée. `NULL` si illimitée ou type non numérique |
| `MaxValue` | `REAL` | `NULL` | Valeur numérique maximale autorisée. `NULL` si illimitée ou type non numérique |
| `SortOrder` | `INTEGER` | `NOT NULL` | Ordre d’affichage (les plus petites valeurs en haut) |
| `InputMediaTypes` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Types de médias affichant un champ de saisie même sans valeur (somme de bits: `0`: aucun, `1`: image, `2`: vidéo, `4`: PDF, `8`: archive, `16`: groupe de dossiers) |
| `UnavailableMediaTypes` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Types de médias où aucune valeur ne peut être saisie (mêmes bits que `InputMediaTypes`; `0` signifie disponible pour tous les types) |

### `CustomPropertyChoices`

Choix pour les propriétés personnalisées de type Choix (`ValueType = 4`).

- **Clé primaire**: `CustomPropertyChoiceId`
- **Clé étrangère**: `CustomPropertyId` → `CustomProperties`(`CustomPropertyId`) (`ON DELETE CASCADE`)
- **Index**:
  - `IX_CustomPropertyChoices_CustomPropertyId_ChoiceName` (`UNIQUE`): `CustomPropertyId`, `ChoiceName`

| Colonne | Type | Contraintes | Description |
| --- | --- | --- | --- |
| `CustomPropertyChoiceId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | Identifiant de choix (auto-incrémenté) |
| `CustomPropertyId` | `INTEGER` | `FK`, `NOT NULL` | `CustomProperties.CustomPropertyId` parente |
| `ChoiceName` | `TEXT` | `NOT NULL`, `NOCASE` | Nom du choix. Unique sans distinction de casse dans le même `CustomPropertyId` |
| `SortOrder` | `INTEGER` | `NOT NULL` | Ordre d’affichage des choix (les plus petites valeurs en haut) |

### `MediaItemCustomProperties`

Valeurs des propriétés personnalisées saisies pour les éléments multimédias. Les fichiers sans valeur n’ont pas de lignes ici.

- **Clé primaire**: (`MediaItemId`, `CustomPropertyId`, `Seq`)
- **Clés étrangères**:
  - `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
  - `CustomPropertyId` → `CustomProperties`(`CustomPropertyId`) (`ON DELETE CASCADE`)
  - `CustomPropertyChoiceId` → `CustomPropertyChoices`(`CustomPropertyChoiceId`) (`ON DELETE CASCADE`)
- **Index**:
  - `IX_MediaItemCustomProperties_CustomPropertyId_MediaItemId`: `CustomPropertyId`, `MediaItemId`
  - `IX_MediaItemCustomProperties_CustomPropertyChoiceId_MediaItemId`: `CustomPropertyChoiceId`, `MediaItemId`

| Colonne | Type | Contraintes | Description |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` correspondant |
| `CustomPropertyId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `CustomProperties.CustomPropertyId` correspondante |
| `Seq` | `INTEGER` | `PK`, `NOT NULL` | Numéro de séquence pour plusieurs valeurs du même fichier et de la même propriété (des trous peuvent apparaître après suppression d’un choix) |
| `Value` | `TEXT` | `NULL`, `NOCASE` | Valeur pour les types Texte et Date (dates au format `yyyy-MM-dd`). `NULL` pour les autres types |
| `NumberValue` | `REAL` | `NULL` | Valeur pour les types Nombre et Oui/Non (`1` et `0` pour Oui/Non). `NULL` pour les autres types |
| `CustomPropertyChoiceId` | `INTEGER` | `NULL`, `FK` | `CustomPropertyChoices.CustomPropertyChoiceId` sélectionné pour le type Choix. `NULL` pour les autres types |

### `DbVersions`

Enregistre la version du schéma de la base de données (normalement une seule ligne avec `Id = 1`).

- **Clé primaire**: `Id`

| Colonne | Type | Contraintes | Description |
| --- | --- | --- | --- |
| `Id` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | Identifiant d’enregistrement (utilise la valeur fixe `1`) |
| `Version` | `INTEGER` | `NOT NULL` | Numéro de version actuel de la base de données (dernière: `20`) |

## Colonnes enregistrées en JSON

| Colonne | Contenu |
| --- | --- |
| `MediaItems.Metadata` | Métadonnées lues dans le fichier, sous la forme `{"Entries":[{"Key":"…","Value":"…"}]}`. Toutes les valeurs sont des chaînes. Réécrites lorsque vous les relisez avec **Mettre à jour uniquement les métadonnées** |
| `MediaItems.AdditionalInfo` | Inutilisée pour le moment |
| `Albums.SmartSearchConditionJson` | Conditions de recherche d’un album intelligent. `NULL` indique un album ordinaire. Le format est interne à MediaDeck et peut changer d’une version à l’autre: ne le modifiez pas. Les albums intelligents n’ont pas de lignes dans `MediaItemAlbums`; leurs fichiers sont réunis par les conditions de recherche |

## Format des valeurs

- Les chaînes sont comparées sans distinction de casse (classement `NOCASE`). Il en va de même pour l’unicité des noms d’étiquette, des chemins de fichier, des chemins d’album, des noms de propriétés personnalisées et des noms de choix.
- Les dates et heures sont des chaînes de la forme `2026-12-21 13:45:00.1234567`.
- Les horodatages dans `MediaItems` et `MediaItemViewHistories.ViewedTime` sont enregistrés en heure locale, tandis que `Albums.CreatedTime`, `Albums.LastAccessedTime` et `MediaItemAlbums.AddedTime` sont enregistrés en UTC.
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
