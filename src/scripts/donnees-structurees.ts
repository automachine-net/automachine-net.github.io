// Données structurées (schema.org) : ce que les moteurs de recherche lisent pour savoir qui
// nous sommes, où nous sommes et où nous intervenons. Rien de tout cela ne s'affiche : le
// bloc est glissé dans l'en-tête de la page d'accueil seulement, pour ne pas alourdir les
// autres. Tout vient de content/reglages/site.json, sauf ce qui n'y figure pas (position de
// l'atelier relevée sur la fiche Google Maps, année de création, zone d'intervention).
import site from '../../content/reglages/site.json';

/** « 02 47 39 37 07 » → « +33247393707 ». */
function telephoneInternational(numero: string): string {
	const chiffres = numero.replace(/\D/g, '');
	return chiffres.startsWith('0') ? `+33${chiffres.slice(1)}` : `+${chiffres}`;
}

export function entreprise(adresseDuSite: URL | undefined): Record<string, unknown> {
	const racine = adresseDuSite ?? new URL('https://automachine.net');
	return {
		'@context': 'https://schema.org',
		'@type': 'LocalBusiness',
		'@id': new URL('/#entreprise', racine).href,
		name: site.nom,
		description: site.description,
		url: new URL('/', racine).href,
		logo: new URL('/images/logo/avec-texte.svg', racine).href,
		image: new URL('/images/partage/site.png', racine).href,
		telephone: telephoneInternational(site.telephone),
		email: site.email,
		foundingDate: '2011',
		address: {
			'@type': 'PostalAddress',
			streetAddress: site.adresse_voie,
			postalCode: site.adresse_code_postal,
			addressLocality: site.adresse_ville,
			addressRegion: 'Centre-Val de Loire',
			addressCountry: 'FR',
		},
		geo: { '@type': 'GeoCoordinates', latitude: 47.419922, longitude: 0.735747 },
		openingHoursSpecification: ['09:00-12:00', '14:00-17:00'].map((plage) => ({
			'@type': 'OpeningHoursSpecification',
			dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
			opens: plage.split('-')[0],
			closes: plage.split('-')[1],
		})),
		areaServed: [
			{ '@type': 'City', name: 'Tours' },
			{ '@type': 'AdministrativeArea', name: 'Touraine' },
			{ '@type': 'AdministrativeArea', name: 'Indre-et-Loire' },
			{ '@type': 'AdministrativeArea', name: 'Centre-Val de Loire' },
			{ '@type': 'Country', name: 'France' },
		],
		knowsAbout: [
			'machines spéciales',
			'bancs de test',
			'robotique industrielle',
			'automatisme',
			'mise en conformité des machines et marquage CE',
		],
	};
}
