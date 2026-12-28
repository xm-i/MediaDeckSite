---
title: Outils
description: 'Recherche de doublons, confirmation de synchronisation des fichiers, choix et régénération des miniatures, Statistiques et Maintenance (sauvegardes et restauration).'
---

# Outils

## Recherche de doublons

**Menu** &gt; **Recherche de doublons** repère les fichiers au contenu identique, même lorsque leurs noms diffèrent.

1. Choisissez la **Méthode de comparaison**. **Premier MB (rapide)** est plus rapide mais peut rarement considérer deux fichiers différents comme identiques. **Fichier entier (précis)** garantit l’exactitude.
2. Cliquez sur **Lancer la détection** pour afficher les groupes de doublons et l’espace récupérable. Lorsque vous sélectionnez un groupe, les fichiers identiques s’affichent côte à côte sous forme de cartes avec miniature et détails (dossier, résolution, date de modification, classement, nombre d’étiquettes et nombre d’utilisations). Les lignes colorées indiquent la date de modification la plus ancienne, le classement le plus élevé, le plus grand nombre d’étiquettes et le plus grand nombre d’utilisations du groupe pour vous aider à choisir le fichier à conserver.
3. Depuis chaque carte, vous pouvez ouvrir le fichier, l’afficher dans l’Explorateur de fichiers ou le déplacer vers la Corbeille.

Les empreintes utilisées pour la comparaison sont calculées en arrière-plan. Les fichiers dont le calcul d’empreinte n’est pas encore terminé ne sont pas pris en compte.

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
- **Recréer de la même manière que les miniatures actuelles** : recrée chaque miniature à partir de la même position vidéo, page PDF, image d’archive ou élément du groupe de dossiers que la miniature actuelle (pratique après avoir modifié la taille des miniatures). Les miniatures définies à partir d’un autre fichier image sont ignorées (toutefois, les miniatures créées dans la v1.2.0 ou une version antérieure, même choisies manuellement ou définies à partir d’un autre fichier image, sont générées automatiquement selon la même méthode par défaut que lors du premier ajout du fichier à la bibliothèque).
- **Inclure les fichiers en erreur de lecture** : réessaie également les fichiers qui n’avaient pas pu être lus auparavant.

Le traitement continue en arrière-plan même si vous fermez la fenêtre. Suivez sa progression ou rouvrez la fenêtre depuis **Tâches en arrière-plan** dans la barre d’état.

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

## Maintenance

Dans **Menu** &gt; **Maintenance**, vous pouvez créer, restaurer et supprimer les sauvegardes de la base de données contenant vos étiquettes, classements, albums, etc. (les paramètres, les miniatures et les fichiers d’origine ne sont pas inclus).

- **Sauvegarder maintenant** : crée immédiatement une sauvegarde de la base de données pendant que MediaDeck reste ouvert.
- **Sauvegardes automatiques** : créées automatiquement avant qu’une mise à jour ne modifie la structure de la base de données et avant une restauration. Elles ne sont pas supprimées automatiquement ; utilisez **Supprimer** pour envoyer vers la Corbeille celles dont vous n’avez plus besoin.
- **Restaurer** : cliquez sur **Restaurer** sur une sauvegarde et confirmez pour redémarrer MediaDeck et revenir à cet état. La base de données actuelle est automatiquement sauvegardée avant la restauration afin de pouvoir y revenir plus tard (les sauvegardes créées par une version plus récente de MediaDeck ne peuvent pas être restaurées par une version plus ancienne).

## Tâches en arrière-plan et journaux

- **Tâches en arrière-plan** dans la barre d’état affiche la progression de l’ajout de fichiers, de la mise à jour des métadonnées, du calcul des empreintes, de la régénération des miniatures en bloc, etc.
- Lorsque des erreurs sont journalisées, leur nombre apparaît dans la barre d’état. Cliquez dessus pour ouvrir la **Console de journalisation** (également disponible dans **Menu** &gt; **Aide**). Dans la console de journalisation, sélectionnez des lignes et appuyez sur <kbd>Ctrl</kbd>+<kbd>C</kbd> pour les copier.
