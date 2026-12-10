# Adaptation mobile du site public et de l'intranet

## Principes

- Préférer les propriétés responsive Chakra à la duplication de pages.
- Conserver les choix visuels desktop, mais pas les largeurs qui débordent.
- Utiliser `w="100%"` et `minW={0}` dans les grilles et les flex.
  `100vw` inclut la barre de défilement et peut élargir le document.
- Ne pas masquer les débordements du document avec `overflow-x: hidden`.
  Corriger leur source ; les tableaux et listes d'onglets défilent localement.
- Ne pas forcer tous les boutons en pleine largeur, tous les HStack en colonne
  ou tous les tableaux en cartes. Adapter chaque groupe d'actions explicitement.
- Ne pas masquer les en-têtes de tableaux : ils donnent le sens des colonnes.
- Conserver les dimensions des images données par les composants.
- Les champs de saisie mobiles restent à 16px pour éviter le zoom automatique iOS.

## Site public

La navigation utilise le breakpoint Chakra `lg` (62em / 992px), également
utilisé dans [styles.css](../src/styles.css). En dessous, un menu en tiroir
remplace les liens horizontaux. Les en-têtes normal et événement utilisent
les mêmes dimensions : 64px sur mobile, 110px + 56px de navigation sur desktop.
Le contenu réserve cet espace, sans correction négative page par page.

Les cartes véhicules sont verticales sur téléphone et horizontales à partir
de `md`. La fiche conserve ses photos, miniatures et caractéristiques.
Les visuels avec du texte (accueil, maintenance) sont affichés sans recadrage
sur mobile. La page de maintenance reste sans texte superposé.

Le footer gère sa grille dans ses propriétés Chakra, sans deuxième définition
CSS qui remplace son nombre de colonnes.

## Intranet URBEX

Le thème intranet conserve ses breakpoints propres : `md` à 768px, `tablet`
à 1024px, `lg` à 1368px et `xl` à 1440px. Ne pas supposer qu'ils sont identiques
à ceux du site public.

- La navigation et les barres latérales passent en tiroir sous `lg`.
- Le menu d'une rubrique reste dans le flux, sans bouton flottant au-dessus
  du contenu ou de la navigation générale.
- `--urbex-header-height` définit l'espace occupé par l'en-tête ; les layouts
  collants et les zones de défilement utilisent cette même variable.
- Les tableaux conservent leur sémantique et défilent dans leur conteneur.
- Les styles communs mobiles ne remplacent plus les tailles et espacements
  de tous les composants via `!important`.
- Les fenêtres modales gardent leur disposition Chakra et un corps défilable,
  sans forcer toutes les boîtes de dialogue en plein écran.

## Vérification

Tester à 320, 375, 768 et 992px, puis à 1280px pour le site public et
1368/1440px pour l'intranet :

1. Vérifier `document.documentElement.scrollWidth <= clientWidth`.
2. Ouvrir et fermer les tiroirs ; vérifier la sélection et le retour du focus.
3. Charger une fiche réelle ou une fixture représentative (pas seulement le spinner).
4. Vérifier les tableaux longs, les formulaires, les onglets et les modales.
5. Tester la maintenance et le mode événement, sans changer la configuration de production.
6. Vérifier aussi sur un téléphone réel, notamment avec le clavier ouvert.

Depuis chaque projet : `npm run build`.
Pour les écrans URBEX protégés, une session autorisée reste nécessaire à la
validation de bout en bout ; une prévisualisation isolée des layouts ne remplace
pas les tests des opérations métier.
