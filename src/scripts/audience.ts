// Mesure d'audience Matomo : réglages lus dans content/reglages/site.json (rubrique « Site »
// du CMS). Marche à suivre complète dans docs/STATISTIQUES.md.
//
// Une seule règle, partagée par le gabarit (qui charge le traceur) et la page Confidentialité
// (qui décrit la mesure et propose de s'y opposer) : les deux disent toujours la même chose.
import site from '../../content/reglages/site.json';

export interface MesureAudience {
	/** Adresse de Matomo, terminée par une barre oblique (https://stats.exemple.fr/). */
	adresse: string;
	/** Numéro du site dans Matomo. */
	idSite: string;
	/** Durée de conservation des données détaillées, telle que réglée dans Matomo. */
	conservation: string;
}

/**
 * Réglages de Matomo, ou null quand la mesure n'est pas en service pour ce site : case
 * « Mesure d'audience en service » décochée, adresse ou numéro manquant, ou site construit
 * pour l'adresse provisoire (GitHub Pages), dont les visites ne doivent jamais se mêler à
 * celles du vrai site.
 */
export function mesureAudience(adresseDuSite: URL | undefined): MesureAudience | null {
	const adresse = site.matomo_adresse.trim();
	const idSite = site.matomo_site.trim();
	if (!site.statistiques_actives || !/^https:\/\//.test(adresse) || !/^\d+$/.test(idSite)) {
		return null;
	}
	if (!adresseDuSite || adresseDuSite.hostname.endsWith('github.io')) return null;
	return {
		adresse: adresse.endsWith('/') ? adresse : `${adresse}/`,
		idSite,
		conservation: site.matomo_conservation.trim(),
	};
}
