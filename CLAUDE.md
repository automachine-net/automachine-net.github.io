# Automachine — site automachine.net

Refonte complète du site d'Automachine (PME française, conception et fabrication de machines
spéciales ; fondée en 2011 sous le nom Sourcitem, renommée Automachine en 2017).
Ce fichier condense les décisions prises par le dirigeant. Elles ne se rediscutent pas.

## Règles de travail

- Communication en français. L'interlocuteur ne connaît ni Git, ni GitHub, ni le développement web.
- Toute commande qu'on lui demande d'exécuter : expliquée en une phrase, donnée une à la fois,
  résultat vérifié avant la suivante.
- Point non tranché : poser la question avant d'implémenter.
- Jamais de supposition présentée comme un fait (versions, chemins d'interface, tarifs, API) :
  on vérifie.
- Travail par lots : plan court → validation → exécution → commits atomiques en français →
  démonstration sur l'URL provisoire. Pas de lot suivant sans validation du précédent.
- Dépendances : le minimum, chaque bibliothèque justifiée en une phrase.
- Documentation en français, rédigée au fil de l'eau (voir `docs/`).

## Architecture

- Astro, sortie HTML statique. Îlots React uniquement pour les modules interactifs.
- Contenu en Markdown et JSON versionnés dans Git. Principe fondamental : sans aucun outil,
  le site reste éditable avec un éditeur de texte.
- Édition : Sveltia CMS, backend GitHub. 2 à 4 éditeurs, comptes GitHub gratuits et nominatifs,
  dans une organisation GitHub privée (`automachine-net`). Jamais de compte partagé.
  Relais OAuth GitHub en PHP sur l'hébergement mutualisé. Aucun service tiers (ni Netlify,
  ni Cloudflare Worker).
- Hébergement : Infomaniak « Hébergement Web » mutualisé (HTML, CSS, JS, PHP, Python, MySQL).
  Pas de Node.js serveur. Dynamique = côté client ou script PHP minimal.
- Déploiement : GitHub Actions construit à chaque modification et pousse sur Infomaniak.
  Aucune étape manuelle. **2026-12-17** : envoi par lftp (SFTP, ou FTP chiffré pour l'offre
  Starter) plutôt que rsync, dont la présence chez Infomaniak n'est pas documentée ; mot de
  passe FTP / SSH en secret GitHub, serveur, utilisateur et dossier en variables
  (`docs/DEPLOIEMENT.md`). Envoi sauté tant que `INFOMANIAK_SERVEUR` est vide. Adresse du
  site choisie au déploiement (`SITE_URL`) : `https://automachine.net` pour Infomaniak,
  l'adresse provisoire pour GitHub Pages ; `robots.txt` produit par `src/pages/robots.txt.ts`.
  Le nouveau site va dans **son propre dossier** de l'hébergement, jamais celui de l'ancien :
  la bascule consiste à faire servir le domaine par ce dossier dans le Manager.
