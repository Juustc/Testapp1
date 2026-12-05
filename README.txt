Billet DEMO — version 9

Nouveautés :
- Le bouton « Centrer QR » ne fait plus seulement un centrage.
  Il détecte le QR, le centre dans le carré de recadrage et ajuste aussi
  automatiquement le zoom pour que le QR rentre correctement dans le carré.
- Une petite marge blanche uniforme est laissée autour du QR pour que le rendu
  se rapproche d’un QR bien cadré, comme sur la capture de référence.
- Le zoom maximal du slider peut être augmenté automatiquement si nécessaire
  après un centrage QR, afin de ne pas bloquer l’ajustement automatique.
- Migration automatique depuis les versions précédentes.

Fichiers à remplacer :
- index.html
- sw.js
- manifest.json

Remarque :
- La bordure blanche automatique repose sur un choix fixe d’environ 4,5 % de la largeur du carré sur chaque côté.
- Si l’image source a très peu de blanc autour du QR ou un QR très incliné, le résultat peut nécessiter un léger ajustement manuel.
