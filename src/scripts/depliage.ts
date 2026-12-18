// Ouverture et fermeture en douceur d'un <details> : la hauteur de son contenu s'anime au
// lieu de sauter (dirigeant, 2026-12-18 : détail des réalisations, puis questions fréquentes,
// « là ça pop brusquement »). Sans JavaScript, ou pour un visiteur qui a demandé moins
// d'animations, le <details> s'ouvre d'un coup, comme d'ordinaire.
//
// Pendant la fermeture, l'attribut data-fermeture est posé sur le <details> : les styles s'en
// servent pour basculer dès le clic ce qui dépend de l'état (flèche, libellé du bouton), sans
// attendre la fin de l'animation.
//
// Le contenu animé ne doit porter ni marge ni rembourrage vertical : à hauteur nulle, ils
// resteraient visibles. On les met sur un élément intérieur.

const moinsDAnimations = window.matchMedia('(prefers-reduced-motion: reduce)');
const courbe = 'cubic-bezier(0.4, 0, 0.2, 1)';

export function deplierEnDouceur(
	detail: HTMLDetailsElement,
	contenu: HTMLElement,
	durees = { ouverture: 460, fermeture: 360 },
): void {
	const bouton = detail.querySelector(':scope > summary');
	if (!bouton) return;
	let animation: Animation | null = null;

	bouton.addEventListener('click', (evenement) => {
		if (moinsDAnimations.matches) return;
		evenement.preventDefault();
		const fermeture = detail.hasAttribute('data-fermeture');
		const ouvrir = !detail.open || fermeture;
		// Hauteur affichée à cet instant, y compris au milieu d'une animation interrompue.
		const depart = detail.open ? contenu.getBoundingClientRect().height : 0;
		animation?.cancel();
		contenu.style.overflow = 'hidden';

		if (ouvrir) {
			detail.removeAttribute('data-fermeture');
			detail.open = true;
			const fin = contenu.getBoundingClientRect().height;
			animation = contenu.animate(
				[
					{ height: `${depart}px`, opacity: fin ? depart / fin : 0 },
					{ height: `${fin}px`, opacity: 1 },
				],
				{ duration: durees.ouverture, easing: courbe },
			);
		} else {
			detail.setAttribute('data-fermeture', '');
			animation = contenu.animate(
				[
					{ height: `${depart}px`, opacity: 1 },
					{ height: '0px', opacity: 0 },
				],
				{ duration: durees.fermeture, easing: courbe },
			);
		}
		animation.onfinish = () => {
			if (!ouvrir) {
				detail.open = false;
				detail.removeAttribute('data-fermeture');
			}
			contenu.style.overflow = '';
			animation = null;
		};
	});
}
