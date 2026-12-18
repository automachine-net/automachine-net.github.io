// Suivi des actions sur le site (dirigeant, 2026-12-18) : en plus des pages vues, Matomo
// compte quelques actions, sous forme d'« événements » (catégorie, action, nom). Choisies par
// le dirigeant : contact (téléphone, courriel), estimateur de prix, détail des réalisations,
// quiz et questions fréquentes. Les liens vers d'autres sites sont comptés par Matomo
// lui-même (enableLinkTracking, src/components/MesureAudience.astro).
//
// Rien n'est envoyé tant que la mesure d'audience n'est pas en service : le traceur ne crée
// window._paq que dans ce cas (src/scripts/audience.ts). Sur l'adresse provisoire, jamais.
//
// Jamais de donnée personnelle ni de montant : un nom de page, de machine, de question, de
// thème ou de nature de projet, rien de ce que le visiteur a saisi.

declare global {
	interface Window {
		_paq?: unknown[][];
	}
}

export function suivre(categorie: string, action: string, nom?: string): void {
	const file = window._paq;
	if (!file) return;
	file.push(nom ? ['trackEvent', categorie, action, nom] : ['trackEvent', categorie, action]);
}

/** Même chose, une seule fois par page affichée (par exemple « quiz commencé »). */
const dejaSuivis = new Set<string>();
export function suivreUneFois(categorie: string, action: string, nom?: string): void {
	const cle = [categorie, action, nom ?? ''].join('\u0000');
	if (dejaSuivis.has(cle)) return;
	dejaSuivis.add(cle);
	suivre(categorie, action, nom);
}

/** Clics sur un numéro de téléphone ou une adresse électronique, où qu'ils soient. */
export function suivreLesContacts(): void {
	document.addEventListener('click', (evenement) => {
		const cible = evenement.target;
		if (!(cible instanceof Element)) return;
		const lien = cible.closest('a[href^="tel:"], a[href^="mailto:"]');
		if (!lien) return;
		const action = (lien.getAttribute('href') ?? '').startsWith('tel:') ? 'Téléphone' : 'Courriel';
		suivre('Contact', action, location.pathname);
	});
}