- **Formulaire de contact supprimé (décision du dirigeant, 2026-12-17)**, pour une mise en
  ligne rapide : la page Contact affiche le téléphone et l'adresse électronique en grand
  (`src/components/Coordonnees.astro`, adresse dans `content/reglages/site.json`, publique
  par choix du dirigeant). Plus de PHP, plus de compte d'envoi, plus de SPF à modifier.
  Les lignes ci-dessous sur le formulaire ne s'appliquent plus.
  Réglages du dirigeant (2026-12-17) : adresse moreau@automachine.net, horaires « du lundi
  au vendredi, 9 h – 12 h et 14 h – 17 h », pas de repère d'accès, LinkedIn : page du
  gérant. Titre de la page : « Contact » en grand. Pas de rubrique « par courrier »
  (« personne ne fait ça par courrier ») : l'adresse postale reste dans le pied de page.
  Téléphone et courriel à la même taille ; horaires sur une seule ligne.
  **2026-12-18, dirigeant** : LinkedIn retiré de la page Contact (champ vidé dans
  `site.json`, la rubrique réapparaît s'il est rempli). FAQ marquage CE : sur une machine
  existante, c'est aussi nous, dès que nous sommes les derniers à intervenir dessus.
- ~~Formulaire de contact~~ (abandonné) : script PHP, SMTP authentifié via un compte mail Infomaniak dédié
  (`site@` ou `noreply@`), jamais Microsoft 365. Destinataires dans un JSON éditable dans le CMS.
  Anti-spam : champ piège + limitation de fréquence, pas de captcha externe. Aucun stockage.
  L'adresse d'envoi Infomaniak devra être ajoutée au SPF du domaine le jour de la bascule
  (noté dans `docs/DEPLOIEMENT.md`).
- Statistiques : Matomo auto-hébergé sur le même hébergement, configuration sans cookie
  (exemption de consentement CNIL, pas de bandeau). Rapport mensuel par mail aux adresses du
  même JSON de destinataires. **2026-12-18, demandé par le dirigeant** (visites, durée, pages
  vues, rapport mensuel ; « pas obligatoire si grosse logistique ») : branchement préparé.
  Traceur `src/components/MesureAudience.astro`, règle unique `src/scripts/audience.ts`
  (case « Mesure d'audience en service » + adresse + numéro du site dans `site.json` ;
  jamais sur l'adresse provisoire). Opposition des visiteurs (exigée par la CNIL) par une
  case sur la page Confidentialité, retenue par le cookie `mtm_consent_removed`, que le
  traceur pose même cookies coupés (vérifié dans son code source). Installation et réglages
  côté Matomo, à faire par le dirigeant après la mise en ligne : `docs/STATISTIQUES.md`.
  **Suivi des actions (2026-12-18, dirigeant)** : contact (téléphone, courriel),
  estimateur (simulation commencée, résultat consulté, à la nature du projet), détail des
  réalisations, quiz, questions fréquentes. Événements Matomo par `src/scripts/suivi.ts`,
  tableau dans `docs/STATISTIQUES.md`, décrits sur la page Confidentialité. Jamais de
  montant, de réponse saisie ni de donnée personnelle.
  **Matomo en service (2026-12-18)** : https://stats.automachine.net/ (Manager Infomaniak,
  site à part), site n° 1, conformité CNIL appliquée, 180 jours, rapport mensuel au
  dirigeant (cinq tableaux, envoyé par SMTP Infomaniak avec un mot de passe d'appareil
  de moreau@) ; enregistrement DNS `stats` ajouté chez EX2 par leur support. Courrier
  (vérifié le 2026-12-18) : MX vers `mta-gw.infomaniak.ch`, Mailinblack n'est plus sur le
  chemin ; seul reste son `include` dans le SPF, à retirer au déménagement de la zone. État et restes
  (http non redirigé, bloqueurs) dans `docs/STATISTIQUES.md`. Le dirigeant veut qu'à terme
  plus rien ne reste chez EX2 (zone DNS, domaine, ancien hébergement, service « Perso »).
  **GoatCounter écarté (2026-12-18, dirigeant : « On garde Matomo »)** : script bien plus
  léger (3 Ko compressé contre 22 Ko pour `matomo.js`, mesuré le même jour), mais la
  version en ligne est un service tiers payant pour un usage commercial, et la version
  auto-hébergée est un programme permanent que l'hébergement mutualisé n'est pas prévu
  pour faire tourner. Ne pas reproposer.
- Langue : français uniquement. Rien à prévoir pour l'anglais.
- Aucun service tiers côté client : polices auto-hébergées, pas de GTM/GA, pas de captcha
  externe, pas de CDN tiers. Matomo est le seul script de mesure, servi depuis notre domaine.
- **Siège social (registre, confirmé par le dirigeant le 2026-12-17)** : 22 rue François Richer,
  37000 Tours (SIRET …00062). On travaille à Rochecorbon (établissement, SIRET …00054),
  adresse du pied de page et de la page Contact. Les mentions légales donnent les deux.
- Migration domaine/DNS : hors périmètre. Ne rien toucher à `automachine.net`, EX2,
  Mailinblack, Microsoft 365. On prépare seulement le `.htaccess` de redirections 301 et
  `docs/BASCULE.md`.

## Identité visuelle

- Logo : SVG fournis (avec/sans texte, clair/sombre). Variante aplatie sans dégradé pour les
  petits favicons. **2026-12-17, logo jugé crénelé par le dirigeant** : Chrome ne lisse les
  formes d'un SVG que sur quatre niveaux (mesuré), un cercle de 60 pixels en sort en
  escalier. L'en-tête et le pied de page affichent donc des PNG calculés à chaque
  construction depuis les SVG (`construction/logos.mjs`, largeurs dans
  `construction/logos.json`, fichiers non versionnés). Favicon et icône iPhone produits de
  même (`construction/icones.mjs`).
- Palette :
  - `#53769A` bleu profond — fonds et surfaces principales (peut être assombri).
  - `#7AABD6` bleu clair — aplats, graphiques, décor. Jamais en texte sur blanc (2,44:1).
  - `#F79F22` orange — accent unique et rare. Jamais en texte sur blanc (2,11:1).
  - `#56514F` gris — texte courant (7,82:1 sur blanc).
  - Blanc. Le violet `#3C005A` de l'ancienne charte est abandonné.
  - **Vert (2026-12-18, dirigeant : « une touche de vert ponctuelle »)** : réservé à
    l'environnement. Renvois vers rev.rsible.org, posé par une règle unique sur tout lien
    vers ce site (`src/styles/base.css`) : `#2E7D4F` sur fond clair, `#A8D86E` sur fond
    sombre, flèche ↗. Bande « site léger » sur fond `#EDF5E6`.
  - WCAG AA obligatoire (4,5:1 texte courant, 3:1 grands titres), vérifié par calcul.
- Typographies : League Spartan (titres), IBM Plex Sans (texte). woff2 auto-hébergés,
  sous-ensembles latin étendu.
- Direction : le site comme démonstration technique. Sobre, haut de gamme, fond clair dominant,
  interactif (on manipule plutôt qu'on regarde). Références : ciechanowski.me,
  learningmusic.ableton.com, press.stripe.com. Anti-références : illustrations vectorielles
  génériques, esthétique start-up sur fond noir, animations décoratives sans fonction.
- Images : pas de photo pro possible. Rendus 3D depuis la CAO, modèles 3D manipulables,
  animations de cinématique exportées de la CAO à la place de la vidéo.

## Contenu et structure

- Arborescence : `/`, `/entreprise`, `/realisations` (page unique déroulante, grandes images,
  ni grille ni filtres ; **2026-12-17 : plus de fiche par machine**, le détail de chaque
  machine se déplie sous un bouton « Voir le détail », les cartes de l'accueil mènent à
  `/realisations/#<machine>` ; menu « Réalisations » au lieu de « Machines »),
  `/outils/quiz-reglement-machines`, `/outils/simulateur-carbone`, `/outils/reversibilite`,
  `/contact`, `/mentions-legales`, `/confidentialite`.
- **`/secteurs` supprimé (2026-09-02)** : pas assez de matière pour une page par secteur.
  Les secteurs servis sont annoncés dans l'introduction de l'accueil, rappelés par cinq
  pictogrammes dessinés au trait, et repris à l'intérieur des pages Entreprise et Machines.
  Retiré aussi du menu principal.
- Pages composées de blocs prédéfinis éditables dans le CMS : hero, texte, texte + image,
  galerie, chiffres clés, fiche machine, visionneuse 3D, citation, appel à l'action, FAQ,
  module. Critère : créer une page complète depuis le CMS sans développeur.
- Textes : tout réécrit, rien repris de l'ancien site. Non rédigé = `[À RÉDIGER]`.
  Jamais de lorem ipsum, de texte inventé, de chiffre ou de client fictif.
- **Certifications (2026-09-02)** : ISO 9001 et ISO 14001 ont été obtenues puis **non
  reconduites**, la charge étant disproportionnée pour une TPE. Le site dit qu'elles ont été
  obtenues, qu'elles n'ont pas été reconduites et pourquoi, et que les méthodes de travail
  issues de ces référentiels sont restées. Ne jamais écrire ni laisser entendre que les
  certifications sont encore valides. Le dirigeant a fait retirer la phrase explicite
  « nous ne revendiquons aucune certification en cours » : ne pas la réintroduire.
  Années d'obtention et d'arrêt à compléter par le dirigeant.
  **Mise à jour du 2026-12-17** : certificats AFNOR n° 2023/103313.1 (9001) et 2023/103312.1
  (14001), valables du 2023-01-30 au 2026-01-29 (copies dans les ressources graphiques
  d'Automachine). Le site dit « obtenues en 2023 » et que les méthodes sont restées.
  **Décision du dirigeant : ne plus écrire qu'elles ne sont plus valables** (ni « non
  reconduites »). Reste interdit : écrire ou laisser entendre qu'elles sont en cours,
  afficher les logos AFAQ (marque réservée aux certificats valides).
  **Même jour, plus loin** : rien nulle part ne doit suggérer qu'on ne les a plus (ni
  « restées », ni « toujours »). On s'en tient au fait daté, au passé : « obtenues en 2023 ».
- **Logos clients (2026-09-02)** : droit d'usage confirmé par le dirigeant pour Airbus, SNCF,
  EDF, CEA, Faiveley Transport, Filtratech et Yoteq. Section « Ils nous ont fait confiance ».
  **2026-12-17** : le dirigeant remplace Filtratech par l'ESRF (logo tiré de la lettre de
  l'appel d'offres, dossier client ESRF). Logos toujours triés par ordre alphabétique, par
  le code (`Clients.astro`), quel que soit l'ordre du fichier.
