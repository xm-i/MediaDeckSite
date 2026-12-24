---
title: Politique de confidentialité
description: 'Informations traitées par l’application MediaDeck et ce site web, y compris les commentaires et les connexions réseau.'
lead: Informations traitées par MediaDeck (l’application) et ce site web (mediadeck.xm-i.net).
lastUpdated: '2026-12-25'
---

Dernière mise à jour : 2026-12-25

Cette page est une traduction de l’original japonais. En cas de divergence, la version japonaise fait foi.

## L’application

MediaDeck construit sa bibliothèque en lisant les fichiers présents dans les dossiers ajoutés sur votre PC. Le contenu de la bibliothèque (fichiers, étiquettes, classements, notes, coordonnées des photos, base de données et miniatures) reste exclusivement sur votre PC et n’est jamais transmis à l’extérieur, pas même au développeur. L’application ne comporte aucune télémétrie.

L’application ne se connecte à Internet que dans les cas suivants :

| Connexion                | Données transmises                                                                                                                                                                                                                                                                                                                         |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Recherche de mises à jour | La version portable interroge GitHub et la version Microsoft Store interroge le Store pour vérifier si une nouvelle version est disponible (en envoyant la version actuelle). Les deux versions récupèrent les notes de publication depuis GitHub. Si l’application est affichée dans une autre langue que l’anglais ou le japonais, elle demande les notes dans cette langue ; GitHub a donc aussi connaissance de la langue d’affichage. Aucune donnée de la bibliothèque n’est transmise. |
| Vue Carte                | Les images de la carte sont chargées depuis les serveurs de tuiles OpenStreetMap. Comme l’application demande les tuiles de la zone affichée, votre adresse IP et cette zone sont visibles par OpenStreetMap ([politique de confidentialité d’OpenStreetMap Foundation](https://osmfoundation.org/wiki/Privacy_Policy)). Vos photos et leurs coordonnées ne sont pas envoyées. |
| Envoi de commentaires    | Uniquement lorsque vous cliquez sur Envoyer, les informations listées dans la section « Informations reçues avec les commentaires » sont transmises au développeur.                                                                                                                                                                      |

La Visionneuse web permet à des appareils du même réseau local de se connecter à un serveur exécuté sur votre PC. Les données de la bibliothèque circulent uniquement entre votre PC et ces appareils, jamais vers le développeur.

## Informations reçues avec les commentaires

Nous recevons les éléments envoyés depuis la fenêtre de commentaires de l’application et depuis la page [Commentaires](/feedback) de ce site.

| Information                                                                                                                                     | Obligatoire / facultatif                                            |
| ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Catégorie, objet et détails                                                                                                                     | Obligatoire                                                         |
| Contact (adresse e-mail ou compte sur un réseau social)                                                                                         | Facultatif                                                          |
| Capture d’écran                                                                                                                                 | Facultatif                                                          |
| Environnement (version de l’application, système d’exploitation, etc.)                                                                          | Facultatif (dans l’application, vous choisissez de l’inclure ou non) |
| Statistiques de la bibliothèque (données numériques uniquement : nombre de fichiers, taille de la base de données, etc., sans chemin, nom de dossier ni étiquette) | Facultatif (depuis l’application uniquement)                        |
| Journal récent (jusqu’à 100 lignes ; les noms d’utilisateur présents dans le journal sont masqués)                                              | Facultatif (depuis l’application uniquement ; désactivé par défaut) |
| Adresse IP de l’expéditeur et date/heure d’envoi                                                                                                | Enregistrées automatiquement                                        |

### Finalité

- Enquêter sur les bogues, les corriger et améliorer les fonctionnalités
- Vous recontacter ou vous répondre si vous avez laissé un moyen de contact
- Utiliser l’adresse IP pour prévenir les envois massifs et les abus

Ces informations ne sont utilisées à aucune autre fin et ne sont jamais partagées avec des tiers à des fins publicitaires ou similaires.

### Services externes

- **Cloudflare Turnstile** : protège le formulaire de commentaires de ce site contre les envois automatisés (bots). Des informations sur le navigateur sont transmises à Cloudflare pour la vérification ([politique de confidentialité de Turnstile](https://www.cloudflare.com/turnstile-privacy-policy/)).
- **Slack** : notifie le développeur lors de la réception d’un nouveau commentaire. La notification inclut le contenu envoyé.

### Conservation et suppression

Les commentaires reçus sont conservés dans une base de données sur un serveur géré par le développeur, pendant la durée nécessaire à l’amélioration de MediaDeck. Pour demander la suppression de vos commentaires, contactez-nous via la page Commentaires ou [GitHub Issues](https://github.com/xm-i/MediaDeck/issues) en indiquant la date approximative d’envoi et l’objet.

## Ce site web

- Cloudflare Web Analytics est utilisé pour connaître le nombre de visites et la vitesse d’affichage des pages. Des informations telles que la page consultée, la page de provenance et le temps de chargement sont envoyées à Cloudflare. Selon Cloudflare, ni cookies ni localStorage ne sont utilisés, et aucune personne n’est identifiée à partir de son adresse IP ou des informations de son navigateur ([à propos de Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/)).
- Aucun cookie ni outil de suivi n’est utilisé à des fins publicitaires.
- Votre choix de langue est enregistré uniquement dans votre navigateur (localStorage).
- Sur les pages japonaises uniquement, le site charge des polices japonaises (utilisées sur les systèmes autres que Windows) depuis Google Fonts ; votre navigateur se connecte alors aux serveurs de Google.
- Le serveur conserve des journaux d’accès standard pour le dépannage et la prévention des abus.

## Modifications et contact

Si cette politique est modifiée, la mise à jour apparaîtra sur cette page avec une nouvelle date. Pour toute question, utilisez la page [Commentaires](/feedback).
