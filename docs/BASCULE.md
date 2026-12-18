# Bascule vers automachine.net

Ce que l'on fait, dans l'ordre, le jour où le site remplace l'ancien sur le domaine définitif.

Depuis le 17 décembre 2026, le site n'a plus de formulaire : il est entièrement statique.
Ni script PHP, ni compte d'envoi, ni enregistrement SPF à modifier.

Périmètre rappelé : on ne touche ni aux serveurs de courrier, ni à Mailinblack, ni à
Microsoft 365. La migration du domaine et de l'ancien site chez Infomaniak est faite par le
dirigeant.

## Bascule faite le 18 décembre 2026

- Hébergement Infomaniak « Hébergement Web 1 », site `automachine.net`, dossier
  `sites/automachine.net`. Le domaine reste enregistré chez EX2 : seule l'adresse
  (enregistrement A) de `automachine.net` y a été changée, vers `185.176.225.73` ;
  `www` suit par alias. Retour arrière : remettre `91.134.5.225` dans la zone chez EX2.
- Certificat Let's Encrypt installé dans le Manager pour `automachine.net` et
  `www.automachine.net`.
- HTTPS forcé par `public/.htaccess` (première règle après `RewriteEngine On`).
- Anciennes adresses de la table ci-dessous vérifiées une par une sur le domaine : chacune
  arrive sur la bonne page. La table reste à valider par le dirigeant.
- Restent les points de la partie 3.

## 1. Avant la bascule

- [ ] Hébergement Infomaniak souscrit, utilisateur FTP / SSH créé, réglages renseignés dans
      le dépôt (`docs/DEPLOIEMENT.md`) : le nouveau site arrive tout seul dans **son propre
      dossier**, distinct de celui de l'ancien site.
- [ ] Nouveau site vérifié par l'URL de prévisualisation d'Infomaniak.
- [ ] Table des redirections ci-dessous validée par le dirigeant.
- [ ] Copie de l'ancien site conservée, au cas où.

## 2. Le jour même

1. **Dossier du site** : dans le Manager d'Infomaniak, faire servir `automachine.net` par le
   dossier du nouveau site (FAQ Infomaniak n° 963, « modifier le dossier d'un site » :
   `https://www.infomaniak.com/fr/support/faq/963`). Retour arrière possible à tout moment en
   remettant l'ancien dossier.
2. **DNS**, si le domaine ne pointe pas encore vers Infomaniak : faire pointer
   `automachine.net` et `www.automachine.net` vers l'hébergement, selon les valeurs données
   par Infomaniak. Ne rien changer aux enregistrements MX ni à ceux de Microsoft 365.
3. **Certificat** : activer le certificat Let's Encrypt dans le Manager une fois le domaine
   pointé, et forcer HTTPS.
4. **Redirections** : le fichier `public/.htaccess` est publié avec le site. Vérifier une par
   une les adresses de la table ci-dessous : chacune doit répondre par une redirection
   permanente (code 301) vers la nouvelle page.

L'adresse du site (`https://automachine.net`) est déjà celle de la version envoyée chez
Infomaniak : rien à changer dans le code.

## 3. Après la bascule

- [ ] Ouvrir chaque adresse de l'ancien site : aucune erreur 404.
- [ ] `https://automachine.net/sitemap-index.xml` répond et ne liste que les pages publiques.
- [ ] Déclarer le site dans la console des moteurs de recherche et soumettre le plan du site.
- [ ] Vérifier une vignette de partage en collant un lien dans une messagerie.
- [ ] Mettre à jour les liens vers le site sur LinkedIn et dans les signatures de courriel.
- [ ] Mesure d'audience : installer et régler Matomo, puis remplir ses réglages dans le CMS
      (marche à suivre dans `docs/STATISTIQUES.md`). La page Confidentialité se met à jour
      toute seule.

## 4. Table des redirections proposée

Inventaire fait le 7 septembre 2026 à partir du plan de site de l'ancien site et des liens de
sa page d'accueil. **À valider par le dirigeant** : une adresse mal redirigée envoie un
visiteur au mauvais endroit, une adresse oubliée l'envoie sur une erreur.

| Ancienne adresse                                                   | Nouvelle page              |
| ------------------------------------------------------------------ | -------------------------- |
| `/`                                                                | `/`                        |
| `/accueil-automachine-concepteur-et-fabricant-de-machine-speciale` | `/`                        |
| `/plan-du-siteautomachine`                                         | `/`                        |
| `/notre-histoire`                                                  | `/entreprise`              |
| `/notre-equipe`                                                    | `/entreprise`              |
| `/notre-politique`                                                 | `/entreprise`              |
| `/les-prestations-d-automachine`                                   | `/entreprise`              |
| `/les-moyens-utilises`                                             | `/entreprise`              |
| `/nos-domaines-de-competences` et sa variante longue               | `/entreprise`              |
| `/les-secteurs-d-interventions`, `/nos-secteurs-d-interventions`   | `/entreprise`              |
| `/ils-nous-ont-fait-confiance` et sa variante longue               | `/entreprise`              |
| `/portfolio` et sa variante longue                                 | `/realisations`            |
| `/bobineuse-supraconducteur-automachine` et sa copie               | `/realisations/#bobineuse-rubans-supraconducteurs` |
| `/contact-automachine`                                             | `/contact`                 |
| `/mentions-legales`                                                | `/mentions-legales`        |
| `/politique-de-confidentialite`                                    | `/confidentialite`         |

Les « variantes longues » sont les adresses de l'ancien site qui répètent le nom de
l'entreprise et son activité dans l'adresse ; elles pointaient sur les mêmes pages.

Choix à confirmer : l'ancien site avait des pages distinctes pour l'équipe, l'histoire, la
politique, les prestations, les moyens et les secteurs. Le nouveau les réunit sur la page
Entreprise, qui reçoit donc toutes ces redirections. Si une de ces pages doit revivre à part,
la ligne correspondante change.
