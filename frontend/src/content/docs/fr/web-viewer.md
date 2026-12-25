---
title: Visionneuse web
description: 'Consulter votre bibliothèque depuis le navigateur d’un smartphone ou d’une tablette : connexion, code PIN et HTTPS.'
---

# Visionneuse web

La Visionneuse web vous permet de parcourir la bibliothèque de votre PC depuis le navigateur d’un smartphone ou d’une tablette connecté au même réseau. Aucune application n’est nécessaire sur l’appareil.

::: note
Seuls les appareils du même réseau local peuvent se connecter. Utilisez cette fonctionnalité uniquement sur un réseau de confiance, comme celui de votre domicile, et jamais sur un Wi-Fi public.
:::

## Se connecter

1. Ouvrez **Menu** &gt; **Visionneuse web**.
2. Cliquez sur **Démarrer**. Au premier lancement, le pare-feu Windows peut demander une autorisation.
3. Scannez le **Code QR** avec l’appareil photo de votre téléphone, ou saisissez l’**URL** dans un navigateur.

- Le serveur reste actif après la fermeture de la fenêtre. Cliquez sur **Arrêter** pour le stopper.
- Activez **Démarrer au lancement de MediaDeck** pour le lancer automatiquement.
- Si votre PC est connecté à plusieurs réseaux, sélectionnez l’adresse correspondant au réseau de votre téléphone dans **Adresse du code QR**.

::: figure docs-web-viewer-window
alt: Fenêtre de la Visionneuse web avec l’état du serveur et le code QR de connexion
items:
  - Démarrer / Arrêter
  - Paramètres de connexion
  - Code QR et URL
:::

## Fonctions disponibles dans le navigateur

- Recherche par mot clé, avec suggestions d’étiquettes et de dossiers
- Filtrage par type de média (tout, images, vidéos, PDF, archives)
- Tri (par date d’ajout par défaut, ou selon les tris enregistrés dans l’application, éventuellement inversés)
- Affichage des photos et vidéos, navigation précédent/suivant et téléchargement
- Les formats incompatibles avec les navigateurs (HEIC, RAW, MKV, WMV, etc.) sont convertis à la volée. Pour une vidéo qui ne se lit toujours pas, utilisez **Copier l’URL pour un lecteur externe** et ouvrez-la dans un lecteur tel que VLC.

::: figure docs-web-viewer-phone
alt: La Visionneuse web ouverte dans le navigateur d’un smartphone
caption: Affichage dans le navigateur d’un smartphone
:::

## Paramètres de connexion

| Paramètre              | Description                                                                                                                                                                                                |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Exiger un code PIN** | Seuls les appareils qui scannent le code QR, ou ouvrent l’URL et saisissent le code PIN à 6 chiffres, peuvent parcourir la bibliothèque. Scanner le code QR connecte directement l’appareil ; ne le montrez à personne |
| **Utiliser HTTPS**     | Chiffre la connexion. Un certificat est requis (voir ci-dessous)                                                                                                                                           |
| **Numéro de port**     | Modifiez-le si une autre application utilise le port (80, 443, 1024–65535)                                                                                                                                 |
| **Nom de domaine**     | Si vous avez attribué un nom à ce PC via votre serveur DNS ou votre fichier hosts, saisissez-le pour l’utiliser dans l’URL et le code QR                                                                   |

Lorsque **Exiger un code PIN** est activé, cliquez sur **Régénérer** sous **Régénérer le code QR et le code PIN** pour déconnecter tous les appareils connectés. Ils sont également régénérés au redémarrage de MediaDeck.

## Certificat HTTPS

- **Créer avec MediaDeck** : génère un certificat auto-signé pour le nom de ce PC, son nom de domaine et ses adresses IP. Le navigateur affiche un avertissement tant que vous ne l’approuvez pas sur l’appareil.
- **Importer depuis un fichier** : importe un certificat PFX (.pfx / .p12) ou PEM (.pem / .crt / .cer) avec sa clé privée. Un certificat émis pour votre nom de domaine évite l’avertissement.

Le certificat et sa clé privée sont enregistrés dans le magasin de certificats Windows de l’utilisateur actuel.
