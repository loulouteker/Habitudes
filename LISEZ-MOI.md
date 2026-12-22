# Mes habitudes — version 2.1

Fichiers de l'app :
- index.html — l'app entière
- config.js — l'ID Microsoft (à ne pas écraser si vous y avez mis votre ID)
- manifest.webmanifest — nom, icône, plein écran
- sw.js — copie de l'app pour l'ouverture sans réseau
- icon.png — le logo

## Mettre à jour depuis la version 2.0
1. Sur GitHub → votre dépôt → « Add file » → « Upload files ».
2. Glissez index.html et sw.js (les seuls fichiers qui changent).
   Ne glissez config.js que si votre ID n'est pas écrit dedans sur GitHub.
3. « Commit changes », attendez 1 à 2 minutes, fermez complètement l'app et rouvrez-la.
   Réglages → tout en bas : v2.1.

## Nouveautés de la 2.1 (comme la maquette)
- Barre du bas : Planning, Aujourd'hui, Mois, Programme sportif. Plus de bouton + au milieu.
- Onglet Programme sportif :
  - « Quotidien » : la séance Mouvement de 7h50 avec le bouton ▶ Vidéo ;
  - « Ma semaine » : les 4 séances et les jours de repos, aujourd'hui surligné ;
    touchez une séance pour voir ses exercices.
- Les habitudes hebdomadaires (S1 à S5) et celles du mois sont maintenant en bas de l'onglet Mois.
- Plus de verrouillage par code ni Face ID : l'app s'ouvre directement.

## Si Microsoft affiche « redirect_uri is not valid »
Ajoutez l'adresse exacte de l'app dans Azure → votre application → Authentification →
« Application monopage (SPA) ».
