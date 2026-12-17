// @ts-check
import fs from 'node:fs';
import { defineConfig } from 'astro/config';
// Extension officielle d'Astro : elle génère le plan du site (sitemap.xml) lu par les moteurs
// de recherche. Elle ne tourne qu'à la construction et n'ajoute rien dans le navigateur.
import sitemap from '@astrojs/sitemap';
// Notre propre intégration : une page où un marqueur de relecture est encore visible est
// écartée des moteurs et retirée du plan du site, sans liste à tenir (voir le fichier).
import chantier from './src/integrations/chantier.mjs';

// Adresse du site. Elle sert aux adresses canoniques, aux balises de partage, au plan du site
// et à robots.txt. Elle est choisie au déploiement (variable SITE_URL) : le même code est
// construit pour l'adresse provisoire de GitHub Pages et pour automachine.net chez
// Infomaniak (voir .github/workflows/deploy.yml). Sans variable, adresse provisoire.
const SITE = process.env.SITE_URL || 'https://automachine-net.github.io';

/**
 * Pages écrites en dur dans src/pages/ qui ne doivent pas être référencées.
 * Les modules qui ne sont pas encore en service en font partie.
 */
const PAGES_NON_REFERENCEES = ['/outils/simulateur-carbone'];

/**
 * Pages de contenu dont la case « Masquer aux moteurs de recherche » est cochée dans le CMS.
 * Elles portent déjà une balise noindex ; les laisser dans le plan du site serait
 * contradictoire, et le moteur signalerait l'incohérence.
 */
function pagesMasqueesParLeCms() {
	const dossier = 'content/pages';
	if (!fs.existsSync(dossier)) return [];
	// Chaque page a sa propre route : l'accueil est à la racine, les autres portent le nom
	// de leur fichier (voir src/pages/[...slug].astro).
	/** @type {Record<string, string>} */
	const routes = { accueil: '/' };
	return fs
		.readdirSync(dossier)
		.filter((nom) => nom.endsWith('.md'))
		.filter((nom) => /^noindex:\s*true\s*$/m.test(fs.readFileSync(`${dossier}/${nom}`, 'utf8')))
		.map((nom) => {
			const id = nom.replace(/\.md$/, '');
			return routes[id] ?? `/${id}`;
		});
}

// https://astro.build/config
export default defineConfig({
	site: SITE,
	trailingSlash: 'ignore',
	integrations: [
		sitemap({
			filter: (page) => {
				const chemin = new URL(page).pathname.replace(/\/$/, '') || '/';
				// L'administration n'est pas une page du site.
				if (chemin.startsWith('/admin')) return false;
				return ![...PAGES_NON_REFERENCEES, ...pagesMasqueesParLeCms()].includes(chemin);
			},
		}),
		// Après le plan du site : l'intégration l'élague une fois qu'il est écrit.
		chantier(),
	],
	build: {
		// Une page = un dossier avec index.html. C'est ce qu'attend un hébergement Apache
		// classique comme celui d'Infomaniak.
		format: 'directory',
	},
});
