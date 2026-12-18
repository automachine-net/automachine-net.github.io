# Référencement

Ce qui a été fait pour que le site ressorte sur les recherches locales (machines spéciales,
bancs de test, robotique ; Tours, Touraine, Indre-et-Loire, Centre-Val de Loire), sans rien
ajouter de visible aux pages. Décisions du 18 décembre 2026.

## Ce qui est en place

- **Titre pour les moteurs** : champ facultatif `titre_recherche` de chaque page (CMS : « Titre
  complet pour les moteurs de recherche »). S'il est rempli, il remplace le titre de l'onglet,
  qui est aussi le titre affiché en bleu par Google. La page elle-même ne change pas.
  Viser 60 caractères environ, avec le métier et le lieu.
- **Données structurées** : `src/scripts/donnees-structurees.ts` produit un bloc schema.org
  (`LocalBusiness`) glissé dans l'en-tête de la page d'accueil seulement : nom, adresse,
  téléphone, horaires, position de l'atelier, zone d'intervention. Invisible à l'écran. Les
  coordonnées viennent de `content/reglages/site.json` ; les horaires, l'année de création et
  la zone d'intervention sont écrits dans le script et doivent y être tenus à jour.
- **Questions fréquentes** de la page Contact : lieu précisé (Rochecorbon, Indre-et-Loire) et
  une question sur les types de machines réalisées.
- **Google Search Console** : propriété de domaine `automachine.net` validée par un
  enregistrement TXT `google-site-verification` dans la zone DNS (ne pas le supprimer) ;
  plan du site `https://automachine.net/sitemap-index.xml` envoyé.

## Ce qui a été écarté

- Une page par machine et une page par savoir-faire : refusées par le dirigeant, le site
  doit rester court à parcourir.

## Hors du site

- Fiche d'établissement Google « AUTOMACHINE » (Rochecorbon) : elle existe, classée « Siège
  social ». À reprendre : catégorie, description, photos, avis.
- Liens depuis d'autres sites : page LinkedIn, annuaires industriels, CCI, clients et
  partenaires.
