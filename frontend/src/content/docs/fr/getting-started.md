---
title: Prise en main
description: 'Présentation de MediaDeck, configuration requise, installation, ajout de dossiers, fichiers pris en charge et emplacement de la bibliothèque.'
---

# Prise en main

MediaDeck est une application Windows qui transforme les dossiers contenant vos photos, vidéos, PDF et archives sur votre PC en une bibliothèque facile à rechercher et à organiser. Vos fichiers ne sont jamais déplacés, copiés ni envoyés en ligne, et la bibliothèque (base de données et miniatures) reste sur votre PC.

## Configuration requise

- Windows 10 version 1809 ou ultérieure, ou Windows 11
- x64 ou ARM64
- Langues d’affichage : japonais, anglais, chinois simplifié, chinois traditionnel, coréen, allemand, espagnol, français, portugais du Brésil, russe et italien

## Installation

Choisissez l’une des deux versions. Les fonctionnalités sont identiques et les deux se mettent à jour depuis l’application.

- **Microsoft Store (recommandé)** : installez-la depuis le [Microsoft Store](https://apps.microsoft.com/detail/9p4g7d3p2xm4).
- **Version portable** : téléchargez l’archive zip depuis la page [Télécharger](/download), extrayez-la où vous voulez et lancez `MediaDeck.exe`. SmartScreen peut afficher un avertissement au premier lancement (« Informations complémentaires », puis « Exécuter quand même »).

## Ajouter vos premiers dossiers

1. Ouvrez **Menu** à droite de la barre de titre, puis sélectionnez **Gestion des dossiers**.
2. Cliquez sur **Ajouter** et choisissez un dossier contenant vos photos ou vidéos.
3. L’analyse démarre en arrière-plan. Vous pouvez suivre sa progression dans « Tâches en arrière-plan » sur la barre d’état, et les fichiers apparaissent dans la liste dès leur ajout.

Une fois vos dossiers ajoutés, lancez une recherche dans la barre dédiée ou attribuez des étiquettes depuis le volet de détails. Consultez ensuite [Fenêtre principale](/docs/basic-operations).

::: figure docs-folder-manager
alt: Fenêtre Gestion des dossiers avec la liste des dossiers ajoutés et les paramètres du dossier
items:
  - Ajouter
  - Tout analyser
  - Paramètres du dossier (Grouper les sous-dossiers, Analyser automatiquement au démarrage)
:::

## Fichiers pris en charge

| Type         | Formats                                                                                                                 |
| ------------ | ----------------------------------------------------------------------------------------------------------------------- |
| **Images**   | JPEG, PNG, GIF, BMP, TIFF, WebP, HEIF/HEIC, PSD, RAW (ARW, CR2, CR3, DNG, NEF, ORF, PEF, RAF, RW2), ICO, PCX, Netpbm, etc. |
| **Vidéos**   | MP4, MKV, AVI, MOV, WebM, WMV et les autres formats lisibles par FFmpeg                                                 |
| **PDF**      | Aperçu des pages et miniatures                                                                                          |
| **Archives** | ZIP, 7z, RAR (une image interne sert de miniature et vous pouvez tourner les pages dans la visionneuse)                 |

::: note
WebP, PSD, les fichiers RAW d’appareil photo (ARW, CR2, CR3, DNG, NEF, ORF, PEF, RAF, RW2), 7z et RAR ne sont inclus par défaut que pour les nouvelles installations. Si vous avez mis à jour depuis une version antérieure ou souhaitez analyser d’autres formats (comme ICO, PCX ou Netpbm), ajoutez leurs extensions dans les Paramètres sous **Analyse** &gt; **Extensions cibles**.
:::

## Emplacement de la bibliothèque

Ouvrez le dossier où sont enregistrés les paramètres, les fichiers d’état, les miniatures et la base de données via **Ouvrir le dossier des données** dans les Paramètres sous **Environnement** &gt; **Données** (par défaut, `%AppData%\MediaDeck` pour la version portable, et le dossier de données d’application Store pour la version Microsoft Store).

Avec la version portable, lancez MediaDeck avec `--base` suivi d’un dossier pour placer la bibliothèque ailleurs (`--base=<chemin>` et `/base:<chemin>` fonctionnent également).

`MediaDeck.exe --base C:\MediaDeckData`
