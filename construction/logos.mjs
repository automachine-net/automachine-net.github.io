// Logo de l'en-tête en PNG, calculé avant chaque construction à partir du SVG
// (public/images/logo). Le pied de page n'a plus de logo depuis le 2026-12-17.
//
// Pourquoi pas le SVG directement : Chrome, quand il dessine par la carte graphique, ne lisse
// les formes d'un SVG que sur quatre niveaux (mesuré le 2026-12-17 : un bord de cercle ne
// prend que 25, 50 ou 75 % de couleur). Sur un écran ordinaire, le cercle du logo, qui ne
// fait qu'une soixantaine de pixels, en sortait crénelé. Ici, le logo est dessiné quatre fois
// plus grand puis réduit : le bord prend toutes les nuances intermédiaires.
//
// Chaque logo est produit aux largeurs affichées (voir logos.json), en simple et en double
// densité ; le navigateur choisit celle qui correspond à l'écran (attribut srcset de
// Entete.astro, qui lit le même logos.json).
//
// Les fichiers produits ne sont pas versionnés (voir .gitignore). Un échec arrête la
// construction : mieux vaut garder la version en ligne qu'en publier une sans logo.
import fs from 'node:fs/promises';
import sharp from 'sharp';

const SORTIE = 'public/images/logo/rendus';
const SURECHANTILLONNAGE = 4;
const logos = JSON.parse(await fs.readFile('construction/logos.json', 'utf8'));

await fs.mkdir(SORTIE, { recursive: true });
for (const [nom, { source, largeurs }] of Object.entries(logos)) {
	const { width } = await sharp(source).metadata();
	for (const largeur of largeurs) {
		const density = (72 * SURECHANTILLONNAGE * largeur) / width;
		await sharp(source, { density })
			.resize({ width: largeur })
			.png({ compressionLevel: 9 })
			.toFile(`${SORTIE}/${nom}-${largeur}.png`);
	}
	console.log(`Logo « ${nom} » produit en ${largeurs.join(', ')} pixels de large`);
}
