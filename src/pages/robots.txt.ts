// robots.txt, produit à la construction pour suivre l'adresse du site (réglée au
// déploiement, voir astro.config.mjs) : le plan du site annoncé aux moteurs est toujours
// celui du domaine où le site est publié.
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
	const plan = new URL('/sitemap-index.xml', site).href;
	const texte = ['User-agent: *', 'Disallow: /admin/', '', `Sitemap: ${plan}`, ''].join('\n');
	return new Response(texte, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
