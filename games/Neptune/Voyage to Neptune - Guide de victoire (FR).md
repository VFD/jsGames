# Voyage to Neptune : guide de victoire

Jeu d'origine : « Space Voyage to Neptune, 2100 » de David H. Ahl, (c) 1986. Ce guide s'appuie sur les formules du listing BASIC d'origine (lignes 590 à 810). Il a été établi par lecture du code, pas en jouant : vérifiez donc les chiffres en jeu.

## Objectif

Atteindre Neptune en **2 220 jours ou moins** pour obtenir le message « Congratulations! Outstanding job! ». À 100 % d'efficacité moteur, le trajet dure exactement 2 190 jours (6 ans). La meilleure stratégie réaliste consiste à faire tourner les moteurs au plafond de 104 % à chaque segment, et à financer le carburant en vendant des cellules de réacteur.

## Règles essentielles

L'efficacité du moteur vaut `56 - 8 x segment + carburant / 40`, plafonnée à 104 %. À 104 % sur tous les segments, le trajet dure environ 2 103 jours. Cela laisse une marge d'environ 117 jours face au seuil de 2 220 jours.

Les cellules de réacteur recyclent le carburant brûlé. Chaque cellule utilisée coûte 5 lb de carburant d'amorçage et en rend entre 16 et 33 lb (24,5 lb en moyenne). Le gain net est d'environ 19,5 lb par cellule et par segment. Le nombre de cellules utilisables est limité au carburant brûlé divisé par 20.

Les cellules sont aussi une réserve de carburant. Une cellule se revend entre 150 et 229 lb de carburant (environ 190 lb en moyenne), et il faut en garder au moins 50. Avec 120 cellules au départ, environ 70 sont vendables, soit à peu près 13 000 lb de réserve. C'est bien plus que le carburant qui vous manquera.

## Tableau de référence

| Segment | Départ | Distance (M miles) | Part solaire | Carburant à brûler pour 104 % | Cellules utilisables (max) | Jours à 104 % |
|---|---|---|---|---|---|---|
| 1 | Earth | 391 | 48 % | 2 240 | 112 | 304 |
| 2 | Callisto | 403 | 40 % | 2 560 | 128 | 314 |
| 3 | Titan | 446 | 32 % | 2 880 | 144 | 347 |
| 4 | Alpha 1 | 447 | 24 % | 3 200 | 160 | 348 |
| 5 | Ariel | 507 | 16 % | 3 520 | 176 | 395 |
| 6 | Theta 2 | 507 | 8 % | 3 840 | 192 | 395 |

## Procédure à chaque escale

N'achetez jamais de cellules : elles ne se rentabilisent pas sur six segments. Suivez plutôt ces trois étapes.

1. Fixez le carburant à brûler à la valeur du tableau, ce qui donne 104 %. Fixez le nombre de cellules à utiliser au plus petit des deux nombres : vos cellules actuelles ou le maximum du tableau.
2. Vérifiez que votre carburant disponible couvre le carburant brûlé plus 5 lb par cellule utilisée. Par exemple, au segment 2 avec 118 cellules, il faut 2 560 + 590 = 3 150 lb.
3. S'il en manque, vendez juste assez de cellules pour combler le déficit. Quand le taux de l'escale est élevé (plus de 200 lb par cellule), vendez un peu plus. Quand il est bas (moins de 170), vendez le strict minimum.

Préférez conserver la valeur sous forme de cellules plutôt que de carburant en stock : le carburant stocké peut se dégrader, alors que les cellules ne se dégradent pas et continuent de produire.

## Déroulé typique (chance moyenne)

Ce déroulé suppose un rendement de 24,5 lb par cellule, un taux de 190 lb et aucune dégradation. Il sert de repère, pas de script.

| Segment | Carburant avant l'escale | Cellules vendues | Cellules utilisées | Carburant après le segment |
|---|---|---|---|---|
| 1 | 3 000 | 0 | 112 | ≈ 2 940 |
| 2 | ≈ 2 940 | 2 | 118 | ≈ 3 065 |
| 3 | ≈ 3 065 | 3 | 115 | ≈ 3 000 |
| 4 | ≈ 3 000 | 5 | 110 | ≈ 2 890 |
| 5 | ≈ 2 890 | 7 | 103 | ≈ 2 710 |
| 6 | ≈ 2 710 | 6 ou plus | 0 | arrivée |

Au dernier segment, le recyclage ne sert plus à gagner la partie. Vendez autant de cellules que nécessaire (en en gardant au moins 50) pour atteindre 3 840 lb de carburant, et utilisez 0 cellule.

## Aléas à garder en tête

Le rendement des cellules est tiré une seule fois par segment et s'applique à toutes les cellules. Un mauvais tirage à 16 lb peut faire perdre près de 1 000 lb d'un coup. Si cela arrive, compensez en vendant plus de cellules à l'escale suivante.

La panne moteur survient dans environ 10 % des segments et réduit l'efficacité de 0 à 30 %. On ne peut pas l'éviter, mais la marge de 117 jours absorbe la plupart des cas. Au segment 5, elle tient tant que la réduction reste sous 23 % environ. Avec cette stratégie, j'estime le taux de réussite à environ 80 % des parties. C'est une estimation, pas une mesure.

## Compromis : le voyage retour

Avec environ 97 cellules à l'arrivée, le jeu affichera « chancy » pour le retour (le seuil est de 105 cellules). Si vous visez aussi le « Very good », gardez plus de cellules, mais le chrono sera plus difficile à tenir.

## Note sur la version BASIC d'origine

Dans le listing d'origine, la variable `FUDCY` n'est jamais remise à zéro après une dégradation du combustible (lignes 820 à 830). La même perte est donc retirée à nouveau aux segments suivants. Si vous jouez à la version BASIC plutôt qu'au remake JavaScript, gardez encore moins de carburant en stock.


___

| Étape | Consommation | Cells utilisées | Besoin total |
| 1 | 2240 | 112 | 2800 |
| 2 | 2560 | 120 | 3160 |
| 3 | 2880 | 120 | 3480 |
| 4 | 3200 | 120 | 3800 |
| 5 | 3520 | 120 | 4120 |
| 6 | 3840 | 120 | 4440 |


[EOF]
