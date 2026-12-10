# Assets publics (site externe)

Servis tels quels sous `/assets/...`. Les chemins `/assets/team/` et `/assets/photos/` sont aussi enregistrés en base (équipe, événements) : ne pas les renommer.

| Dossier | Contenu |
|---|---|
| `branding/` | Logos RBE (`rbe_logo.svg`, `rbe_footer.png`, versions blanches), icône URBEX, icône du footer. Chemins centralisés dans `src/lib/rbeLogos.js`. |
| `headers/` | Bandeaux d'en-tête (`header*.jpg/png`), image d'accueil `hero.jpg`, bus des 25 ans. |
| `partners/` | Logos partenaires du footer ; `partners/page/` pour la page Partenaires. |
| `photos/` | Photos des véhicules et du site (`p1..p8.jpg` sont chargées par `Photos.jsx`). |
| `team/` | Photos de l'équipe. |
| `omsi/` | Visuels de l'add-on OMSI (noms sans extension, résolus par `CompatImg`). |
| `event_jep26/` | Visuels de l'événement JEP 2026. |

La plaque du 920 (`FG-920-RE`) utilise le visuel fourni `branding/immat_920.png`
dans le parc et les inscriptions aux événements, sans génération de plaque.
L'icône `branding/920_icone.png` de la fiche détail reste inchangée.

À la racine de `public/` : uniquement les fichiers qui doivent y rester (favicon, `manifest.json`, `robots.txt`, `sitemap.xml`, `ads.txt`, `_headers`, vérifications Google, `hero_rentree.jpg` utilisé par les actualités).

Images importées par le code (traitées par Vite) : `src/assets/branding/`.

Fichiers retirés : `_archive/` (ignoré par git, supprimable).