- **Logos des marques (2026-12-17, demandé par le dirigeant)** : ABB, Fanuc, Fusion 360,
  Schneider Electric, Siemens, Unitronics, Wago, repris des ressources graphiques
  d'Automachine (page « moyens utilisés » de l'ancien site). CATIA et SolidWorks retirés à
  sa demande. Liste dans `content/reglages/marques.json`, affichée par le bloc de logos avec
  `liste: marques`. Ajoutées le même jour à sa demande, parce qu'elles reviennent le plus
  dans les dossiers clients : Festo, Keyence, KUKA, Stäubli (SVG pris sur leurs sites
  officiels ; Stäubli n'y publie qu'une version blanche, recolorée dans le bleu-vert de son
  propre site, #2A7288). Restent possibles : Norelem, Misumi.
  **2026-12-18, dirigeant** : rangées pleines sur téléphone (trois logos par rangée) :
  Yoteq retiré des clients (six logos), Wago et Fusion 360 retirés des marques (neuf).
  Un logo ajouté laissera une rangée incomplète sur téléphone.
- **Ton des textes (2026-12-17)** : professionnel et vendeur, phrases courtes, peu de
  texte. Pas de longues listes à puces dans un bloc « texte » : utiliser le bloc « cartes »
  (étapes numérotées, compétences, secteurs). **Trois formes distinctes** (2026-12-17, filets identiques
  jugés « brouillons », « on ne sait pas où on est ») : étapes en frise de pastilles
  numérotées reliées par un trait, secteurs en pictogrammes centrés dans une pastille, autres
  cartes en tuiles (aplats). Plus de filet au-dessus des cartes. Atout à mettre en avant : ceux qui conçoivent
  la machine sont ceux qui la construisent (« monte » jugé familier). L'avantage réel est la
  continuité de la conception à la mise au point (« entre les plans et la fabrication »
  refusé). **Textes des machines : rien de générique** (dossier remis au client, carters,
  pupitre, enceinte protégée, accélérations douces, définition de l'ATEX…) : seulement ce
  qui est propre à la machine. Gardées à sa demande : « mécanique, automatisme et interface
  pensés pour le libre-service » (bornes de livres), « simples d'usage et soignées d'aspect »
  (bornes d'enquête). Pas de photos d'atelier pour l'élévateur ATEX (retirées à sa demande).
  Page Outils sans chapeau, avec une grande vignette illustrée par outil (première version
  en cartes de texte seules jugée « tristesse absolue ») : dessins calculés à la
  construction, blanc et orange sur le bleu de la charte (`src/components/DessinOutil.astro`),
  quatre de front (deux vignettes de front jugées trop grosses, boucle orange du recyclage
  jugée laide). Page Contact : renvoi vers l'estimateur de prix sous les coordonnées, pour
  que le visiteur situe son budget avant d'appeler (`src/components/AppelEstimateur.astro`). Ne jamais promettre une
  machine « juste du premier coup » : c'est faux, une machine spéciale se met au point ;
  on dit que l'essentiel de la mise au point se fait dans notre atelier.
- **Pages (2026-12-17, dirigeant)** : le grand titre d'une page de premier niveau est son
  nom (« L'entreprise », « Nos réalisations », « Outils », « Contact » ; « Entreprise » seul
  jugé laid), le chapeau est une **accroche**, jamais une précision technique ou de
  fonctionnement ; **haut de page sur le modèle de la page Outils** (titre calé sur le bord
  gauche du contenu, contenu juste en dessous, jamais centré dans une colonne étroite avec de
  grands vides : « le bordel », « perdu au milieu de rien »), **dans un bandeau gris clair**
  qui marque le passage au contenu (bloc d'en-tête : champ `fond`, gris clair par défaut,
  blanc sur l'accueil) ; pas de filets entre sections (Réalisations : fonds alternés) ;
  **jamais un titre seul dans une bande vide** (jugé « bizarre », « stagiaire ») : sur
  L'entreprise, le haut de page est une ouverture (titre, accroche, texte, photo à droite :
  champ « image » du bloc d'en-tête) ; sur Nos réalisations, le bandeau gris porte le titre et un
  sommaire illustré des machines (vignette et nom, liens vers chaque machine), les machines
  suivent en alternant blanc et gris (titre seul jugé « triste et flottant ») ; pas de fil d'Ariane sur ces pages. Jamais d'appel sombre juste avant le pied de
  page (masse sombre) : appels de fin en fond clair. Pied de page sans logo. Logo de
  l'en-tête d'origine, « SPÉCIALES » en bleu (`avec-texte.svg`) : la version orange, essayée,
  a été jugée bizarre. Carrousel : flèches à
  cheval sur le bord des cartes coupées. LinkedIn de la page Contact au nom du gérant, en
  grand (demande du dirigeant, seule exception à « rien de nominatif »). Fiches machines sans
  dates. Descriptions d'outils sans mode d'emploi (« étape par étape », « à manipuler ») ; un
  quiz s'annonce « Quiz : … ».
- **Épuration (2026-12-17, demandée par le dirigeant)** : chaque idée dite une fois. Ne plus
  répéter « aucune machine du commerce / rien d'existant / le marché ne propose pas » (le
  titre de l'accueil le dit), ni les phrases de remplissage (« une même méthode », « nous vous
  dirons franchement… », « donc à toute épreuve »). Une fiche machine ne répète pas son
  résumé, affiché juste au-dessus. Pas de surtitre « Outil » : le fil d'Ariane le dit.
- **Réversibilité (2026-12-18, dirigeant)** : le site ne dit pas noir sur blanc
  qu'Automachine « fait » de la réversibilité ; une phrase glissée dans un paragraphe, avec
  un lien vers https://rev.rsible.org/ : accueil (bloc de l'équipe, sous les certifications),
  L'entreprise (« Qualité et environnement »), Contact (sous les coordonnées), Outils (sous
  les vignettes) et sous les modules Flux de matières et Boucle ou hélice. **Rien sur la
  page Réalisations** (« ça n'a pas sa place »).
- **Site léger (2026-12-18, dirigeant)** : « faire un site basse consommation et l'écrire
  sur le site », « plus visible ». Polices variables déclarées une fois (elles étaient
  téléchargées trois fois) ; cache long et compression dans `public/.htaccess`. Bande vert
  clair juste au-dessus du pied de page, sur toutes les pages
  (`src/components/PoidsDeLaPage.astro` ; dans le pied de page, sur le bleu nuit, elle a été
  jugée « bordélique » et fondue) : une phrase, une seule barre, source au survol seulement ;
  poids de la page mesuré en direct par le navigateur, face à la page d'accueil médiane sur
  téléphone (2 362 Ko, HTTP Archive, Web Almanac 2025, à mettre à jour à chaque édition).
  Mesuré le 2026-12-18 : 80 à 400 Ko selon la page. Jamais « basse consommation », « vert »
  ou « éco » seuls : un poids mesuré et sa source.
- **Dépliages animés (2026-12-18)** : détail des réalisations et questions fréquentes
  s'ouvrent en douceur (`src/scripts/depliage.ts`, règle commune). Encart de l'estimateur
  sur Contact réduit à une ligne (« trop de texte » sur téléphone).
- **Moins de « des » (2026-12-18, dirigeant)** : « ça fait trop indéfini et donc moins
  fort ». Résumés des machines sans article (« Cellule robotisée qui… », « Bornes
  interactives… ») ; titre du carrousel de l'accueil « Ce que nous avons construit » ; appel
  de fin de la page Entreprise « Une tâche à automatiser ? ». Dépacking : la vision 3D est
  dite nôtre (« Notre vision 3D les repère un à un »), capture de la vision en détail.
- **Image d'entreprise (2026-12-17)** : Automachine doit paraître d'envergure. Pas de
  présentation nominative de l'équipe, pas de hiérarchie, rien qui souligne la petite
  taille. La photo de groupe de l'accueil, sans noms, suffit.
- **Passe commune page par page (2026-12-17)** : l'ancien site sert de source de contenu,
  jamais de modèle ; on reprend ce qui est utile, réécrit, et on retire ce qui n'apporte
  rien. Le dirigeant ne veut pas de l'engagement « machines à impact positif depuis 2022 ».
- **Machines (2026-12-17, décisions du dirigeant)** : **secteur seulement** sur les fiches,
  jamais le nom du client (la bobineuse ESRF devient « Bobineuse à tension régulée »,
  adresse `/machines/bobineuse-tension-regulee`). Huit fiches : ligne de dépacking (en tête,
  axe de développement voulu par le dirigeant, **restée vague** : « traitement des déchets »,
  le rapport d'étude CEDRE est confidentiel), bobineuse de rubans supraconducteurs (FASUM),
  bobineuse à tension régulée, équipement de chargement ATEX (projet LEBAS), cabine de
  peinture robotisée, banc de test de coupleurs, bornes de livres, bornes d'enquête. Faits
  tirés de l'ancien site et des dossiers clients uniquement. Photos recadrées pour ôter les
  marquages clients quand c'est possible ; restent visibles les logos SNCF et Yoteq sur les
  bornes (leurs propres produits), **gardés par décision du dirigeant**.
  **2026-12-18, dirigeant** : « je me fous que le nom d'un client apparaisse sur une photo si
  la photo est belle ». Un nom ou un logo de client visible n'est plus un motif d'écarter ou
  de recadrer une belle photo. Les textes, eux, restent au secteur, sans nom de client.
  Sélection de photos par machine dans `ressources/images-candidates/` (hors dépôt), à
  choisir et retoucher par le dirigeant. Un rendu PNG détouré s'affiche en entier, une photo JPG
  remplit son cadre (liste des machines et carrousel).
- **Illustrations de secteurs fournies : écartées.** Vectoriels d'aspect banque d'images,
  vingt à quarante couleurs hors palette, correspondant à l'anti-référence du brief.
  Remplacées par cinq pictogrammes au trait dessinés dans la palette
  (`src/components/IconeSecteur.astro`).

## Modèles 3D

- Source Fusion 360 → nettoyage (visserie, internes) → export OBJ/FBX maillage modéré →
  Blender → glTF/GLB compressé (Draco ou meshopt). Chemins de menu vérifiés sur la version
  installée, jamais supposés.
- 2 à 5 Mo par machine, 10 Mo maximum absolu. Chargement différé, image d'attente, repli
  image fixe sans WebGL.
- `<model-viewer>` par défaut. three.js seulement si vue éclatée ou animation au défilement
  le justifie, expliqué avant.
- Rien de confidentiel dans les modèles publiés : pas de cotes, d'usinage, de marquage client.
- Une machine de bout en bout d'abord, test mobile réel, go / no-go avant les cinq autres.
  No-go = images fixes calculées depuis les mêmes modèles.
- **2026-09-04, lot 3 amorcé** : champ « Fichier 3D (.glb) » sur chaque fiche machine dans le
  CMS (téléversement dans `public/modeles/`), visionneuse `<model-viewer>` (dépendance
  `@google/model-viewer`, seul composant standard pour glTF, chargé uniquement sur les fiches
  qui ont un fichier, servi depuis notre domaine). Le dirigeant a exporté un STEP de 33 Mo :
  inutilisable tel quel, il faut un maillage OBJ nettoyé, converti en `.glb` (obj2gltf +
  gltf-pipeline, hors projet) ; procédure dans `docs/3D.md`.
- **2026-09-04, première machine affichée** : bobineuse ESRF, `.glb` Draco de 6,9 Mo et
  4,5 M de triangles fourni par le dirigeant, affiché ; version allégée à 2,4 Mo et 1,06 M de
  triangles (`gltf-transform optimize`, hors projet) déposée à côté pour comparaison.
  Décodeur Draco auto-hébergé dans `public/decodeurs/draco/`. Champ CMS en chemin absolu
  (`/public/modeles`). Cartes et liste : modèle chargé au clic seulement (`reveal=interaction`).
  **Go / no-go mobile toujours à faire par le dirigeant.**
- **2026-09-04, retour du dirigeant sur la 3D** : le rendu est jugé inutilisable. Mesuré dans
  le fichier : 911 pièces mais une seule matière grise, noms de pièces perdus, apparences de
  Fusion non exportées. Une couleur ajoutée ici serait inventée. L'allègement agressif
  (272 000 triangles, 1,1 Mo) casse la géométrie : abandonné. **Décision : passer à
  l'animation vidéo en boucle**, calculée dans Fusion où les matières et l'éclairage existent
  déjà. Deux champs CMS par machine (« Animation (.mp4) », « Image d'attente ») ; quand une
  animation existe, elle remplace la visionneuse sur la fiche. Attentes techniques (poids,
  durée, boucle fermée) dans `docs/3D.md`. La visionneuse glTF reste en place pour un futur
  modèle correctement exporté.
- Cinématiques animées dans Fusion, exportées en vidéo courte, intégrées en boucle muette.
  Procédure complète dans `docs/3D.md`.

## Modules interactifs

Chaque module : composant autonome, URL dédiée, image Open Graph propre, extrait d'intégration
via le bloc « module ». Aucune donnée personnelle collectée.

**Règle générale (2026-09-04)** : tout module doit être insérable dans n'importe quelle page
par le bloc « module », sans exception et sans travail supplémentaire. Un nouveau module
s'ajoute à la liste du bloc en même temps qu'il est créé.

1. Quiz règlement machines. Parcours Pro : règlement (UE) 2023/1230 vs directive 2006/42/CE,
   64 questions fournies en CSV → JSON éditable dans le CMS, retour immédiat coloré au clic.
   Parcours Découverte : court, grand public, à rédiger ensemble. Compte à rebours vers le
   20 janvier 2027. Mention obligatoire : contenu informatif, pas un conseil juridique.
2. Simulateur d'empreinte carbone. Non public (non indexé) tant que les ratios de calage ne
   sont pas fournis. Entrées grossières (masse, répartition matériaux, puissance, heures/an,
   durée de vie), France uniquement. Sortie en fourchette, jamais un chiffre unique,
   décomposition fabrication / transport / usage / fin de vie, hypothèses affichées.
   Facteurs : Base Empreinte (ADEME), PEP ecopassport, dans un JSON séparé sourcé ligne par
   ligne. Aucun qualificatif environnemental (« bas carbone », « vert », « neutre »…) :
   directive (UE) 2024/825 dès le 27/09/2026.
   - **Rien de ce qui relève du suivi interne ne s'affiche sur le site** : approximations à
     lever, données manquantes, arbitrages en attente. Ces points vivent ici.
   - **Reste à faire avant publication** : (a) ratios de calage sur machines livrées, à
     fournir par Automachine, sans quoi la fourchette est cohérente mais invérifiable ;
     (b) dépouiller les PEP ecopassport pour remplacer le facteur approché de l'armoire
     électrique (variateur employé comme substitut) ; (c) trancher le sort de la fin de vie,
     aujourd'hui non chiffrée et hors du total.
   - **Approximations en cours** : inox (aucun facteur générique dans la base, un fil de
     palissage à 100 % d'incertitude en tient lieu), armoire électrique (variateur),
     câblage (ramené à son cuivre).
   - **Pas de facteur de robot industriel** dans la Base Empreinte, ni de machine
     industrielle pour la comparaison : seule la voiture sert de repère. Le lave-linge,
     essayé, a été écarté par le dirigeant comme non pertinent.
3. Animation réversibilité : module et emplacement prévus, scénario à construire ensemble.
   **Modules de conférence (2026-09-03)** : le dirigeant réutilise certains modules pendant
   sa conférence sur la réversibilité. Exigences : pilotage au clavier (flèches, espace),
   plein écran, gros caractères, fonctionnement hors connexion une fois la page ouverte.
   - **Flux de matières** (`/outils/flux-matieres`, livré 2026-09-03) : schéma de flux animé
     en sept étapes, données SDES 2019 dans `content/donnees/flux-matieres.json` (valeurs
     publiées reprises telles quelles, écart de bouclage d'environ 20 Mt signalé, non
     corrigé). Dessin original, seules les valeurs sont reprises. Textes d'étapes à relire.
     Le cumul « perdu » calculé donne 36 % (5,5 + 30,7) ; le dirigeant dit 35 % à l'oral.
     **2026-12-17** : deux textes corrigés avec son accord : l'entrée porte sur « l'économie
     française » (pas « une industrie ») ; l'étape exportations devient « Ce qui part à
     l'étranger » (les 202 Mt comptent toutes les exportations, pas seulement des réexportations).
   - **Boucle ou hélice** (`/outils/reversibilite`, livré 2026-09-03) : cycle de dix tours
     en perspective, piloté par quatre curseurs, un par critère de réversibilité (coût,
     qualité, délai, pertes par cycle). Critères tenus, les tours se superposent en une
     boucle ; critère dépassé, chaque tour descend vers le sol « déchet » (Bréchet :
     « économie hélicoïdale »). Seuils : coût ≤ fabrication, qualité = fonction initiale,
     délai < temps d'usage (fixes, ceux du dirigeant) ; pertes réglable, 1 % par défaut.
     Le lien entre dépassement et descente est un choix de dessin, pas une mesure. Libellés,
     bornes et verdicts dans `content/donnees/reversibilite.json`, à relire.
4. **Estimateur d'ordre de prix (idée du dirigeant, 2026-09-02)** : donner un ordre de grandeur
   avant un premier contact. Pistes d'entrées évoquées : encombrement de la machine, nombre de
   robots, niveau de sécurité demandé. Méthode, bornes et avertissements à arrêter avec le
   dirigeant avant toute mise en ligne. Rien n'est développé tant que la méthode n'est pas
   validée : un ordre de prix public engage l'entreprise.
   - **2026-09-04** : six dossiers de chiffrage déposés dans `ressources/chiffrages/` (exclu du
     dépôt). Dépouillement et ébauche de méthode dans `ressources/chiffrages/SYNTHESE-prechiffrage.md`
     (confidentiel, jamais dans le dépôt). Modèle additif par postes (socle, axes, robots, vision,
     sécurité, encombrement, installation), fourchette −25 % / +35 %, calibré sur cinq machines.
     Les dossiers CEA restent confidentiels.
   - **2026-09-04, réponses du dirigeant** (détail chiffré dans la synthèse, hors dépôt) :
     l'outil chiffre tout (étude seule, fabrication seule, rétrofit, machine neuve, robots sans
     limite) ; plus de questions plutôt que pas assez, « à la louche » et « au détail » comme le
     simulateur carbone ; avertissement : « À titre indicatif : peut fluctuer selon la nature
     de la machine et la complexité de la solution technique » ; pas de surcoût nucléaire
     (pas de nucléaire pour l'instant).
   - **Version d'aperçu (2026-09-04)** : posé dans une page par le bloc « module »,
     l'estimateur se réduit à la nature du projet et aux postes listés dans `apercu` du
     modèle (robots, axes motorisés, contrôle, encombrement), les autres réponses prises à
     leur valeur par défaut. Le calcul est le même : à réponses égales, l'aperçu et le
     questionnaire entier donnent le même montant. Un bouton renvoie vers l'outil complet.
   - **Bandeau de prix collé (2026-12-17, accord du dirigeant)** : sur la page complète,
     la fourchette reste visible en bas de l'écran pendant qu'on remplit le questionnaire,
     et disparaît quand le résultat détaillé arrive à l'écran.
   - **Livré (2026-09-04)** : `/outils/estimateur-prix`, modèle dans `content/donnees/prix.json`,
     calcul dans `src/scripts/prix.ts`. Le JSON ne contient aucun client ni prix réel.
     **Valeurs validées par le dirigeant le 2026-09-04 : la page est publiée et référencée.**
   - **Marge en clair (décision du dirigeant, 2026-09-04, après avertissement)** : les montants
     du JSON sont des **coûts hors taxes** ; la marge (`marge_pct`) et l'indice vivent dans
     `content/donnees/prix-indice.json`, réglables dans le CMS. Le dirigeant a été averti que
     la marge est lisible dans le dépôt public et dans le code envoyé au navigateur ; il l'a
     voulue ainsi. Le taux journalier, lui, n'apparaît nulle part (les jours sont convertis en
     euros dans le JSON).
   - **Indice de prix** (`content/donnees/prix-indice.json`, réglable dans le CMS, rubrique
     Outils) : un seul coefficient multiplie tous les montants, pour suivre l'inflation sans
     retoucher le modèle. 1 = niveau de septembre 2026.
   - **CMS (2026-09-04)** : la collection « Quiz » est remplacée par une collection « Outils »
     qui regroupe quiz, facteurs carbone, indice de prix, étapes du flux de matières et
     critères de réversibilité. Le modèle complet de l'estimateur (`prix.json`) n'y est pas
     exposé : structure trop variable pour être déclarée champ par champ sans risque de perte
     à l'enregistrement ; il s'édite dans le fichier.
   - **ATEX** : partie fixe (certification, documentation) + coefficients sur le matériel des
     postes à composants électriques (règle du dirigeant : × 2 sur l'électrique et
     l'électronique, × 1,5 sur les robots, appliquée au prorata de la part électrique de chaque
     poste). « Mise en position » : « large » au-delà du millimètre, le millimètre est déjà une
     exigence.

- Pas de « quiz découverte » : idée abandonnée par le dirigeant, remplacée par des outils
  réellement utiles au client (empreinte carbone, ordre de prix).
- **Accueil : un bloc par outil**, titré par ce que fait l'outil ou son sujet. Jamais de bloc
  parapluie « Outils ». Pas de texte parasite (score, thème de question, mentions de nombre
  de questions qui peuvent décourager).
  - **Exception, décidée le 2026-09-04** : l'estimateur de prix n'a pas de bloc à lui sur
    l'accueil. Même réduit à cinq questions, il occupait trop de place. Il est appelé par un
    bouton « Simuler le prix de votre machine » posé sous le carrousel des machines, où la
    question se pose naturellement. La version d'aperçu du module reste disponible pour
    une autre page.

## Qualité

- Lighthouse ≥ 90 sur les quatre axes, mobile. Accessibilité AA. Éditorial lisible sans JS.
- Images AVIF/WebP avec repli, dimensionnées, chargement différé.
  - **Chaîne d'images (lot A, 2026-09-07)** : les images de contenu vivent dans
    `src/images/` (contenu, machines), jamais dans `public/`. Le CMS y dépose, le contenu
    garde une adresse `/images/...`, et `src/scripts/images.ts` fait la correspondance.
    Tout affichage passe par `src/components/ImageContenu.astro` (composant `<Picture>`
    d'Astro : largeurs réellement affichées, AVIF puis WebP, original en repli, dimensions
    déclarées). Une largeur jamais supérieure à la plus grande demandée : la photo brute
    de 4 416 pixels n'est pas servie entière. Les logos clients (SVG) restent dans
    `public/images/clients`. Le fichier d'origine est copié dans `dist/_astro` par la
    construction, sans être lié : coût de déploiement, pas de visite.
- SEO : sitemap, meta et Open Graph par page, URL propres et stables.
- Redirections 301 : inventaire des URL actuelles, table ancienne → nouvelle validée par le
  dirigeant, générée en `.htaccess`. Aucune URL actuelle en 404 après bascule.
- Docs (`docs/`) : `EDITION.md`, `DEPLOIEMENT.md`, `3D.md`, `BASCULE.md`, `REPRISE.md`.

## Plan de reprise après relecture critique (validé le 2026-09-07)

Six lots, dans cet ordre, chacun démontré sur l'adresse provisoire avant le suivant :
A chaîne d'images automatique ; B retrait du référencement des pages qui portent encore
des marqueurs, détecté à la construction ; C les six machines en rendu ; D corrections de
fond (phrase ISO de l'accueil, chiffres clés, FAQ du contact, fiche ESRF, téléphone en
tête du contact) ; E solidité du code (vérification de types dans la construction,
formateur, modules multi-instances, fin des assertions non nulles, une seule règle pour
les textes du CMS, en-tête de page commun, schéma strict, réduction des animations sur
le carrousel et le flux, quiz annoncé aux lecteurs d'écran) ; F finitions (page 404,
suppression des maquettes, polices, images de partage, `BASCULE.md`, README).

- **Lot A livré le 2026-09-07.**
- **Lot F livré le 2026-09-07** : page 404 dans la charte (`src/pages/404.astro`, servie par
  GitHub Pages, et par `ErrorDocument` dans `public/.htaccess` chez Infomaniak) ; maquettes du
  lot 1 supprimées (pages, gabarit, données, exclusions) ; déclarations des polices
  regroupées dans la feuille principale (`src/styles/polices.css`), plus de chaîne d'imports ;
  images de partage sans texte, 1200 × 630, produites par `npm run partage`
  (`construction/images-de-partage.mjs`) et versionnées dans `public/images/partage/` :
  générique pour toutes les pages, une par machine dont le rendu existe ; `docs/BASCULE.md`
  écrit, avec la table des redirections 301 de l'ancien site (inventaire du plan de site
  d'automachine.net fait le 2026-09-07, **à valider par le dirigeant**) et `public/.htaccess`
  correspondant ; `README.md` à la racine. **Le plan de reprise validé le 2026-09-07 est
  entièrement livré**, hors lot C qui attend les rendus.
- **Lot E livré le 2026-09-07**, en six commits :
  1. Vérification de types dans la construction (`astro check` dans `prebuild`, donc aussi
     dans l'intégration continue) ; `tsconfig.json` restreint aux sources, sans quoi la
     vérification incluait `node_modules` et épuisait la mémoire.
  2. Modules multi-instances : chaque module monte chacun de ses exemplaires et ne cherche
     ses éléments qu'en dessous de sa racine (`src/scripts/dom.ts` : `chaqueExemplaire`,
     `element`). Les deux simulateurs préfixent leurs identifiants par exemplaire. Plus une
     assertion `!` dans les modules. Quiz annoncé aux lecteurs d'écran (`aria-live`),
     carrousel et réduction des animations. **Règle** : un nouveau module suit ce modèle.
  3. `src/components/EntetePage.astro` pour les pages écrites en code. **Règle des textes du
     CMS** : champ Markdown → `marked()`, champ court → `typo()`, jamais de `set:html` sur un
     champ brut.
  4. Schémas de contenu stricts (`.strict()` partout) : un champ inconnu fait échouer la
     construction ; `src/content.config.ts` et `public/admin/config.yml` doivent lister les
     mêmes champs (vérifié par script le 2026-09-07).
  5. Absorbée par 2.
  6. Prettier configuré (`.prettierrc`, `.prettierignore`) et appliqué à tout le code ;
     `npm run formater`, `npm run formater:controler`. Pas dans l'intégration continue, pour
     qu'un écart de style ne bloque jamais une publication.
- **Lot D livré le 2026-09-07** : les corrections de fond prévues (phrase ISO, chiffres clés,
  FAQ, fiche ESRF) ont été absorbées par la passe éditoriale du même jour ; il restait le
  téléphone en tête de la page Contact. Composant `src/components/Coordonnees.astro` :
  téléphone en grand, adresse postale, LinkedIn, et l'adresse électronique seulement si elle
  est renseignée. Placé entre l'en-tête et le formulaire.
- **Lot C engagé le 2026-09-07** : détourage automatique des PNG transparents de
  `src/images/machines` avant chaque construction (`construction/detourer.mjs`, scripts
  `predev` et `prebuild`, bibliothèque sharp déjà présente). Le dépôt d'un rendu brut
  depuis le CMS suffit. Brief des rendus dans `docs/3D.md` § 6. Reste : les six rendus, à
  produire par le dirigeant ; les machines à ajouter au carrousel de l'accueil ; les
  volumes filaires à retirer des pages publiées quand toutes les images existent.
  - **Décision du dirigeant (2026-09-07) : une seule fiche machine en ligne**, la bobineuse
    ESRF. Les six autres fiches (banc de test hydraulique, bobineuse générique, cabine
    robotisée, dépacking, machine à plisser, sableuse) sont supprimées du contenu, textes
    compris : elles reviendront avec leurs rendus, à recréer dans le CMS. Le renvoi
    « Machine suivante » des fiches ne s'affiche qu'à partir de deux machines. Les formes
    d'attente filaires (`src/scripts/filaire.ts`) et l'option « Volume d'attente » du CMS
    restent, comme secours.
- **Lot B livré le 2026-09-07** : intégration `src/integrations/chantier.mjs`, déclarée
  après le plan du site dans `astro.config.mjs`. Elle relit chaque page produite ; un
  marqueur visible (regex `MARQUEUR`, insensible à la casse et aux accents) vaut balise
  `noindex` et retrait du plan du site. Toute page qui porte `noindex`, d'où qu'il vienne,
  sort du plan. La liste des pages écartées est imprimée dans le journal de construction.
  Aucune liste manuelle à tenir : `PAGES_NON_REFERENCEES` ne sert plus qu'aux modules
  volontairement non publics.
- **2026-09-07, décision du dirigeant : plus aucun marqueur, textes finalisés.** À la
  livraison du lot B, il a demandé de retirer toutes les balises et tous les marqueurs pour
  voir chaque page comme finie, et de finaliser les textes dans le style du site. Fait, sans
  inventer un seul fait : là où une information manquait (années des certifications, nombre
  de machines livrées, effectif, délais chiffrés, données techniques des fiches, intervention
  hors de France, durée de conservation des statistiques), le texte a été écrit pour s'en
  passer, et le point est listé dans le compte rendu au dirigeant. Conséquences :
  - bloc « chiffres clés » retiré de la page Entreprise (deux valeurs sur quatre inconnues) ;
  - fiches techniques des machines vidées (`caracteristiques: []`), les données réelles
    restant à fournir ; les descriptions tiennent seules ;
  - question « hors de France » retirée de la FAQ ;
  - pages Flux de matières et Réversibilité publiées et référencées (elles portaient un
    `noindex` codé en dur) ; le simulateur carbone reste non public ;
  - `site.json` : `email` vide (règle dépôt public) et `statistiques_actives: false`. La
    page Confidentialité dit qu'aucune mesure d'audience n'existe tant que ce réglage est
    faux ; la section Matomo réapparaît quand il passe à vrai (lot 2b). Les mentions légales
    n'affichent la ligne « adresse électronique » que renseignée.
  - L'intégration « chantier » reste en place comme garde-fou : elle doit désormais n'écarter
    que les maquettes.
    Les marqueurs restent la convention pour tout texte futur non validé (voir `docs/EDITION.md`).

## Lots

0. Mise en place (comptes, dépôt, CMS + relais OAuth PHP, hébergement, mail d'envoi,
   squelette Astro, CI/CD). Fin : page « en construction » en ligne, une modification CMS
   arrive seule sur l'URL provisoire. Rien d'autre avant.
1. Design : trois maquettes d'accueil en HTML réel, partis pris distincts. Choix, puis affinage.
2. Socle : blocs, CMS, pages fixes, formulaire, Matomo + rapport, mentions légales.
3. Portfolio : une machine 3D de bout en bout, go / no-go, puis les cinq autres.
4. Modules : quiz, squelette simulateur carbone, emplacement réversibilité.
5. Finitions : SEO, redirections, bascule, docs, Lighthouse, recette.

## État d'avancement

- 2026-09-02 : lot 0 démarré. Squelette Astro créé. Organisation GitHub `automachine-net`
  créée (`automachine` était déjà pris). Compte du dirigeant : `StanislasMoreau`.
- **État provisoire, décidé par le dirigeant le 2026-09-02** : phase de test gratuite sur
  GitHub Pages, dépôt `automachine-net.github.io` **public**, connexion au CMS par jeton
  personnel (sans relais PHP). Tant que le dépôt est public : aucun secret, aucune adresse
  mail dans le dépôt. Passage en dépôt privé + relais OAuth PHP + rsync vers Infomaniak
  quand l'hébergement sera souscrit. Le formulaire de contact et Matomo attendent Infomaniak.
- 2026-09-02 : **lot 0 validé dans sa version gratuite.** Circuit complet vérifié : une
  modification enregistrée dans le CMS par le dirigeant (commit « Update Page “accueil” »)
  est apparue sur `https://automachine-net.github.io/` sans intervention, en moins de trois
  minutes. Reste à faire à la souscription Infomaniak : relais OAuth PHP, compte mail
  d'envoi, déploiement rsync, passage du dépôt en privé.
- 2026-09-02 : **lot 1 en cours.** Trois maquettes proposées (`/maquettes/a`, `b`, `c`), puis
  une maquette de synthèse (`/maquettes/finale`) retenue par le dirigeant : base interactive
  et contrastée de la B, bandeau et sommaire latéral de la C, cartes machines à faire défiler
  (plusieurs machines visibles d'un coup), un bloc par outil, section clients.
  La section « le défilement pilote le mouvement » a été retirée : trop de travail pour le
  résultat, et elle cassait le rythme de navigation.
  Les 64 questions du quiz sont importées dans `content/quiz/reglement-machines.json`.
- 2026-09-02 : **lot 2a livré** (blocs, CMS, pages fixes, pages légales, documentation).
- **Décision du dirigeant (2026-09-02) : l'hébergement Infomaniak ne sera pas souscrit tant
  que toutes les autres fonctions n'auront pas été testées et approuvées.** Le lot 2b
  (formulaire de contact en PHP, compte mail d'envoi, Matomo et son rapport mensuel) reste
  donc en attente, ainsi que le relais OAuth PHP, le déploiement rsync et le passage du dépôt
  en privé. Ne pas relancer sur ce point : c'est au dirigeant de dire quand.
- **2026-12-17 : mise en ligne chez Infomaniak décidée par le dirigeant**, qui migre lui-même
  le domaine et l'ancien site. Objectif : un site autonome, publiable au plus vite sur
  automachine.net. Formulaire supprimé (voir Architecture), envoi automatique vers
  Infomaniak ajouté au workflow. Le dépôt reste public pour l'instant ; relais OAuth,
  dépôt privé et Matomo ne sont pas nécessaires à la mise en ligne et restent à faire.
  Projet cloné sur le PC du dirigeant dans `Documents\GitHub\automachine-net.github.io`.
