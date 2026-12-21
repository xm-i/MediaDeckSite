---
title: Outils
description: 'Recherche de doublons, confirmation de synchronisation des fichiers, choix et régénération des miniatures, et Statistiques.'
---

# Outils

## Recherche de doublons

**Menu** &gt; **Recherche de doublons** repère les fichiers au contenu identique, même lorsque leurs noms diffèrent.

1. Choisissez la **Méthode de comparaison**. **Premier MB (rapide)** est plus rapide mais peut rarement considérer deux fichiers différents comme identiques. **Fichier entier (précis)** garantit l’exactitude.
2. Cliquez sur **Lancer la détection** pour afficher les groupes de doublons et l’espace récupérable.
3. Déplacez les copies superflues directement vers la Corbeille.

Les empreintes utilisées pour la comparaison sont calculées en arrière-plan. Les fichiers dont l’empreinte n’est pas encore calculée ne sont pas pris en compte.

::: figure docs-duplicates
alt: Fenêtre Détection des doublons listant des groupes de fichiers identiques
:::

## Confirmation de synchronisation des fichiers

Lorsque des fichiers sont déplacés, renommés, supprimés ou ajoutés en dehors de MediaDeck (par exemple dans l’Explorateur de fichiers), la notification **Modifications de fichiers (N)** apparaît dans la barre de titre. Cliquez dessus pour ouvrir **Confirmation de synchronisation des fichiers**.

- Utilisez **Filtre d’affichage** pour basculer entre Tout, Déplacement, Suppression, Renommage et Ajout.
- Pour chaque élément, choisissez **Appliquer** (mettre à jour la bibliothèque) ou **Ignorer**. Les boutons **Appliquer tous les éléments affichés** et **Ignorer tous les éléments affichés** permettent un traitement groupé.
- Lorsque vous appliquez un déplacement ou un renommage, les étiquettes et le classement sont conservés.

::: figure docs-file-sync
alt: Fenêtre Confirmation de synchronisation des fichiers listant les fichiers ajoutés, déplacés et renommés
:::

## Choisir une miniature

Faites un clic droit sur un fichier et choisissez **Régénérer la miniature** pour ouvrir **Choix de la miniature**.

- Vidéos : placez-vous sur une image et cliquez sur **Régénérer** (<kbd>,</kbd> <kbd>.</kbd> avancent ou reculent d’une image, <kbd>Maj</kbd>+<kbd>←</kbd> / <kbd>→</kbd> d’une seconde)
- PDF : indiquez un numéro de page
- Archives : sélectionnez une image interne
- Groupes de dossiers : sélectionnez un élément interne
- Quel que soit le type, **Choisir une image...** vous permet d’utiliser une image personnalisée

Vérifiez la nouvelle miniature, puis cliquez sur **Enregistrer**.

::: figure docs-thumbnail-picker
alt: Fenêtre Choix de la miniature avec aperçu vidéo et miniatures actuelle et nouvelle
:::

## Régénérer les miniatures en bloc

Sélectionnez plusieurs fichiers et choisissez **Régénérer la miniature** pour ouvrir **Régénération des miniatures**.

- Configurez la méthode de génération pour chaque type de média, comme la position vidéo ou la page PDF.
- **Recréer de la même manière que les miniatures actuelles** : reprend la même image, page ou illustration que chaque miniature actuelle (pratique après avoir modifié la taille des miniatures).
- **Inclure les fichiers en erreur de lecture** : réessaie également les fichiers qui n’avaient pas pu être lus auparavant.

::: figure docs-bulk-thumbnail-picker
alt: 'Fenêtre Régénération des miniatures : fichiers cibles à gauche et paramètres par type de média à droite'
:::

## Statistiques

**Menu** &gt; **Statistiques** présente le contenu de votre bibliothèque.

- **Éléments à organiser** : nombre de fichiers sans étiquette, sans classement et introuvables
- **Nombre et taille par type**
- **Nombre par année de prise de vue** (les fichiers sans date de prise de vue apparaissent également à la fin)
- **Utilisation des étiquettes (30 premières)**

Cliquez sur un élément pour remplacer la recherche de l’onglet actif de la fenêtre principale par ce critère (« Sans date de prise de vue » n’est pas cliquable). Par exemple, cliquez sur « Sans étiquette » pour lister les fichiers qui n’en ont pas encore.

::: figure docs-statistics
alt: 'Fenêtre Statistiques : éléments à organiser, nombre par type, par année de prise de vue et utilisation des étiquettes'
:::

## Tâches en arrière-plan et journaux

- **Tâches en arrière-plan** dans la barre d’état affiche la progression de l’ajout de fichiers, de la mise à jour des métadonnées, du calcul des empreintes, etc.
- Lorsque des erreurs sont journalisées, leur nombre apparaît dans la barre d’état. Cliquez dessus pour ouvrir la **Console de journalisation** (également disponible dans **Menu** &gt; **Aide**).
