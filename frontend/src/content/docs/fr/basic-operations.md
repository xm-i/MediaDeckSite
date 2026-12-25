---
title: Fenêtre principale
description: 'Les éléments de la fenêtre principale, les onglets et fenêtres, les quatre vues, ainsi que l’ouverture, la copie, le renommage, le déplacement et la suppression de fichiers.'
---

# Fenêtre principale

## Éléments de la fenêtre

::: figure docs-main-window
alt: 'Fenêtre principale de MediaDeck : liste des dossiers à gauche, grille de miniatures au centre et volet de détails à droite'
items:
  - Onglets
  - Menu
  - Volet gauche (dossiers, albums, étiquettes)
  - Barre d’outils (barre de recherche, Tri, Grouper par, Filtre)
  - Visionneuse
  - Volet de détails
  - Barre d’état (sélecteur de vue, taille des miniatures)
:::

| Zone                | Contenu                                                                                                                                      |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| **Barre de titre**  | Onglets, notifications **Modifications de fichiers (N)** et **Mise à jour** (uniquement s’il y a lieu), et le bouton **Menu**                |
| **Volet gauche**    | Listes des **dossiers**, **albums** et **étiquettes**. Votre sélection définit la portée affichée                                            |
| **Barre d’outils**  | Barre de recherche, **Tri**, **Grouper par** et **Filtre**                                                                                   |
| **Visionneuse**     | Résultats de la recherche en vue Grille, Liste, Visionneuse ou Carte                                                                         |
| **Volet de détails** | Informations sur les fichiers sélectionnés, classement, description et étiquettes                                                           |
| **Barre d’état**    | Nombre d’éléments et durée de recherche, sélecteur de vue, taille des miniatures, **Affichage** (informations sur les miniatures) et tâches en arrière-plan |

Faites glisser la bordure entre les volets pour les redimensionner. Vous pouvez masquer ou afficher le volet gauche et le volet de détails avec le bouton en haut de chaque volet, ou avec <kbd>Ctrl</kbd>+<kbd>B</kbd> (volet gauche) et <kbd>Ctrl</kbd>+<kbd>Maj</kbd>+<kbd>B</kbd> (volet de détails). Lorsqu’ils sont masqués, rouvrez-les avec les boutons situés sur les bords de la fenêtre. Vous pouvez déplacer Tri, Grouper par et Filtre dans le volet gauche depuis les Paramètres sous **Interface** &gt; **Barre d’outils**.

**Menu** regroupe Gestion des étiquettes, Gestion des dossiers, Recherche de doublons, Statistiques, Visionneuse web, Maintenance, Paramètres / Settings, Aide (À propos de MediaDeck, Informations de licence, Envoyer des commentaires, Console de journalisation) et Quitter.

## Onglets et fenêtres

- Appuyez sur <kbd>Ctrl</kbd>+<kbd>T</kbd> pour ouvrir un nouvel onglet et <kbd>Ctrl</kbd>+<kbd>W</kbd> pour le fermer. Un nouvel onglet reprend l’état du dernier onglet utilisé.
- Chaque onglet conserve sa recherche, son tri, son filtre, son regroupement, sa vue, la taille des volets et l’état des arborescences, qui sont restaurés au lancement suivant. La position et la taille de la fenêtre sont également mémorisées et restaurées au lancement suivant.
- Faites glisser les onglets pour modifier leur ordre, les déplacer vers la barre d’onglets d’une autre fenêtre ou les détacher dans une nouvelle fenêtre.
- Pour renommer un onglet, en plus du clic droit puis **Renommer l’onglet**, vous pouvez double-cliquer dessus ou appuyer sur <kbd>F2</kbd> lorsqu’il est sélectionné.
- Faites un clic droit sur un onglet pour **Renommer l’onglet**, **Déplacer l’onglet vers une nouvelle fenêtre**, **Déplacer l’onglet vers une autre fenêtre** ou **Fermer l’onglet**.
- Lorsque vous fermez une fenêtre qui contient encore des onglets, vous pouvez les transférer vers une autre fenêtre ou les fermer.
- Pour éviter de fermer un onglet par erreur, masquez le bouton Fermer dans les Paramètres sous **Interface** &gt; **Onglets** (la fermeture reste possible via le menu contextuel).

## Les quatre vues

Changez de vue grâce aux boutons de la barre d’état.

