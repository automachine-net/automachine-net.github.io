// Icônes d'onglet et d'écran d'accueil, produites avant chaque construction à partir du
// logo sans texte (public/images/logo/sans-texte.svg).
//
// Chrome, Edge et Firefox affichent directement le SVG, déclaré dans src/layouts/Base.astro.
// Safari et les anciens navigateurs demandent /favicon.ico, et l'iPhone /apple-touch-icon.png
// quand on ajoute le site à l'écran d'accueil. Sans ces deux fichiers, Safari affichait
// l'icône par défaut du squelette Astro.
//
// - `favicon.ico` : 16, 32 et 48 pixels, fond transparent, dans un conteneur ICO qui
//   embarque des PNG (lu par tous les navigateurs actuels).
// - `apple-touch-icon.png` : 180 pixels, sur fond blanc avec une marge, car l'iPhone remplit
//   la transparence en noir et arrondit lui-même les coins.
//
// Les deux fichiers ne sont pas versionnés (voir .gitignore) : ils suivent le logo. Un échec
// ne bloque jamais la publication, il est seulement signalé dans le journal.
import fs from 'node:fs/promises';
import sharp from 'sharp';

const SOURCE = 'public/images/logo/sans-texte.svg';
const BLANC = { r: 255, g: 255, b: 255, alpha: 1 };
const TRANSPARENT = { r: 0, g: 0, b: 0, alpha: 0 };

/** Logo en PNG carré de `cote` pixels, centré, avec une marge et un fond facultatifs. */
async function icone(cote, { marge = 0, fond = TRANSPARENT } = {}) {
	const interieur = cote - 2 * marge;
	const logo = await sharp(SOURCE, { density: 600 })
		.resize(interieur, interieur, { fit: 'contain', background: TRANSPARENT })
		.png()
		.toBuffer();
	return sharp({ create: { width: cote, height: cote, channels: 4, background: fond } })
		.composite([{ input: logo, left: marge, top: marge }])
		.png()
		.toBuffer();
}

/** Assemble des PNG carrés dans un fichier ICO (en-tête, répertoire, puis les images). */
function ico(images) {
	const entete = Buffer.alloc(6);
	entete.writeUInt16LE(0, 0);
	entete.writeUInt16LE(1, 2);
	entete.writeUInt16LE(images.length, 4);
	let decalage = 6 + 16 * images.length;
	const repertoire = images.map(({ cote, png }) => {
		const entree = Buffer.alloc(16);
		entree.writeUInt8(cote >= 256 ? 0 : cote, 0);
		entree.writeUInt8(cote >= 256 ? 0 : cote, 1);
		entree.writeUInt8(0, 2);
		entree.writeUInt8(0, 3);
		entree.writeUInt16LE(1, 4);
		entree.writeUInt16LE(32, 6);
		entree.writeUInt32LE(png.length, 8);
		entree.writeUInt32LE(decalage, 12);
		decalage += png.length;
		return entree;
	});
	return Buffer.concat([entete, ...repertoire, ...images.map((i) => i.png)]);
}

try {
	const tailles = [16, 32, 48];
	const images = [];
	for (const cote of tailles) images.push({ cote, png: await icone(cote) });
	await fs.writeFile('public/favicon.ico', ico(images));
	await fs.writeFile('public/apple-touch-icon.png', await icone(180, { marge: 18, fond: BLANC }));
	console.log('Icônes produites : favicon.ico (16, 32, 48), apple-touch-icon.png (180)');
} catch (erreur) {
	console.warn(`Icônes non produites, la publication continue : ${erreur.message}`);
}
