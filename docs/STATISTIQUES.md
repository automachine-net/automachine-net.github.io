# Mesure d'audience (Matomo)

Le site est prêt à être mesuré par **Matomo**, installé sur notre propre hébergement
Infomaniak. Tant que les réglages ci-dessous ne sont pas remplis, rien n'est mesuré et la
page Confidentialité dit qu'aucune mesure d'audience n'existe.

Ce que Matomo donnera : nombre de visites, pages consultées, durée des visites, pages
d'entrée et de sortie, provenance (moteur de recherche, lien, accès direct). Un rapport
peut partir par courriel chaque mois.

L'adresse provisoire (`automachine-net.github.io`) n'est jamais mesurée : seul le vrai site
l'est, pour ne pas mélanger les visites d'essai et les vraies.

## Ce qui est déjà fait dans le site

- Le traceur (`src/components/MesureAudience.astro`) est réglé **sans cookie** : c'est la
  condition pour que la CNIL dispense de bandeau de consentement.
- Le temps passé sur la dernière page d'une visite est mesuré (minuteur de présence), sans
  quoi elle compterait pour zéro seconde.
- La page Confidentialité décrit la mesure et offre une case pour s'y opposer, comme la
  CNIL l'exige. Seul ce refus est retenu par un cookie de Matomo (`mtm_consent_removed`).

## Ce qu'il reste à faire, une fois le site en ligne chez Infomaniak

Les noms de menus ci-dessous viennent des guides d'Infomaniak et de Matomo à la date
d'écriture (2026-12-18) : ils peuvent avoir changé, se fier à ce qui s'affiche.

### 1. Installer Matomo (dirigeant, dans le Manager Infomaniak)

Infomaniak installe Matomo en un clic sur un hébergement Web (guide :
<https://www.infomaniak.com/fr/support/faq/1977>). Choisir une adresse à part, par exemple
`stats.automachine.net`, jamais le dossier du site. L'identifiant et le mot de passe de
Matomo sont choisis à ce moment et ne se communiquent à personne.

### 2. Déclarer le site dans Matomo

Ajouter le site `https://automachine.net` et noter le **numéro** que Matomo lui donne
(souvent 1).

### 3. Régler Matomo pour l'exemption de la CNIL

À partir de la version 5.9.0, Matomo règle tout d'un coup :
Administration › Confidentialité › Conformité, choisir le site, appliquer la conformité
CNIL. Il indiquera que l'opposition des visiteurs n'est « pas configurée » : elle l'est,
mais dans le site (la case de la page Confidentialité), ce que Matomo ne sait pas voir.

Sur une version plus ancienne, régler à la main :

- adresses IP anonymisées, au moins deux octets masqués ;
- suppression automatique des données de visite anciennes, 25 mois au plus ;
- aucune fonction d'identifiant d'utilisateur, de commerce en ligne ou de suivi entre
  domaines.

Noter la **durée de conservation** retenue (par exemple « 13 mois ») : la page
Confidentialité doit l'annoncer.

### 4. Programmer le rapport mensuel

Dans Matomo, rubrique des rapports par courriel : un rapport **mensuel**, envoyé aux
adresses voulues, avec au moins le résumé des visites (nombre, durée) et les pages les plus
vues. Utiliser « envoyer maintenant » pour vérifier qu'il arrive.

À vérifier sur place : que l'hébergement envoie bien ce courriel. S'il n'arrive pas,
renseigner dans Matomo un serveur d'envoi (SMTP) avec un compte de messagerie Infomaniak.
Si les chiffres restent vides, ajouter dans le Manager une tâche planifiée qui lance le
calcul des rapports de Matomo (`core:archive`), comme l'explique la documentation de
Matomo.

### 5. Brancher le site (CMS, rubrique Réglages › Site)

Remplir :

- **Adresse de Matomo** : par exemple `https://stats.automachine.net/` ;
- **Numéro du site dans Matomo** ;
- **Durée de conservation des visites** : celle de l'étape 3 ;

puis cocher **Mesure d'audience en service** et enregistrer. Le site se reconstruit seul ;
quelques minutes plus tard, les visites apparaissent dans Matomo et la page
Confidentialité décrit la mesure.

Pour tout arrêter : décocher la case. Le traceur disparaît du site et la page
Confidentialité revient à « aucune mesure ».