| Vue             | Contenu                                                                                                                  |
| --------------- | ------------------------------------------------------------------------------------------------------------------------ |
| **Grille**      | Miniatures. Ajustez leur taille dans la barre d’état et utilisez **Affichage** pour superposer des icônes ou des détails |
| **Liste**       | Tableau affichant nom du fichier, résolution, taille, date de création et classement                                     |
| **Visionneuse** | Grand aperçu avec une bande de miniatures en dessous. Voir [Visionneuse détaillée](/docs/viewer)                         |
| **Carte**       | Fichiers géolocalisés affichés sur une carte. Voir [Carte](/docs/map)                                                    |

En vue Grille, survolez brièvement une vidéo pour lancer un aperçu muet à partir de la position de sa miniature. Déplacez le curseur vers la gauche ou la droite pour parcourir la vidéo, puis éloignez-le pour arrêter l’aperçu (désactivable dans les Paramètres sous **Interface** &gt; **Lecture des vidéos**).

Les listes volumineuses se chargent par lots. Cliquez sur **Charger plus** en bas de la liste pour afficher la suite (vous pouvez ajuster la taille des lots dans les Paramètres sous **Recherche**).

## Ouvrir des fichiers

- Appuyez sur <kbd>Enter</kbd> ou double-cliquez pour ouvrir un fichier avec le programme externe par défaut défini pour son type de média ou, à défaut, avec l’application associée dans Windows (un groupe de dossiers ouvre son dossier dans MediaDeck).
- Pour afficher les fichiers directement dans MediaDeck, passez en vue [Visionneuse](/docs/viewer).
- Les autres applications enregistrées sous [Programmes externes](/docs/settings) apparaissent dans le menu contextuel sous **Ouvrir avec &lt;nom de l’outil&gt;** (ou **Ouvrir avec un programme externe** si aucun nom d’outil n’est défini).
- **Lire à partir de la position de la miniature** (vidéos) et **Afficher à partir de la page de la miniature** (PDF et archives) ouvrent le fichier à l’endroit utilisé pour sa miniature.

## Opérations sur les fichiers

Faites un clic droit sur un ou plusieurs fichiers sélectionnés pour accéder aux actions suivantes.

| Action                                                 | Effet                                                                                                                            |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| **Ouvrir le dossier**                                  | Ouvre l’Explorateur de fichiers en sélectionnant le fichier                                                                      |
| **Copier le chemin du fichier**, **Copier le fichier** | Permet de coller dans d’autres applications                                                                                      |
| **Copier l’image**                                     | Copie l’image elle-même dans le Presse-papiers                                                                                   |
| **Renommer** (<kbd>F2</kbd>)                           | Renomme le fichier. Le classement et les étiquettes sont conservés                                                               |
| **Déplacer vers...**                                   | Choisit une destination parmi les dossiers ajoutés (au sein de la bibliothèque uniquement)                                       |
| **Déplacer vers la Corbeille**                         | Envoie le fichier dans la Corbeille Windows. Le fichier reste récupérable, mais ses étiquettes et informations MediaDeck sont perdues |
| **Retirer de la bibliothèque** (<kbd>Suppr</kbd>)      | Retire le fichier de la bibliothèque. Le fichier sur le disque est conservé                                                      |

Le menu inclut également **Ajouter à l’album**, **Comparer côte à côte** (lorsque 2 à 4 images sont sélectionnées ; voir [Visionneuse détaillée](/docs/viewer)), **Régénérer la miniature**, **Mettre à jour uniquement les métadonnées** et **Réanalyser**. Faites glisser des fichiers vers l’Explorateur de fichiers ou une autre application pour les copier.

::: figure docs-context-menu
alt: Menu contextuel d’un fichier
caption: Menu contextuel d’un fichier
:::

## Glisser-déposer pour ajouter des fichiers

Faites glisser des fichiers ou des dossiers depuis l’Explorateur de fichiers vers la visionneuse pour les ajouter. S’ils se trouvent en dehors de vos dossiers ajoutés, MediaDeck vous propose d’ajouter le dossier (ou le dossier parent d’un fichier) à la bibliothèque, puis l’ajoute et l’analyse.

## Précédent et suivant

Chaque modification de la recherche est enregistrée dans l’historique. Naviguez avec <kbd>Alt</kbd>+<kbd>←</kbd> / <kbd>Alt</kbd>+<kbd>→</kbd> ou les boutons précédent/suivant de votre souris.
