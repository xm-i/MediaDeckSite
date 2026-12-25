---
title: Visionneuse détaillée
description: 'Zoom, plein écran, diaporama, contrôles vidéo et reprise de lecture, navigation dans les PDF et archives, comparaison côte à côte et ouverture dans d’autres applications.'
---

# Visionneuse détaillée

Passez en vue **Visionneuse** dans la barre d’état pour afficher le fichier sélectionné en grand, avec une bande de miniatures en dessous.

## Opérations de base

::: figure docs-detail-viewer
alt: Vue Visionneuse avec un grand aperçu et la bande de miniatures en dessous
items:
  - Aperçu
  - Bande de miniatures
  - Diaporama
:::

- Appuyez sur <kbd>←</kbd> / <kbd>→</kbd> pour passer au fichier précédent ou suivant.
- Tournez la molette de la souris sur une image pour zoomer et faites glisser pour vous déplacer lorsqu’elle est agrandie. Double-cliquez pour basculer entre l’ajustement à la fenêtre et la taille réelle (ou 2× si l’image est plus petite que la zone). Tournez la molette sur la bande de miniatures pour changer de fichier.
- Appuyez sur <kbd>F11</kbd> pour afficher l’aperçu en plein écran (le volet latéral et la barre de recherche sont masqués). Appuyez sur <kbd>F11</kbd> ou <kbd>Échap</kbd> pour quitter.

## Diaporama

Cliquez sur le bouton Diaporama ou appuyez sur <kbd>F5</kbd> pour lancer un diaporama en plein écran à partir du fichier actuel.

- Déplacez la souris pour afficher la barre de contrôle. Choisissez l’intervalle (en secondes) et l’ordre aléatoire ; vos réglages sont mémorisés.
- Appuyez sur <kbd>Espace</kbd> pour mettre en pause ou reprendre, et sur <kbd>Échap</kbd> pour terminer.

## Vidéos

La barre de contrôle située sous la vidéo regroupe les boutons les plus utiles.

| Contrôle                                                   | Remarques                                                                      |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------ |
| **Lecture / Pause**                                        |                                                                                |
| **Lire depuis le début**                                   | Démarre au début même si une position de reprise est enregistrée               |
| **Reculer de 10 secondes** / **Avancer de 10 secondes**    | <kbd>Maj</kbd>+<kbd>←</kbd> / <kbd>Maj</kbd>+<kbd>→</kbd> déplacent de 5 s     |
| **Vitesse de lecture**, **Muet**                           | Le volume et l’état muet sont conservés pour la vidéo suivante                 |

Pour les vidéos de 5 minutes ou plus, MediaDeck mémorise l’endroit où vous vous êtes arrêté et reprend la lecture au même point la fois suivante (les vidéos arrêtées dans les 10 premières secondes ou près de la fin repartent du début). La position est partagée avec la Visionneuse web et peut être désactivée dans les Paramètres sous **Interface** &gt; **Lecture des vidéos**.

**Plus d’options** (...) propose :

::: figure docs-video-controls
alt: Barre de contrôle vidéo et menu Plus d’options
:::

- **Lecture en boucle** et répétition A-B (**Définir le point A** / **Définir le point B**)
- **Piste audio** et **Sous-titres**
- **Définir l’image actuelle comme miniature**
- **Enregistrer l’image fixe** (enregistrée au format PNG dans le dossier `Images\MediaDeck`)

## PDF et archives

- Affichez les pages des PDF et les images contenues dans les archives ZIP, 7z et RAR une page à la fois. Tournez-les avec <kbd>PageUp</kbd> / <kbd>PageDown</kbd> ou la molette de la souris (<kbd>←</kbd> / <kbd>→</kbd> permettent toujours de changer de fichier). Le numéro de la page actuelle s’affiche en bas à droite.
- **Afficher à partir de la page de la miniature** dans le menu contextuel ouvre le fichier à la page utilisée pour sa miniature.

## Comparer côte à côte

Sélectionnez 2 à 4 images en vue Grille ou Liste, faites un clic droit et choisissez **Comparer côte à côte** pour les examiner ensemble.

- Sous chaque image s’affichent le nom du fichier, la résolution, la taille, le classement et la date de prise de vue, en mettant en évidence la résolution et la taille les plus élevées.
- **Synchroniser le zoom et le déplacement** est activé par défaut : zoomer (molette ou double-clic) ou déplacer une image entraîne les autres au même rythme. Désactivez l’option pour les déplacer individuellement ; la réactiver conserve le décalage actuel.
- Cliquez sur une image ou appuyez sur <kbd>←</kbd> / <kbd>→</kbd> pour changer l’image active, notez-la avec les touches numériques (<kbd>1</kbd>–<kbd>5</kbd>, <kbd>0</kbd>) ou modifiez ses étiquettes et sa description dans le volet de détails.
- Utilisez **Retirer de la comparaison** sur chaque image pour écarter les candidates une à une (le fichier n’est pas supprimé). Retirer la dernière image, appuyer sur <kbd>Échap</kbd> ou cliquer sur **Fermer** en haut à droite met fin à la comparaison.

## Ouvrir avec d’autres applications

Vous pouvez aussi ouvrir vos fichiers dans des applications enregistrées sous **Programmes externes** dans les Paramètres. Pour celles qui disposent d’**Arguments avec position**, utilisez **Ouvrir avec &lt;nom de l’outil&gt; à partir de la position de la miniature** ou **à partir de la page de la miniature** (ou « Ouvrir avec un programme externe... » si aucun nom d’outil n’est défini) pour ouvrir une vidéo à un instant précis, ou un PDF ou une archive à une page donnée (voir [Paramètres](/docs/settings)).
