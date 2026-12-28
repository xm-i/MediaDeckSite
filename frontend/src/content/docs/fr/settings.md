---
title: Paramètres
description: 'Présentation de chaque page de la fenêtre Paramètres et modification de l’emplacement de la bibliothèque.'
---

# Paramètres

Ouvrez cette fenêtre depuis **Menu** &gt; **Paramètres / Settings**. Les modifications sont enregistrées immédiatement.

## Environnement

::: figure docs-settings
alt: 'Page Environnement de la fenêtre Paramètres : thème, couleur d’accentuation et effet d’arrière-plan'
:::

- **Thème** : Utiliser les paramètres système, Thème clair ou Thème sombre
- **Couleur d’accentuation** : Utiliser le paramètre Windows, Bleu atténué, Ardoise, Vert sauge ou Indigo doux. Utilisée pour les sélections et les boutons principaux
- **Effet d’arrière-plan** : effet de transparence des fenêtres (Mica ou Acrylic)
- **Ouvrir le dossier des données** : ouvre le dossier où sont enregistrés les paramètres et la base de données
- **Rechercher automatiquement les mises à jour** : vérifie au démarrage puis toutes les 6 heures pendant l’exécution, et signale toute nouvelle version par une notification et un bouton dans la barre de titre. La mise à jour s’effectue depuis l’application

## Interface

- **Afficher le bouton Fermer sur les onglets** : désactivez cette option pour éviter de fermer des onglets par erreur
- **Afficher le tri / le regroupement / les filtres dans la barre d’outils** : les éléments désactivés apparaissent dans le volet gauche
- **Reprendre la lecture à la dernière position** (**Lecture des vidéos**) : mémorise la position d’arrêt pour les vidéos de 5 minutes ou plus et reprend à cet endroit à l’ouverture suivante (les vidéos arrêtées près de la fin ou de moins de 5 minutes repartent du début). Si cette option est désactivée, la lecture commence toujours depuis le début et la position n’est pas mémorisée
- **Aperçu des vidéos au survol** (**Lecture des vidéos**) : survoler brièvement une vidéo en vue Grille lance un aperçu muet depuis sa miniature. Déplacer le curseur latéralement change la position et l’éloigner l’arrête
- **Passer au fichier suivant après le classement** (**Classement**) : passe automatiquement au fichier suivant après un classement par touche numérique dans la visionneuse ou en plein écran (ne progresse pas pendant un diaporama)

## Langue et région / Language

Choisissez **Langue du système / System Default** ou l’une des 11 langues sous **Langue d’affichage / Display language**. Le changement s’applique après le redémarrage de l’application.

## Analyse

**Extensions cibles** gère les extensions de fichier et types de médias analysés par MediaDeck. Utilisez **Ajouter une extension** pour ajouter une extension (ex. : `.mp4`) et son type de média.

## Miniatures

- **Taille des petites miniatures (px)** : longueur du grand côté des miniatures dans les listes
- **Créer de grandes miniatures (médias autres que les images)** : génère également des miniatures haute résolution pour les vidéos, PDF, archives, etc. (les images utilisent le fichier d’origine)
- **Taille des grandes miniatures (px)**

Ces modifications s’appliquent aux miniatures créées par la suite. Vous pouvez recréer les miniatures existantes via [Régénération des miniatures](/docs/tools).

## Recherche

- **Chargement initial** : nombre d’éléments affichés au départ
- **Chargement incrémentiel** : nombre d’éléments ajoutés à chaque lot suivant
- **Chargement maximal** : nombre maximal d’éléments affichés

## Programmes externes

Utilisez **Ajouter un programme** pour enregistrer des applications associées à un type de média (par exemple, ouvrir les vidéos avec VLC).

- **Nom de l’outil** et **Chemin** : nom affiché et exécutable
- **Arguments** : si le champ est vide, `"{path}"` est transmis
- **Arguments avec position** : arguments utilisés par « à partir de la position de la miniature » et « à partir de la page de la miniature »
- **Par défaut** : lorsqu’activé, ce programme est utilisé par défaut pour ce type de média

| Espace réservé | Description                                                                                            |
| -------------- | ------------------------------------------------------------------------------------------------------ |
| `{path}`       | Chemin complet du fichier (placé automatiquement entre guillemets doubles)                             |
| `{dir}`        | Chemin du dossier parent (placé automatiquement entre guillemets doubles)                              |
| `{name}`       | Nom du fichier avec son extension (ex. : photo.jpg)                                                    |
| `{namenoext}`  | Nom du fichier sans son extension (ex. : photo)                                                        |
| `{ext}`        | Extension du fichier, point compris (ex. : .jpg)                                                       |
| `{seconds}`    | Position de début en secondes (ex. : 83.5) *Arguments avec position uniquement                         |
| `{ms}`         | Position de début en millisecondes (ex. : 83500) *Arguments avec position uniquement                   |
| `{time}`       | Position de début en heures:minutes:secondes (ex. : 00:01:23.500) *Arguments avec position uniquement  |
| `{page}`       | Page de début à partir de 1 (ex. : 12) *Arguments avec position uniquement                             |

## Changer l’emplacement de la bibliothèque

Ouvrez le dossier où sont enregistrés les paramètres, les fichiers d’état, les miniatures et la base de données avec **Ouvrir le dossier des données** dans les Paramètres sous **Environnement** &gt; **Données** (par défaut, `%AppData%\MediaDeck` pour la version portable, et le dossier de données d’application Store pour la version Microsoft Store). Avec la version portable, lancez MediaDeck avec `--base` pour utiliser un autre dossier.

`MediaDeck.exe --base C:\MediaDeckData`
