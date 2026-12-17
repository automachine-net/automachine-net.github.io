# Déploiement

Ce document explique ce qui se passe quand on enregistre une modification, et où regarder si
ça échoue. Il est mis à jour au fil du projet.

## État actuel (17 décembre 2026)

- Dépôt : `https://github.com/automachine-net/automachine-net.github.io` (public).
- Site provisoire : `https://automachine-net.github.io/`.
- Hébergement définitif : Infomaniak, en cours de mise en place par le dirigeant. Le site est
  entièrement statique (pas de formulaire, pas de PHP) : il suffit de copier les fichiers
  produits par la construction dans un dossier de l'hébergement.

## Envoi chez Infomaniak

Le workflow envoie le site chez Infomaniak à chaque modification, en plus de GitHub Pages,
dès que ses réglages sont renseignés dans le dépôt : onglet **Settings**, puis **Secrets and
variables** > **Actions**.

| Nom                       | Sorte    | Valeur                                                      |
| ------------------------- | -------- | ----------------------------------------------------------- |
| `INFOMANIAK_SERVEUR`      | variable | serveur FTP / SSH, de la forme `xxxx.ftp.infomaniak.com`    |
| `INFOMANIAK_UTILISATEUR`  | variable | utilisateur FTP / SSH créé dans le Manager                  |
| `INFOMANIAK_DOSSIER`      | variable | dossier réservé au nouveau site, par exemple `sites/nouveau` |
| `INFOMANIAK_PROTOCOLE`    | variable | facultatif : `sftp` (par défaut) ou `ftp` (offre Starter)   |
| `INFOMANIAK_MOT_DE_PASSE` | secret   | mot de passe de l'utilisateur FTP / SSH                     |

- Tant que `INFOMANIAK_SERVEUR` est vide, l'envoi est sauté, sans erreur.
- Le dossier est **remplacé** à chaque envoi : les fichiers qui ne font plus partie du site
  sont effacés. Il doit être réservé au nouveau site, jamais celui de l'ancien.
- Le site construit pour Infomaniak a pour adresse `https://automachine.net` (adresses
  canoniques, plan du site, robots.txt). Celui de GitHub Pages garde l'adresse provisoire.
- Infomaniak bannit l'adresse d'une machine qui échoue trop souvent à se connecter : le
  workflow ne fait que deux tentatives. En cas d'échec répété, vérifier l'utilisateur et le
  mot de passe avant de relancer.
- Pour voir le site avant que le domaine pointe vers Infomaniak : URL de prévisualisation,
  offres payantes seulement (FAQ Infomaniak n° 2060 :
  `https://www.infomaniak.com/fr/support/faq/2060`).

## Ce qui se passe quand on enregistre

1. Une modification arrive sur la branche `main` du dépôt, soit depuis le CMS, soit par un
   envoi Git depuis un ordinateur.
2. GitHub Actions lance automatiquement le workflow « Déploiement »
   (fichier `.github/workflows/deploy.yml`).
3. Le workflow installe Node.js, construit le site avec Astro, puis publie le dossier `dist/`
   sur GitHub Pages et, si ses réglages sont renseignés, l'envoie chez Infomaniak.
4. Deux à trois minutes plus tard, le site affiche la modification.

Aucune étape manuelle. Il n'y a rien à faire d'autre qu'enregistrer.

## Où regarder si ça échoue

1. Ouvrir `https://github.com/automachine-net/automachine-net.github.io/actions`.
2. Chaque ligne est un déploiement. Une coche verte : réussi. Une croix rouge : échec.
3. Cliquer sur la ligne en échec, puis sur l'étape marquée en rouge : le message d'erreur est
   affiché en bas du journal.
4. Cas fréquents :
   - Erreur dans un fichier de contenu (Markdown ou JSON mal formé) : corriger le fichier dans
     le CMS ou dans GitHub, enregistrer, le déploiement repart tout seul.
   - Panne GitHub : attendre, puis relancer via le bouton « Re-run all jobs » en haut à droite
     du déploiement en échec.

## Relancer un déploiement à la main

Onglet **Actions** du dépôt, workflow « Déploiement » dans la colonne de gauche, bouton
**Run workflow**, puis **Run workflow** à nouveau pour confirmer.

## Fichiers publiés avec le site, utiles seulement chez Infomaniak

- `public/.htaccess` : page d'erreur 404 dans la charte, et redirections permanentes depuis
  les adresses de l'ancien site (table dans `docs/BASCULE.md`). GitHub Pages l'ignore, il ne
  gêne pas la phase de test.
- `public/images/partage/` : les vignettes affichées quand on colle un lien du site dans une
  messagerie ou sur un réseau. Produites par `npm run partage` après l'ajout d'un rendu de
  machine, puis ajoutées au dépôt.
